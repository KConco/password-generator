import type { JSX } from 'react';

export default function App(): JSX.Element {
  return (
    <div className="container">
      <h1>Password Generator</h1>

      <div className="password-display">
        <input type="text" readOnly placeholder="Your password will appear here" />
        <button>Copy</button>
      </div>

      <div className="controls">
        <div className="control-group">
          <label htmlFor="length">Password Length: <span></span></label>
          <input id="length" type="range" min="6" max="20" />
        </div>

        <div className="control-group">
          <label htmlFor="uppercase">
            <input id="uppercase" type="checkbox" />
            Include Uppercase Letters
          </label>
        </div>

        <div className="control-group">
          <label htmlFor="numbers">
            <input id="numbers" type="checkbox" />
            Include Numbers
          </label>
        </div>

        <div className="control-group">
          <label htmlFor="symbols">
            <input id="symbols" type="checkbox" />
            Include Symbols
          </label>
        </div>

        <div className="strength-indicator">
          <span>Strength:</span>
          <div className="bars">
            {}
          </div>
        </div>

        <button className="generate-btn">Generate Password</button>
      </div>
    </div>
  );
}