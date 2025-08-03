import '../App.css';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';

import PasswordControls from './PasswordControls';
import PasswordDisplay from './PasswordDisplay';
import StrengthIndicator from './StrengthIndicator';

export default function App(): JSX.Element {
  const [password, setPassword] = useState('');
  const [passwordLength, setPasswordLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [strength, setStrength] = useState<'weak' | 'medium' | 'strong'>('weak');

  useEffect(() => {
    const calculateStrength = () => {
      let score = 0;
      if (passwordLength >= 8) score++;
      if (passwordLength >= 12) score++;
      if (includeUppercase) score++;
      if (includeNumbers) score++;
      if (includeSymbols) score++;

      if (score >= 4) return 'strong';
      if (score >= 2) return 'medium';
      return 'weak';
    };
    setStrength(calculateStrength());
  }, [passwordLength, includeUppercase, includeNumbers, includeSymbols]);

  const handleGeneratePassword = () => {
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+-=[]{};:,.<>/?';

    let charPool = lowerCaseChars;
    if (includeUppercase) charPool += upperCaseChars;
    if (includeNumbers) charPool += numberChars;
    if (includeSymbols) charPool += symbolChars;

    let newPassword = '';
    for (let i = 0; i < passwordLength; i++) {
      const randomIndex = Math.floor(Math.random() * charPool.length);
      newPassword += charPool[randomIndex];
    }
    setPassword(newPassword);
  };

  const handleCopyPassword = async () => {
    if (password) {
      await navigator.clipboard.writeText(password);
    }
  };

  return (
    <div className="container">
      <h1>Password Generator</h1>
      <PasswordDisplay password={password} onCopy={handleCopyPassword} />
      <PasswordControls
        passwordLength={passwordLength}
        setPasswordLength={setPasswordLength}
        includeUppercase={includeUppercase}
        setIncludeUppercase={setIncludeUppercase}
        includeNumbers={includeNumbers}
        setIncludeNumbers={setIncludeNumbers}
        includeSymbols={includeSymbols}
        setIncludeSymbols={setIncludeSymbols}
      />
      <StrengthIndicator strength={strength} />
      <button className="generate-btn" onClick={handleGeneratePassword}>
        Generate Password
      </button>
    </div>
  );
}
