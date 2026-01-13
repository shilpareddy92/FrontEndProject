import React from 'react'
import { useState } from 'react';

function TestCounter({index, value}) {
  const[count, setIndex] = useState(value)
  const increment = () => {
    setIndex(count+1)
  };
  const decrement = () => {
    setIndex(count-1)
  };

  return (
    <div>
      <h2>Counter Number: {index}</h2>
      <button onClick={increment}>+</button>
      <p>{count}</p>
      <button onClick={decrement}>-</button>
    </div>
  );
}

export default TestCounter