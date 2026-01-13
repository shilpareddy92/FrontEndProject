import React from "react";

function FarenhietDisplay({ temperature }) {
    const fahrenheit  =(temperature * 9) / 5 + 32;
  return (
    <div>
      <h3>Fahrenheit Display</h3>
      <p>{fahrenheit} F</p>
    </div>
  );
}

export default FarenhietDisplay;
