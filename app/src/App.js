import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <div className="counter-container">
        <svg className="circle-button" onClick={increment} viewBox="0 0 200 200">
          <defs>
            <radialGradient id="buttonGradient">
              <stop offset="0%" stopColor="#8A2BE2" />
              <stop offset="100%" stopColor="#4B0082" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="95" />
          <text x="50%" y="50%" textAnchor="middle" dy=".3em" className="counter-text">
            {count}
          </text>
        </svg>
      </div>
      <button className="reset-button" onClick={reset}>
        Reset
      </button>
    </div>
  );
}

export default App;
