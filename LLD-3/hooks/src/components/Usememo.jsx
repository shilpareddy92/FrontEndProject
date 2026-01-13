import { useMemo, useState } from "react";
import React from "react";

//4:useMemo Hook=> memorize,if function changed then only we will render function
//will only recompute the memoized value when one of the deps has change
function Usememo() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(0);

  //   function doubleNumber(num) {
  //     return num * 2;
  //   }

  function doubleNumber(num) {
    console.log(`Running for ${num}`);
    for (let i = 0; i < 10000000; i++) {
      // some processing
    }
    return num * 2;
  }

  //const doubledValue = doubleNumber(number);
  //Only when number changes then do calculation
  const doubledValue = useMemo(() => doubleNumber(number), [number]);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>+</button>
      <h1>{count}</h1>
      <button onClick={() => setCount(count - 1)}>-</button>

      <input value={number} onChange={(e) => setNumber(e.target.value)}></input>
      <h3>Double Value:{doubledValue}</h3>
    </div>
  );
}

export default Usememo;
