import React from "react";
import UseToggle from "./UseToggle";

function TestToggle() {
  const [isOn, toggleIson] = UseToggle(false);
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1> {isOn ? "The Light is ON 💡":"The light is OFF  🚫💡"}</h1>
      <button onClick={toggleIson}> {isOn ? "TURN OFF":"TURN ON"}</button>
    </div>
  );
}

export default TestToggle;
