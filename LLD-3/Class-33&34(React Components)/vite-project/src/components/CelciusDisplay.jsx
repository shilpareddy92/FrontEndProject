import React from "react";

function CelciusDisplay({ temperature }) {
  return (
    <div>
      <h3>celsius Display</h3>
      <p>{temperature} C</p>
    </div>
  );
}

export default CelciusDisplay;
/**
 * Prop is immutable
 * prop is data and to change the data we need change through State
 */