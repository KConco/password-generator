import { describe, expect, it } from 'vitest';

import { calculateStrength, generatePassword } from './password';

describe('password utilities', () => {
  describe('calculateStrength', () => {
    it('should return weak for short passwords with no options', () => {
      const strength = calculateStrength({
        length: 6,
        includeUppercase: false,
        includeNumbers: false,
        includeSymbols: false,
      });
      expect(strength).toBe('weak');
    });

    it('should return medium for long passwords', () => {
      const strength = calculateStrength({
        length: 12,
        includeUppercase: false,
        includeNumbers: false,
        includeSymbols: false,
      });
      expect(strength).toBe('medium');
    });

    it('should return medium for short passwords with some options', () => {
      const strength = calculateStrength({
        length: 8,
        includeUppercase: true,
        includeNumbers: true,
        includeSymbols: false,
      });
      expect(strength).toBe('medium');
    });

    it('should return strong for long passwords with all options', () => {
      const strength = calculateStrength({
        length: 14,
        includeUppercase: true,
        includeNumbers: true,
        includeSymbols: true,
      });
      expect(strength).toBe('strong');
    });
  });

  describe('generatePassword', () => {
    it('should generate a password of the correct length', () => {
      const password = generatePassword({
        length: 10,
        includeUppercase: false,
        includeNumbers: false,
        includeSymbols: false,
      });
      expect(password.length).toBe(10);
    });

    it('should only include lowercase letters if no options are selected', () => {
      const password = generatePassword({
        length: 20,
        includeUppercase: false,
        includeNumbers: false,
        includeSymbols: false,
      });
      expect(/^[a-z]+$/.test(password)).toBe(true);
    });

    it('should include uppercase letters when specified', () => {
      const password = generatePassword({
        length: 20,
        includeUppercase: true,
        includeNumbers: false,
        includeSymbols: false,
      });
      expect(/[A-Z]/.test(password)).toBe(true);
    });

    it('should include numbers when specified', () => {
      const password = generatePassword({
        length: 20,
        includeUppercase: false,
        includeNumbers: true,
        includeSymbols: false,
      });
      expect(/[0-9]/.test(password)).toBe(true);
    });

    it('should include symbols when specified', () => {
      const password = generatePassword({
        length: 20,
        includeUppercase: false,
        includeNumbers: false,
        includeSymbols: true,
      });
      expect(/[^a-zA-Z0-9]/.test(password)).toBe(true);
    });
  });
});
