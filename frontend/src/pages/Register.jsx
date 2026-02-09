import axios from "axios";
import { useState } from "react";
import "../App.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isValidPassword = (password) =>
    /^(?=.*[@!#&]).{8,}$/.test(password);

  const register = async () => {
    setError("");

    // Frontend validation
    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!isValidPassword(password)) {
      setError(
        "Password must be at least 8 characters and include a special character (@!#&)"
      );
      return;
    }

    try {
      await axios.post(
        "http://localhost:5003/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      //if successful, redirect to login
      window.location.href = "/login";
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <p>Please fill the form to register</p>

      <input
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && <p className="error-text">{error}</p>}

      <button onClick={register}>Register</button>

      <div className="link" onClick={() => (window.location.href = "/login")}>
        Already have an account? Login
      </div>
    </div>
  );
}
