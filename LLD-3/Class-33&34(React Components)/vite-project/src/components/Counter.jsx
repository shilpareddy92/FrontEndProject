import React from "react";
import { useEffect } from "react";
import { useState } from "react";
function Counter() {
  console.log("counter");
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  function increment() {
    //count+1
    setCount(count + 1);
  }
  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function reset() {
    setCount(0);
  }

  useEffect(() => {
    console.log("use Effect Runs");
    document.title = `You clicked ${count} times`;
  },[]);
  return (
    <div className="counter">
      <h1 className="count">{count}</h1>
      <button onClick={increment} className="btn increment">
        +
      </button>
      <button onClick={decrement} className="btn decrement">
        -
      </button>
      <button onClick={reset} className="btn reset">
        reset
      </button>
      <label>Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>{name}</p>
    </div>
  );
}

export default Counter;
//1.every State changes makes the component re-render
//2.only the component where state has changed that re-render not APP
//3.one component inside another component, if state changes for outer component  then also inner component rerenders

// 1. Every state change (with a new value) causes that component to re-render
// 2. The component where the state changed re-renders — not the entire app,
//    but all of its child components re-render by default
// 3. If a component is inside another component, and the outer component’s
//    state changes, the inner component also re-renders
