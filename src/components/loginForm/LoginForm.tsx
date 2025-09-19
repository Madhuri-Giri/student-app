import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { decryptData } from "../../utils/crypto";
import "./LoginForm.css";

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await axios.get(`http://localhost:5000/users?email=${email}`);
      if (res.data.length === 0) {
        alert("User not found");
        return;
      }

      const user = res.data[0];
      const decryptedPassword = decryptData(user.password);

      if (password === decryptedPassword) {
        localStorage.setItem("loggedInUser", JSON.stringify({ email: user.email }));
        navigate("/student-list");
      } else {
        alert("Invalid password");
      }
    } catch (err) {
      console.error(err);
      alert("Login error");
    }
  };

  return (
    <div className="LogIn-main">
      <div className="Login-content shadow-lg">
        <form onSubmit={handleSubmit}>
          <div className="logo-box mb-3">
            <i className="bi bi-person-circle"></i>
          </div>
          <h5 className="text-center">Welcome Back</h5>
          <small className="text-center">Please sign in to continue</small>

          <div className="f-ipt mt-4">
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="f-ipt password-container">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <i className="bi bi-eye"></i> : <i className="bi bi-eye-slash"></i>}
            </span>
          </div>

          <div className="login-btn">
            <button type="submit">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
