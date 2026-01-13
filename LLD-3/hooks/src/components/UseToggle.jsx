import React, { useState } from "react";
//This is hook
function UseToggle(initialValue = false) {
  const [state, setState] = useState(initialValue);
  const toggle = () => setState((prev) => !prev);

  return [state,toggle]
}

export default UseToggle;
