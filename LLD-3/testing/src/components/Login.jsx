import React, { useState } from "react";
/**Reacting testing library will check whether components exist
 * Jest if the functionality of those components  working as expected
 */

function Login() {
  const [userName, setuserName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState();

  const handleLogin = async (e) => {
    try {
      e.preventDefault();
      setUser(userName);
    } catch (error) {}
  };

  return (
    <div>
      <form data-testid="login-form" onSubmit={handleLogin}>
        <label style={{ margin: "20px" }}>Username</label>
        <input
          type="text"
          placeholder="username"
          value={userName}
          onChange={(e) => setuserName(e.target.value)}
        ></input>
        <label style={{ margin: "20px" }}>Password</label>
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        ></input>
        <button
          data-testid="login"
          style={{ margin: "20px" }}
          disabled={!userName || !password}
          type="submit"
        >
          Login
        </button>
        <h1>user is:{user}</h1>
      </form>
    </div>
  );
}

export default Login;
