import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentLogin.css";

const StudentLogin: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();




  const handleLogin = async () => {
  try {
    const res = await fetch("http://127.0.0.1:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      // Save user info if needed
      localStorage.setItem("studentEmail", email);

      alert(data.message); // optional

      // Navigate to dashboard
      navigate("/student");
    } else {
      alert(data.message);
    }
  } catch (err) {
    console.error("Login error:", err);
    alert("Failed to connect to backend!");
  }
};

  return (
    <div className="register-page">
      <div className="register-wrapper">
        {/* LEFT: Login Form */}
        <div className="register-container">
          <h2 className="register-title">STUDENT LOGIN</h2>
          <div className="form-step1"></div>
            <label>E-Mail:</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Password:</label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Login</button>
          <div className="login-link">
        Don't have an account?{" "}
        <span onClick={() => navigate("/student-register")}>Register</span>
      </div>
        </div>

        
    


        {/* RIGHT: Image */}
        <div className="register-image">
          <div className="image-overlay">
          </div>
        </div>
      </div>
    </div>
  );
};


export default StudentLogin;
