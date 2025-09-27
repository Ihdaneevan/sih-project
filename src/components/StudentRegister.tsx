import React, { useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentRegister.css";
import "./StudentLogin.css";
declare module "*.css";
const locations = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttarakhand",
  "Uttar Pradesh",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Lakshadweep",
  "Delhi",
  "Puducherry",  "Ladakh",  "Jammu and Kashmir","Ladakh"
];



interface StudentFormData {
  name: string;
  email: string;
  password: string;
  phone: string;
  education: string;
  location: string;
  skills: string[];
  resume: File | null;
}

const StudentRegister: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<StudentFormData>({
    name: "",
    email: "",
    password: "",
    phone: "",
    education: "",
    location: "",
    skills: [],
    resume: null,
  });
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Toggle skill selection
  const handleSkillClick = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  // Handle file input
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFormData((prev) => ({ ...prev, resume: e.target.files![0] }));
    }
  };

  // Next / Prev
  const handleNext = () => setStep((prev) => Math.min(prev + 1, 3));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  // Submit
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const response = await fetch("http://127.0.0.1:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        education: formData.education,
        location: formData.location,
        skills: formData.skills,
      }),
    });

    if (!response.ok) {
      throw new Error(`Unexpected response: ${await response.text()}`);
    }

    const data = await response.json();
    console.log("Registration success:", data);
    alert("Registration successful!");
    navigate("/student-login"); // go to login page
  } catch (error) {
    console.error("Error during registration:", error);
    alert("Registration failed!");
  }
};




  return (<div className="register-page">
  <div className="register-wrapper">
    {/* LEFT: Form */}
    <div className="register-container">
      <h2 className="register-title">STUDENT REGISTRATION</h2>

      {step === 1 && (
        <div className="form-step">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <label>Email:</label>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password:</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
      )}

      {step === 2 && (
        <div className="form-step">
          <label>Education:</label>
          <input
            type="text"
            name="education"
            placeholder="Education"
            value={formData.education}
            onChange={handleChange}
          />

          <label>Location:</label>
          <select
            name="location"
            value={formData.location}
            onChange={handleChange}
          >
            <option value="">Select Location</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>

          
          <div className="form-step">
          <label>Upload Resume:</label>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
          />
        </div>
        </div>
      )}

      
      <div className="buttons">
        {step > 1 && <button onClick={handlePrev}>Previous</button>}
        {step < 2 && <button onClick={handleNext}>Next</button>}
        {step === 2 && <button onClick={handleSubmit}>Submit</button>}
      </div>

      <div className="login-link">
        Already have an account?{" "}
        <span onClick={() => navigate("/student-login")}>Login</span>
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

export default StudentRegister;
