import React, { useState } from 'react';
import './Counter.css';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h1>Contador</h1>
      <div className="counter-display" data-testid="counter-value">
        {count}
      </div>
      <div className="counter-buttons">
        <button 
          className="counter-btn decrement" 
          onClick={decrement}
          data-testid="decrement-btn"
        >
          -
        </button>
        <button 
          className="counter-btn reset" 
          onClick={reset}
          data-testid="reset-btn"
        >
          Reset
        </button>
        <button 
          className="counter-btn increment" 
          onClick={increment}
          data-testid="increment-btn"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Counter;