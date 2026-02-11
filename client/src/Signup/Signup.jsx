import "./Signup.css";
import { useState } from "react";
import Swal from "sweetalert2";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = () => {
    const cleanUsername = username.trim();
    const cleanEmail = email.trim();

    if (!cleanUsername || !cleanEmail || !password || !confirmPassword) {
      Swal.fire({
        icon: "warning",
        title: "Oops...",
        text: "Please fill all fields",
        confirmButtonColor: "#4f46e5",
      });
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Password mismatch",
        text: "Passwords do not match",
        confirmButtonColor: "#ef4444",
      });
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.find((u) => u.username === cleanUsername)) {
      Swal.fire({
        icon: "error",
        title: "Username exists",
        text: "This username is already taken",
        confirmButtonColor: "#ef4444",
      });
      return;
    }

    if (users.find((u) => u.email === cleanEmail)) {
      Swal.fire({
        icon: "error",
        title: "Email exists",
        text: "This email is already registered",
        confirmButtonColor: "#ef4444",
      });
      return;
    }

    // 🔒 تشفير الباسوورد قبل التخزين
    const encryptedPassword = btoa(password);

    users.push({
      username: cleanUsername,
      email: cleanEmail,
      password: encryptedPassword,
    });

    localStorage.setItem("users", JSON.stringify(users));

    Swal.fire({
      icon: "success",
      title: "Account created!",
      text: `Welcome ${cleanUsername}`,
      confirmButtonColor: "#4f46e5",
    }).then(() => {
      window.location.href = "/login";
    });
  };

  return (
    <div className="signup">
      <div className="header">
        <h2>Create Account</h2>
      </div>
      <div className="body">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button onClick={handleSignup}>Sign Up</button>
      </div>
      <div className="tail">
        <span>Already have an account?</span>
        <a className="link" href="/login">
          Login
        </a>
      </div>
    </div>
  );
}
