import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "../features/auth/authSlice";

function Login() {
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();

  const container = {
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 8,
    width: 250,
    margin: "20px auto",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  };

  const buttonStyle = (color) => ({
    backgroundColor: color,
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: 5,
    cursor: "pointer"
  });

  return (
    <div style={container}>
      <h2>Login Page</h2>
      {user ? (
        <>
          <p>Welcome, {user}</p>
          <button style={buttonStyle("red")} onClick={() => dispatch(logout())}>
            Logout
          </button>
        </>
      ) : (
        <button style={buttonStyle("green")} onClick={() => dispatch(login("Prathap"))}>
          Login
        </button>
      )}
    </div>
  );
}

export default Login;
