import React from "react";

function Child({ name, sayHelloFn }) {
  console.log("child rendered");
  return (
    <div>
      <button>{name}</button>
      <h1>{sayHelloFn()}</h1>
    </div>
  );
}

// export default Child;
export default React.memo(Child);
//1.Wrap Child component with memo
