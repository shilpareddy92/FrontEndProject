import React from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { decrement, increment, reset } from "../reduxConfig/counterSlice";



function Counter() {
  //Counterslice will be part of store
  const { count } = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  function handleIncrement() {
    dispatch(increment());
  }

  function handleDecrement() {
    dispatch(decrement());
  }

  function handleReset() {
    dispatch(reset());
  }
  return (
    <>
      <button onClick={handleIncrement}>+</button>
      <h3>{count}</h3>
      <button onClick={handleDecrement}>-</button><br></br>
      <button onClick={handleReset}>reset</button>
    </>
  );
}

export default Counter;
