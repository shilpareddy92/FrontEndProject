import React, { useState, useRef } from "react";

// 5.useRef hook
// - Focus remains on input field when we programmatically set it
// - When you click away, focus naturally moves (normal browser behavior)
// - focus(), click events, backgroundColor are DOM features
// - React discourages direct DOM manipulation using document.getElementById() etc.
// - To safely access DOM elements in React, we use the useRef Hook
function Useref() {
  const [input, setInput] = useState("");

  // Create a ref object using useRef
  // null is the initial value
  // This ref will hold a reference to the DOM input element
  const inputRef = useRef(null);
  console.log(inputRef);
  // Direct DOM manipulation

  //   function reset() {
  //     setInput("");
  //   }

  function reset() {
    // Clear the input field by setting state to empty string
    // This triggers a re-render with empty input
    setInput("");
    // Use the ref to access the actual DOM input element
    // .current property holds the DOM node
    // .focus() is a DOM method that focuses the input field
    inputRef.current.focus();
    inputRef.current.style.backgroundColor = "red";
    inputRef.current.style.color = "yellow";
  }
  return (
    <>
      <h1>Useref</h1>
      {/* <input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        type="text"
      /> */}

      <input
        // Attach the ref to this input element
        // After render, inputRef.current will point to this DOM node
        ref={inputRef}
        // Controlled input: value comes from state
        value={input}
        // When user types, update the state with new value
        // e.target.value contains the current input text
        onChange={(e) => setInput(e.target.value)}
        type="text"
      />
      <button onClick={reset}>Reset</button>
    </>
  );
}

export default Useref;

/**
 * KEY POINTS:
 *
 * 1. useRef creates a "box" that can hold a mutable value in its .current property
 *
 * 2. When you attach ref={inputRef} to a DOM element:
 *    - React automatically sets inputRef.current = <that DOM element>
 *    - This happens after the component renders
 *
 * 3. Why use useRef instead of document.getElementById()?
 *    - React way: More declarative and safer
 *    - Avoids conflicts with React's virtual DOM
 *    - Works correctly with React's component lifecycle
 *
 * 4. inputRef.current gives direct access to:
 *    - DOM methods: .focus(), .blur(), .click()
 *    - DOM properties: .style, .value, .classList
 *    - Measurements: .offsetWidth, .scrollTop
 *
 * 5. Important: Changing inputRef.current does NOT trigger re-render
 *    - That's why we can change styles without causing infinite loops
 *    - Only useState changes (setInput) cause re-renders
 */
