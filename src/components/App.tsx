import type { JSX } from 'react';

import PasswordControls from './PasswordControls';
import PasswordDisplay from './PasswordDisplay';
import StrengthIndicator from './StrengthIndicator';

export default function App(): JSX.Element {
  return (
    <div className="container">
      <h1>Password Generator</h1>
      <PasswordDisplay />
      <PasswordControls />
      <StrengthIndicator />
    </div>
  );
}