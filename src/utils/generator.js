const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?',
  ambiguous: 'Il1O0',
};

function getSecureRandomInt(max) {
  const maxUint32 = 0xffffffff;
  const limit = maxUint32 - (maxUint32 % max);
  const array = new Uint32Array(1);
  let randomValue;

  do {
    window.crypto.getRandomValues(array);
    randomValue = array[0];
  } while (randomValue >= limit);

  return randomValue % max;
}

export function generateSecureString({
  length = 16,
  uppercase = false,
  lowercase = false,
  numbers = false,
  symbols = false,
  excludeAmbiguous = false,
  customPrefix = '',
}) {
  let pool = '';
  const guaranteedChars = [];

  const filterAmbiguous = (str) =>
    excludeAmbiguous
      ? str.split('').filter((ch) => !CHAR_SETS.ambiguous.includes(ch)).join('')
      : str;

  const sets = [
    { enabled: uppercase, chars: filterAmbiguous(CHAR_SETS.uppercase) },
    { enabled: lowercase, chars: filterAmbiguous(CHAR_SETS.lowercase) },
    { enabled: numbers, chars: filterAmbiguous(CHAR_SETS.numbers) },
    { enabled: symbols, chars: filterAmbiguous(CHAR_SETS.symbols) },
  ];

  sets.forEach(({ enabled, chars }) => {
    if (enabled && chars.length > 0) {
      pool += chars;
      guaranteedChars.push(chars[getSecureRandomInt(chars.length)]);
    }
  });

  if (!pool) {
    throw new Error('Select at least one character set before generating.');
  }

  const targetLength = Math.max(1, Number(length));
  const result = [];

  for (let i = 0; i < targetLength; i++) {
    result.push(pool[getSecureRandomInt(pool.length)]);
  }

  if (targetLength >= guaranteedChars.length) {
    guaranteedChars.forEach((char, idx) => {
      result[idx] = char;
    });
    for (let i = result.length - 1; i > 0; i--) {
      const j = getSecureRandomInt(i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }
  }

  return `${customPrefix}${result.join('')}`;
}

export function calculateStrength(length, options) {
  let poolSize = 0;
  if (options.uppercase) poolSize += options.excludeAmbiguous ? 24 : 26;
  if (options.lowercase) poolSize += options.excludeAmbiguous ? 25 : 26;
  if (options.numbers) poolSize += options.excludeAmbiguous ? 8 : 10;
  if (options.symbols) poolSize += 26;

  if (poolSize === 0) {
    return { bits: 0, label: 'None', color: 'bg-slate-700', percent: 0 };
  }

  const bits = Math.round(length * Math.log2(poolSize));

  if (bits < 45) return { bits, label: 'Weak', color: 'bg-rose-500', percent: 25 };
  if (bits < 75) return { bits, label: 'Moderate', color: 'bg-amber-500', percent: 55 };
  if (bits < 110) return { bits, label: 'Strong', color: 'bg-emerald-500', percent: 80 };
  return { bits, label: 'Cryptographic', color: 'bg-indigo-500', percent: 100 };
}