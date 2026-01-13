import React, { useState, useEffect } from "react";

function Timer() {
  const [count, setCount] = useState(0);
  const [showTime, SetShowTimer] = useState(false);

  useEffect(() => {
    if (!showTime) return; // Only start timer if showTime is true
    console.log("Timer is started");

    const interval = setInterval(() => {
      console.log("Timer Running");
      setCount((prev) => prev + 1);
    }, 1000);

    // clean up function for useEffect
    return () => {
      clearInterval(interval);
      console.log("useEffect Stopped");
    };
  }, [showTime]);
  return (
    <>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={() => SetShowTimer((prev) => !prev)}>
          {showTime ? "Stop Timer" : "Start Timer"}
        </button>
        {showTime && <h1>The counter value is {count}</h1>}
      </div>
    </>
  );
}

export default Timer;
