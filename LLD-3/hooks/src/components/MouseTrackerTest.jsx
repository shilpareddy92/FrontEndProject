import React, { useState } from "react";
import MouseTracker from "./MouseTracker";

function MouseTrackerTest() {
  const [track, setTrack] = useState("y");
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button onClick={() => setTrack(track === "x" ? "y" : "x")}>
        Toggle Tracking ({track === "x" ? "y" : "x"})
      </button>
      <MouseTracker track={track} />
    </div>
  );
}

export default MouseTrackerTest;
