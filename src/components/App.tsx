import '../App.css';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';

import {
  calculateStrength,
  generatePassword,
  type Strength,
} from '../utils/password';
import PasswordControls from './PasswordControls';
import PasswordDisplay from './PasswordDisplay';
import StrengthIndicator from './StrengthIndicator';

export default function App(): JSX.Element {
  const [password, setPassword] = useState('');
  const [passwordLength, setPasswordLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [strength, setStrength] = useState<Strength>('weak');

  useEffect(() => {
    setStrength(
      calculateStrength({
        length: passwordLength,
        includeUppercase,
        includeNumbers,
        includeSymbols,
      }),
    );
  }, [passwordLength, includeUppercase, includeNumbers, includeSymbols]);

  const handleGeneratePassword = () => {
    const newPassword = generatePassword({
      length: passwordLength,
      includeUppercase,
      includeNumbers,
      includeSymbols,
    });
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
