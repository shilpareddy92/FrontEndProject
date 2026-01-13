import { Link } from "react-router-dom";

import React from 'react'

function Navbar() {
  return (
   <div style={{display:"flex" , gap:'20px'}}>
      <Link to='/'>Home</Link>
      <Link to='inventory'>Inventory</Link>
    </div>
  )
}

export default Navbar