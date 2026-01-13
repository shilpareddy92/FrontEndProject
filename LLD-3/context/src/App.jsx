import React from "react";
import Parent1 from "./components/parent1";
import "./App.css";
import { ParkContext } from "./components/ParkContext";

function App() {
  const parkInfo = {
    parkName: "Imagica Amusement park",

    rollerCoaster: "Must be taller than 48 inches",
    waterSlide: "You must know how to Swim",
    merryGoRound: "Children must have age less than 10",

    ticketForRollerCoaster: () => {
      return "RollerCoaster Started";
    },

    ticketforWaterSlide: () => {
      return "WaterSlide Started";
    },

    ticketForMerryGoRound: () => {
      return "Merry go Round Started";
    },
  };
  return (
    <>
      {/* <Parent1
        rollerCoasterMethod={parkInfo.ticketForRollerCoaster}
        merryGoRoundMethod={parkInfo.ticketForMerryGoRound}
        rule1={parkInfo.rollerCoaster}
        rule2={parkInfo.merryGoRound}
      /> */}
      <ParkContext.Provider value={parkInfo}>
        <Parent1 />
      </ParkContext.Provider>
    </>
  );
}

export default App;
