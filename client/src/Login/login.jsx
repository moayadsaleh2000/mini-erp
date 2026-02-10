import "./login.css";
import { Link } from "react-router-dom";
export default function Login() {
  return (
    <div className="Login">
      <div className="header">
        <h2>Login</h2>
      </div>
      <div className="body">
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
        <button>Login</button>
      </div>
      <div className="tail">
        <span>Dont have an account?</span>
        <Link className="link" to="/signup">
          Sign up
        </Link>
      </div>
    </div>
  );
}
