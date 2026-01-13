import React, { useState ,useEffect} from "react";
//1 useEffect Hook
function Child1({ name }) {
  useEffect(() => {
    console.log(`Child rendered `);
  }, [name]);

  return <button>{name}</button>;
}

function UseEffectHook() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>+</button>
      <h3>{count}</h3>
      <button onClick={() => setCount(count - 1)}>-</button>
      <br />
      <Child1 name={"Click me"} />
    </div>
  );
}

export default UseEffectHook;
