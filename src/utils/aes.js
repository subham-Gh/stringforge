
const ITERATIONS = 600000;

const toBase64 = (buffer) => {
  const bytes = new Uint8Array(buffer);
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
};

const fromBase64 = (value) => {
  const binary = atob(value);

  return Uint8Array.from(binary, (char) =>
    char.charCodeAt(0)
  );
};

const deriveKey = async (passphrase, salt) => {
  const encoder = new TextEncoder();

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    {
      name: "AES-GCM",
      length: 256,
    },
    false,
    ["encrypt", "decrypt"]
  );
};

export const encryptPayload = async (jsonPayload, passphrase) => {
  if (!passphrase || passphrase.length < 12) {
    throw new Error(
      "Passphrase must contain at least 12 characters."
    );
  }

  // Validate JSON, but do not convert or reformat it.
  try {
    JSON.parse(jsonPayload);
  } catch {
    throw new Error("Please enter valid JSON.");
  }

  if (!globalThis.crypto?.subtle) {
    throw new Error(
      "Web Crypto API is unavailable. Use localhost or HTTPS."
    );
  }

  const encoder = new TextEncoder();

  // Generate a fresh salt and IV for every encryption.
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));

  const key = await deriveKey(passphrase, salt);

  // Encrypt the exact original input text.
  const encrypted = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
      tagLength: 128,
    },
    key,
    encoder.encode(jsonPayload)
  );

  const encryptedPayload = {
    version: 1,
    algorithm: "AES-256-GCM",
    kdf: "PBKDF2",
    hash: "SHA-256",
    iterations: ITERATIONS,
    tagLength: 128,
    salt: toBase64(salt),
    iv: toBase64(iv),
    ciphertext: toBase64(encrypted),
  };

  return JSON.stringify(encryptedPayload, null, 2);
};

export const decryptPayload = async (
  encryptedPayload,
  passphrase
) => {
  if (!passphrase || passphrase.length < 12) {
    throw new Error(
      "Please enter the correct passphrase (minimum 12 characters)."
    );
  }

  if (!globalThis.crypto?.subtle) {
    throw new Error(
      "Web Crypto API is unavailable. Use localhost or HTTPS."
    );
  }

  let envelope;

  try {
    envelope = JSON.parse(encryptedPayload);
  } catch {
    throw new Error("Invalid encrypted payload JSON.");
  }

  // Validate the encryption envelope.
  if (
    !envelope ||
    typeof envelope !== "object" ||
    envelope.version !== 1 ||
    envelope.algorithm !== "AES-256-GCM" ||
    envelope.kdf !== "PBKDF2" ||
    envelope.hash !== "SHA-256" ||
    envelope.iterations !== ITERATIONS ||
    envelope.tagLength !== 128 ||
    !["salt", "iv", "ciphertext"].every(
      (field) => typeof envelope[field] === "string"
    )
  ) {
    throw new Error("Unsupported or invalid encrypted payload.");
  }

  let salt;
  let iv;
  let ciphertext;

  try {
    salt = fromBase64(envelope.salt);
    iv = fromBase64(envelope.iv);
    ciphertext = fromBase64(envelope.ciphertext);
  } catch {
    throw new Error("Invalid encrypted payload encoding.");
  }

  if (
    salt.length !== 16 ||
    iv.length !== 12 ||
    ciphertext.length < 16
  ) {
    throw new Error("Invalid encrypted payload data.");
  }

  const key = await deriveKey(passphrase, salt);

  try {
    const decrypted = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv,
        tagLength: 128,
      },
      key,
      ciphertext
    );

    const decoder = new TextDecoder();
    const originalText = decoder.decode(decrypted);

    // Confirm the decrypted content is valid JSON.
    JSON.parse(originalText);

    // Return exactly what the user originally entered.
    return originalText;
  } catch {
    throw new Error(
      "Decryption failed. Check your passphrase and encrypted payload."
    );
  }
};
