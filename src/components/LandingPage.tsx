import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LandingPage: React.FC = () => {
  const [showRoles, setShowRoles] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* ======= Top Gradient Hero Section ======= */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">SMART INTERNSHIP AI</h1>
          <p className="hero-quote">
            Studies build knowledge, internships build experience<br />
            together they shape a successful career
          </p>
          {!showRoles && (
            <button className="get-started-btn" onClick={() => setShowRoles(true)}>
              Get Started
            </button>
          )}

          {showRoles && (
            <div className="roles-container">
              <div className="role-card" onClick={() => navigate("/student-register")}>
                <div className="role-icon">🎓</div>
                <h2>STUDENT</h2>
              </div>
              <div className="role-card" onClick={() => navigate("/employee-register")}>
                <div className="role-icon">💼</div>
                <h2>EMPLOYEE</h2>
              </div>
              <div className="role-card" onClick={() => navigate("/admin-login")}>
                <div className="role-icon">🛡️</div>
                <h2>ADMIN</h2>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ======= Bottom White Details Section ======= */}
      <section className="details-section">
        <h3>ABOUT SMART INTERNSHIP AI</h3>
        <p>
          At Smart Internship AI, our vision is to revolutionize how students bridge the gap between education and industry. We believe that knowledge + experience = opportunity, and our platform is designed to make that formula a reality.
        </p>

        <div className="benefits-container">
          <div className="benefit-box">
            <div className="benefit-icon">🎯</div>
            <h3>Skill-Batch Matching</h3>
          </div>
          <div className="benefit-box">
            <div className="benefit-icon">🤖</div>
            <h3>AI Counselor</h3>
          </div>
          <div className="benefit-box">
            <div className="benefit-icon">🇮🇳</div>
            <h3>PM Indian Scheme</h3>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
