import React, { useCallback, useState } from "react";
import Child from "./Child";

//2  React.memo hook -> works for primitives only
//3  useCallback Hook  => works for objects, arrays, or functions
function MemoComponent() {
  const [count, setCount] = useState(0);
  console.log("Parent rendered");
  //   function sayHello() {
  //     return "hello"
  //   }// get created as a new function when whole component

  let sayHello = useCallback(() => {
    return "Hello";
  }, []);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>+</button>
      <h3>{count}</h3>
      <button onClick={() => setCount(count - 1)}>-</button>
      <br></br>
      <Child name={"Click me"} sayHelloFn={sayHello} />
    </div>
  );
}

export default MemoComponent;
/**Here are the drawbacks of using React.memo:
1. Shallow Comparison Only
React.memo only does a shallow comparison of props. 
If you pass objects, arrays, or functions as props,
it will fail to prevent re-renders because new references
are created on each parent render. 
because function declaration happens again if parent reloaded(re-rendered)
2. to avoid above behaviour we have another Hook called useCallback like useEffect
3.Memo memorized the value(primitivites) like props change
4.useCallback will memorize the complete function */