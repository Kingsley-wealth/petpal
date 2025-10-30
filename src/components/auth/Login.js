// src/components/auth/Login.js
import React from "react";

function Login({ onLogin }) {
  return (
    <div className="login-page">
      <h2>Welcome to PetPal</h2>
      <button onClick={onLogin}>Login</button>
    </div>
  );
}

export default Login;
