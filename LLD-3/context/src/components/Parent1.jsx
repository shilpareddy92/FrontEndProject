import React from "react";
import Child1 from "./Child1";
import Child2 from "./child2";
import { ParkContext } from "./ParkContext";
import { useContext } from "react";

//function Parent1({ rule1, rule2, rollerCoasterMethod, merryGoRoundMethod }) {
function Parent1() {
  const data = useContext(ParkContext);
  return (
    <>
      {/* <div className="parent">
        Parent1 rollerCoaster:{rule1} merryGoRound:{rule2}
      </div>
      <Child1 rollerCoasterMethod={rollerCoasterMethod} />
      <Child2 merryGoRoundMethod={merryGoRoundMethod} /> */}

      <div className="parent">
        Parent1 rollerCoaster:{data.rollerCoaster} merryGoRound:
        {data.merryGoRound}
      </div>
      <Child1 />
      <Child2 />
    </>
  );
}

export default Parent1;
