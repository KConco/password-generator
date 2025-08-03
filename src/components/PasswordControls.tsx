import type { Dispatch, JSX, SetStateAction } from 'react';

type PasswordControlsProps = {
  passwordLength: number;
  setPasswordLength: Dispatch<SetStateAction<number>>;
  includeUppercase: boolean;
  setIncludeUppercase: Dispatch<SetStateAction<boolean>>;
  includeNumbers: boolean;
  setIncludeNumbers: Dispatch<SetStateAction<boolean>>;
  includeSymbols: boolean;
  setIncludeSymbols: Dispatch<SetStateAction<boolean>>;
  onGeneratePassword: () => void;
};

export default function PasswordControls(
  props: PasswordControlsProps,
): JSX.Element {
  const {
    passwordLength,
    setPasswordLength,
    includeUppercase,
    setIncludeUppercase,
    includeNumbers,
    setIncludeNumbers,
    includeSymbols,
    setIncludeSymbols,
    onGeneratePassword,
  } = props;

  return (
    <div className="controls">
      <div className="control-group">
        <label htmlFor="length">
          Password Length: <span>{passwordLength}</span>
        </label>
        <input
          id="length"
          type="range"
          min="6"
          max="20"
          value={passwordLength}
          onChange={(e) => setPasswordLength(Number(e.target.value))}
        />
      </div>

      <div className="control-group">
        <label htmlFor="uppercase">
          <input
            id="uppercase"
            type="checkbox"
            checked={includeUppercase}
            onChange={(e) => setIncludeUppercase(e.target.checked)}
          />
          Include Uppercase Letters
        </label>
      </div>

      <div className="control-group">
        <label htmlFor="numbers">
          <input
            id="numbers"
            type="checkbox"
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
          />
          Include Numbers
        </label>
      </div>

      <div className="control-group">
        <label htmlFor="symbols">
          <input
            id="symbols"
            type="checkbox"
            checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}
          />
          Include Symbols
        </label>
      </div>

      <button className="generate-btn" onClick={onGeneratePassword}>
        Generate Password
      </button>
    </div>
  );
}
