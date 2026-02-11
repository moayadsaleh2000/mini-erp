import "./Login.css";
import { useState } from "react";
import Swal from "sweetalert2";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const cleanUsername = username.trim();

    if (!cleanUsername || !password) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Please fill all fields",
        confirmButtonColor: "#4f46e5",
      });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const user = users.find(
      (u) => u.username === cleanUsername && u.password === btoa(password),
    );

    if (!user) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Username or Password is incorrect",
        confirmButtonColor: "#ef4444",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Welcome!",
      text: `Hello ${user.username}`,
      confirmButtonColor: "#4f46e5",
    }).then(() => {
      localStorage.setItem("loggedIn", "true");
      window.location.href = "/"; // إعادة تحميل الصفحة لتحديث App.jsx
    });
  };

  return (
    <div className="Login">
      <div className="header">
        <h2>Login</h2>
      </div>
      <div className="body">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
      <div className="tail">
        <span>Don't have an account?</span>
        <a className="link" href="/signup">
          Sign up
        </a>
      </div>
    </div>
  );
}
