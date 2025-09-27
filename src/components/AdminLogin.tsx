import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

const AdminLogin: React.FC = () => {
  const [credentials, setCredentials] = useState({ userId: "", password: "" });
  const navigate = useNavigate(); // <--- for navigation

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = () => {
    if (credentials.userId === "admin" && credentials.password === "123") {
      navigate("/admin-dashboard"); // <--- navigate to dashboard
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2>ADMIN LOGIN</h2>
        <input
          type="text"
          name="userId"
          placeholder="User ID"
          value={credentials.userId}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={credentials.password}
          onChange={handleChange}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
};

export default AdminLogin;
