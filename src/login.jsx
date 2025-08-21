import React, { useState } from "react";
function LogIn({ onLogIn }) {
    
  const [username, setUserName] = useState([""]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() !== "") onLogIn(username);
  }
  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUserName(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
export default LogIn;