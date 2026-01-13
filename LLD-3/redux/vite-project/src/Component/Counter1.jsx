import React from "react";
import { useState } from "react";

function Counter1() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  function handleDecrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function handleReset() {
    setCount(0);
  }
  return (
    <>
      <button onClick={handleIncrement}>+</button>
      <h3>{count}</h3>
      <button onClick={handleDecrement}>-</button>
      <button onClick={handleReset}>reset</button>
    </>
  );
}

export default Counter1;
