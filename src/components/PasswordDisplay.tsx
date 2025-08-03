import type { JSX } from 'react';
import { useState } from 'react';

type PasswordDisplayProps = {
  password: string;
  onCopy: () => Promise<void>;
};

export default function PasswordDisplay({
  password,
  onCopy,
}: PasswordDisplayProps): JSX.Element {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyClick = async () => {
    await onCopy();
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000); // Reset after 2 seconds
  };

  return (
    <div className="password-display">
      <input
        type="text"
        readOnly
        value={password}
        placeholder="Your password will appear here"
      />
      <button onClick={handleCopyClick} disabled={isCopied}>
        {isCopied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  );
}
