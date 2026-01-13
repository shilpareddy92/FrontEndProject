import React from "react";
import { useState } from "react";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  function collectSignUpData(e){
    e.preventDefault()

    console.log({name,email,password,userName})

  }
  return (
    <div>
      <h1>Sign up form</h1>
      <div className="form">
        <label>Name</label>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
        <label>Username</label>
        <input type="text" value={userName} onChange={(e)=>setUserName(e.target.value)}/>
        <label>email</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <label>Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <button onClick={collectSignUpData}>Submit</button>
      </div>
    </div>
  );
}

export default Form;
