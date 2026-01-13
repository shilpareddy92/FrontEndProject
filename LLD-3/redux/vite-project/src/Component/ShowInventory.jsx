import React from 'react'
import { useSelector } from 'react-redux'

function ShowInventory() {
    const {count}=useSelector((state)=>state.counter)
  return (
    <div>ShowInventory:{count}</div>
  )
}

export default ShowInventory