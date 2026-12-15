
const ITERATIONS = 600000;
const SALT_LENGTH = 16;
const IV_LENGTH = 12;

const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });

function getCrypto() {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Secure encryption requires HTTPS or localhost.");
  }

  return globalThis.crypto;
}

function toBase64(bytes) {
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
}

function fromBase64(value) {
  try {
    const binary = atob(value);

    return Uint8Array.from(
      binary,
      (character) => character.charCodeAt(0)
    );
  } catch {
    throw new Error("Invalid encrypted payload.");
  }
}

async function deriveKey(passphrase, salt) {
  const crypto = getCrypto();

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
}

export async function encryptPayload(payload, passphrase) {
  if (typeof payload !== "string" || !payload.length) {
    throw new Error("Please enter a payload.");
  }

  if (!passphrase || !passphrase.trim()) {
    throw new Error("Please enter an encryption key.");
  }

  const crypto = getCrypto();

  // Generate random salt and IV.
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));

  const key = await deriveKey(passphrase, salt);

  const encrypted = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
      tagLength: 128,
    },
    key,
    encoder.encode(payload)
  );

  // Pack salt + IV + encrypted data into one Base64 string.
  const encryptedBytes = new Uint8Array(encrypted);

  const combined = new Uint8Array(
    salt.length + iv.length + encryptedBytes.length
  );

  combined.set(salt, 0);
  combined.set(iv, SALT_LENGTH);
  combined.set(encryptedBytes, SALT_LENGTH + IV_LENGTH);

  // Output ONLY the encrypted string.
  return toBase64(combined);
}

export async function decryptPayload(encryptedPayload, passphrase) {
  if (!encryptedPayload || !passphrase || !passphrase.trim()) {
    throw new Error("Please enter the encrypted payload and key.");
  }

  const crypto = getCrypto();
  const combined = fromBase64(encryptedPayload.trim());

  if (combined.length < SALT_LENGTH + IV_LENGTH + 16) {
    throw new Error("Invalid encrypted payload.");
  }

  // Extract the hidden salt, IV and ciphertext.
  const salt = combined.slice(0, SALT_LENGTH);

  const iv = combined.slice(
    SALT_LENGTH,
    SALT_LENGTH + IV_LENGTH
  );

  const ciphertext = combined.slice(SALT_LENGTH + IV_LENGTH);

  try {
    const key = await deriveKey(passphrase, salt);

    const decrypted = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv,
        tagLength: 128,
      },
      key,
      ciphertext
    );

    // Output ONLY the original payload.
    return decoder.decode(decrypted);
  } catch {
    throw new Error(
      "Decryption failed. Invalid key or encrypted payload."
    );
  }
}
