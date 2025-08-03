import type { JSX } from 'react';

type PasswordDisplayProps = {
  password: string;
};

export default function PasswordDisplay({ password }: PasswordDisplayProps): JSX.Element {
  return (
    <div className="password-display">
      <input type="text" readOnly value={password} placeholder="Your password will appear here" />
      <button>Copy</button>
    </div>
  );
}
