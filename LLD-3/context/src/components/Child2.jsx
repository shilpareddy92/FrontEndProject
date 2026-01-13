import React from "react";
import { ParkContext } from "./ParkContext";
import { useContext } from "react";

function Child2() {
  //function Child2({merryGoRoundMethod}) {
  const data= useContext(ParkContext)
  ////return <div className="children">Child1 {merryGoRoundMethod()} </div>;
  return <div className="children">Child2 {data.ticketForMerryGoRound()}</div>;
}

export default Child2;
