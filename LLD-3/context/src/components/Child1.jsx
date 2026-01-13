import React from "react";
import { ParkContext } from "./ParkContext";
import { useContext } from "react";

function Child1() {
  //function Child1({rollerCoasterMethod}) {
  const data= useContext(ParkContext)
 return <div className="children">Child1 {data.ticketForRollerCoaster()} </div>;
  //return <div className="children">Child1 {rollerCoasterMethod()} </div>;
}

export default Child1;
