import React, { useState } from 'react';

function Display({ value }) {
  return (
    <div>
      Current Number: {value}
    </div>
  );
}

function IncrementButton({ onIncrement }) {
  return (
    <button onClick={onIncrement}>
      Increase Number
    </button>
  );
}

export default function NumberPass() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h3>Number pass exercise</h3>
      
      {}
      <Display value={count} />
      
      {}
      <IncrementButton onIncrement={handleIncrement} />
    </div>
  );
}