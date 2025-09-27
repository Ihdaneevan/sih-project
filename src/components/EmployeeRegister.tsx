import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EmployeeLogin.css"; // reuse CSS
import "./EmployeeRegister.css";
interface FormData {
  name: string;
  email: string;
  password: string;
  phone: string;
  company: string;
  location: string;
  role: string;
  experience: string;
}

const EmployeeRegister: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    phone: "",
    company: "",
    location: "",
    role: "",
    experience: "",
  });

  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Next/Prev
  const handleNext = () => setStep((prev) => Math.min(prev + 1, 2));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  // Submit
  const handleSubmit = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/employee-register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // Parse response as JSON
      const data = await res.json();

      if (res.ok) {
        alert(data.message);
        navigate("/employee-login");
      } else {
        alert(data.message || "Registration failed!");
      }
    } catch (error) {
      console.error("Error during registration:", error);
      alert("Cannot connect to backend. Make sure Flask server is running!");
    }
  };

  return (
    <div className="register-page">
  <div className="register-wrapper">
    {/* LEFT: Form */}
    <div className="register-container">
      <h2 className="register-title">EMPLOYEE REGISTRATION</h2>

      {step === 1 && (
        <div className="form-step">
          <label>Name:</label>
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />

          <label>Email:</label>
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />

          <label>Password:</label>
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />

          <label>Phone:</label>
          <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
        </div>
      )}

      {step === 2 && (
        <div className="form-step">
          <label>Company:</label>
          <input type="text" name="company" placeholder="Company" value={formData.company} onChange={handleChange} />

          <label>Role:</label>
          <input type="text" name="role" placeholder="Role" value={formData.role} onChange={handleChange} />

          <label>Location:</label>
          <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} />

          <label>Experience:</label>
          <input type="text" name="experience" placeholder="Experience" value={formData.experience} onChange={handleChange} />
        </div>
      )}

      <div className="buttons">
        {step > 1 && <button className="prev-btn" onClick={handlePrev}>Previous</button>}
        {step < 2 && <button onClick={handleNext}>Next</button>}
        {step === 2 && <button onClick={handleSubmit}>Submit</button>}
      </div>

      <div className="login-link">
        Already have an account? <span onClick={() => navigate("/employee-login")}>Login</span>
      </div>
    </div>

    {/* RIGHT: Image/Branding */}
    <div className="register-image">
      <div className="image-overlay">
      </div>
    </div>
  </div>
</div>

  );
};

export default EmployeeRegister;

