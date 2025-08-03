import type { JSX } from 'react';

type StrengthIndicatorProps = {
  strength: 'weak' | 'medium' | 'strong';
};

export default function StrengthIndicator({
  strength,
}: StrengthIndicatorProps): JSX.Element {
  const strengthLabel = strength.charAt(0).toUpperCase() + strength.slice(1);

  return (
    <div className="strength-indicator">
      <span>Strength: {strengthLabel}</span>
      <div className="bars">
        <div className={`bar bar-1 ${strength}`}></div>
        <div
          className={`bar bar-2 ${strength === 'medium' || strength === 'strong' ? strength : ''}`}
        ></div>
        <div
          className={`bar bar-3 ${strength === 'strong' ? strength : ''}`}
        ></div>
      </div>
    </div>
  );
}
