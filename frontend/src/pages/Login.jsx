import axios from "axios";
import { useState } from "react";
import "../App.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidPassword = (password) =>
    /^(?=.*[@!#&]).{8,}$/.test(password);

  const login = async () => {
    setError("");

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!isValidPassword(password)) {
      setError(
        "Password must be at least 8 characters and include a special character (@!#&)."
      );
      return;
    }

    try {
      const res = await axios.post(
  "http://localhost:5003/api/auth/login",
  { email, password }
);

sessionStorage.setItem("token", res.data.token);
console.log("TOKEN:", res.data.token);

window.location.href = "/todos";

    } catch (err) {
      setError(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <p>Please login to access your todo list</p>

      <input
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* frontend msg error */}
      {error && <p className="error-text">{error}</p>}

      <button onClick={login}>Login</button>

      <div className="link" onClick={() => (window.location.href = "/register")}>
        New user? Create an account
      </div>
    </div>
  );
}
