export const INITIAL_OPTIONS = {
  length: 16,
  uppercase: false,
  lowercase: false,
  numbers: false,
  symbols: false,
  excludeAmbiguous: false,
  customPrefix: '',
};

export const CHARACTER_OPTIONS = [
  { key: 'uppercase', label: 'Uppercase (A–Z)' },
  { key: 'lowercase', label: 'Lowercase (a–z)' },
  { key: 'numbers', label: 'Numbers (0–9)' },
  { key: 'symbols', label: 'Symbols (!@#$%^&*)' },
  { key: 'excludeAmbiguous', label: 'Exclude Ambiguous (I, l, 1, O, 0)' },
];

export const PRESETS = [
  {
    name: 'Strong Password',
    config: {
      length: 18,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
      excludeAmbiguous: false,
      customPrefix: '',
    },
  },
  {
    name: 'API Secret Key',
    config: {
      length: 32,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: false,
      excludeAmbiguous: false,
      customPrefix: 'sk_live_',
    },
  },
  {
    name: 'Human-Readable Code',
    config: {
      length: 10,
      uppercase: true,
      lowercase: false,
      numbers: true,
      symbols: false,
      excludeAmbiguous: true,
      customPrefix: '',
    },
  },
  {
    name: '6-Digit OTP / PIN',
    config: {
      length: 6,
      uppercase: false,
      lowercase: false,
      numbers: true,
      symbols: false,
      excludeAmbiguous: false,
      customPrefix: '',
    },
  },
];