import type { JSX } from 'react';

export default function PasswordDisplay(): JSX.Element {
  return (
    <div className="password-display">
      <input type="text" readOnly placeholder="Your password will appear here" />
      <button>Copy</button>
    </div>
  );
}
