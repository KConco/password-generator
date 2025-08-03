import type { JSX } from 'react';
import { useState } from 'react';

import PasswordControls from './PasswordControls';
import PasswordDisplay from './PasswordDisplay';
import StrengthIndicator from './StrengthIndicator';

export default function App(): JSX.Element {
  const [password, setPassword] = useState('');
  const [passwordLength, setPasswordLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);

  return (
    <div className="container">
      <h1>Password Generator</h1>
      <PasswordDisplay password={password} />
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
      <StrengthIndicator />
    </div>
  );
}