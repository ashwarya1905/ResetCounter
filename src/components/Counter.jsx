import React, { useState } from "react";
import "./Counter.css";
function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };
   const handleReset = () => {
    setCount(0);
  };
   return (
    <div className="counter-container">
      <div className="counter-card">
        <h1>React Counter</h1>

        <div className="count-display">
          <span className="count-value">{count}</span>
        </div>

        <div className="button-group">
          <button className="btn btn-increment" onClick={handleIncrement}>
            Increment
          </button>
          
          <button className="btn btn-reset" onClick={handleReset}>
            Reset
          </button>
        </div>

        <div className="counter-info">
          <p>Current count: {count}</p>
         
        </div>
      </div>
    </div>
  );
}

export default Counter;