import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EmployeeLogin.css"; // reuse CSS
import "./EmployeeRegister.css";

const EmployeeLogin: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/employee-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert(errorData.message);
        return;
      }

      const data = await res.json();
      localStorage.setItem("employeeEmail", email);
      alert(data.message);
      navigate("/employee-dashboard");
    } catch (err) {
      console.error("Login error:", err);
      alert("Failed to connect to backend. Make sure Flask server is running!");
    }
  };

  return (
    <div className="register-page">
  <div className="register-wrapper">
    {/* LEFT: Login Form */}
    <div className="register-container">
      <h2 className="register-title">Employee Login</h2>

      <div className="form-step">
        <label>Email:</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password:</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>

      <div className="login-link">
        Don't have an account?{" "}
        <span onClick={() => navigate("/employee-register")}>Register</span>
      </div>
    </div>

    {/* RIGHT: Image / Branding */}
    <div className="register-image">
      <div className="image-overlay">
      </div>
    </div>
  </div>
</div>

  );
};

export default EmployeeLogin;
