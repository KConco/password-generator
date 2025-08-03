export type Strength = 'weak' | 'medium' | 'strong';

export type PasswordOptions = {
  length: number;
  includeUppercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
};

export const calculateStrength = (options: PasswordOptions): Strength => {
  let score = 0;
  if (options.length >= 8) score++;
  if (options.length >= 12) score++;
  if (options.includeUppercase) score++;
  if (options.includeNumbers) score++;
  if (options.includeSymbols) score++;

  if (score >= 4) return 'strong';
  if (score >= 2) return 'medium';
  return 'weak';
};

export const generatePassword = (options: PasswordOptions): string => {
  const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
  const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numberChars = '0123456789';
  const symbolChars = '!@#$%^&*()_+-=[]{};:,.<>/?';

  let charPool = lowerCaseChars;
  if (options.includeUppercase) charPool += upperCaseChars;
  if (options.includeNumbers) charPool += numberChars;
  if (options.includeSymbols) charPool += symbolChars;

  let newPassword = '';
  for (let i = 0; i < options.length; i++) {
    const randomIndex = Math.floor(Math.random() * charPool.length);
    newPassword += charPool[randomIndex];
  }
  return newPassword;
};
