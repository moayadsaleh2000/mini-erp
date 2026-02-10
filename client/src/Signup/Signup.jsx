import "./Signup.css";
import { Link, useNavigate } from "react-router-dom"; // <-- أضف useNavigate
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate(); // <-- مهم
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = () => {
    if (!username || !email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.find((u) => u.username === username)) {
      alert("Username already exists");
      return;
    }

    if (users.find((u) => u.email === email)) {
      alert("Email already exists");
      return;
    }

    users.push({ username, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    navigate("/login"); // بعد التسجيل يروح للصفحة Login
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
        <Link className="link" to="/login">
          Login
        </Link>
      </div>
    </div>
  );
}
