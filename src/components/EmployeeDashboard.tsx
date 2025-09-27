// src/components/EmployeeDashboard.tsx
import React, { useState, useEffect } from "react";
import "./EmployeeDashboard.css";

type Student = {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  skills?: string;
  appliedInterns?: string[];
};

interface InternRequest {
  id: number;
  studentName: string;
  studentEmail: string;
  internshipApplied: string;
  status: string;
  remarks: string;
}

type Internship = {
  title: string;
  description: string;
  duration: string;
  stipend?: string;
  skills?: string;
};

const EmployeeDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("profile");

  // Profile
  const [profileCompletion, setProfileCompletion] = useState(70);
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [profileFields, setProfileFields] = useState({
    name: "John Doe",
    email: "employee@example.com",
    phone: "",
    department: "",
  });

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileFields((prev) => ({ ...prev, [name]: value }));
  };

  const saveProfile = () => {
    setProfileCompletion(100);
    setShowProfileForm(false);
    alert("Profile updated successfully!");
  };

  // Intern Requests (only for profile tab)
  const [internRequests, setInternRequests] = useState<InternRequest[]>([
    { id: 1, studentName: "Naveen", studentEmail: "navi@example.com", internshipApplied: "Frontend", status: "Pending", remarks: "Looking for experience" },
    { id: 2, studentName: "Adhithya", studentEmail: "adhi@example.com", internshipApplied: "Backend", status: "Pending", remarks: "Strong in coding" },
  ]);

  const [popupMessage, setPopupMessage] = useState<string | null>(null);

  const handleUpdateStatus = (id: number, newStatus: string) => {
    setInternRequests(
      internRequests.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
    setPopupMessage("Message passed to the admin");
    setTimeout(() => setPopupMessage(null), 3000);
  };

  // Internships
  const [internships, setInternships] = useState<Internship[]>([]);
  const [internForm, setInternForm] = useState({
    title: "",
    description: "",
    duration: "",
    stipend: "",
    skills: "",
  });

  const handleInternChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setInternForm((prev) => ({ ...prev, [name]: value }));
  };

  const postInternship = async () => {
    if (!internForm.title || !internForm.description || !internForm.duration) {
      alert("Please fill required fields!");
      return;
    }

    try {
      setInternships((prev) => [...prev, { ...internForm }]);
      setInternForm({ title: "", description: "", duration: "", stipend: "", skills: "" });
      alert("Internship posted successfully!");
    } catch (err) {
      alert("Failed to post internship");
    }
  };

  // Students
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/employees");
        const data = await res.json();
        setStudents(data);
      } catch (err) {
        console.error("Error fetching students:", err);
      }
    };
    if (activeTab === "students") fetchStudents();
  }, [activeTab]);

  return (
    <div className="dashboard-page">
      <h1>👔 EMPLOYEE DASHBOARD</h1>

      {/* Tabs */}
      <div className="tabs">
        <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>DASHBOARD</button>
        <button className={activeTab === "post-intern" ? "active" : ""} onClick={() => setActiveTab("post-intern")}>POST INTERN</button>
        <button className={activeTab === "students" ? "active" : ""} onClick={() => setActiveTab("students")}>STUDENTS DETAILS</button>
      </div>

      {/* Profile Tab */}
      {activeTab === "profile" && (
        <div className="dashboard-card profile-section">
          <h2>Profile Completion: {profileCompletion}%</h2>
          {!showProfileForm ? (
            <div>
              <p><strong>Name:</strong> {profileFields.name}</p>
              <p><strong>Email:</strong> {profileFields.email}</p>
              <p><strong>Phone:</strong> {profileFields.phone}</p>
              <p><strong>Department:</strong> {profileFields.department}</p>
              <button onClick={() => setShowProfileForm(true)}>Edit Profile</button>
            </div>
          ) : (
            <div className="profile-form">
              <input type="text" name="name" placeholder="Name" value={profileFields.name} onChange={handleProfileChange} />
              <input type="text" name="phone" placeholder="Phone" value={profileFields.phone} onChange={handleProfileChange} />
              <input type="text" name="department" placeholder="Department" value={profileFields.department} onChange={handleProfileChange} />
              <button onClick={saveProfile}>Save & Update</button>
            </div>
          )}

          {/* Intern Requests (only in profile tab) */}
          <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h2>INTERN REQUESTS</h2>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {internRequests.map((r) => (
                <li key={r.id} style={{ background: "#d6b3ff", padding: "15px 20px", borderRadius: "10px", marginBottom: "10px", color: "#3a0066" }}>
                  <p><strong>{r.studentName}</strong> ({r.studentEmail})</p>
                  <p>Applied Internship: {r.internshipApplied}</p>
                  <p>Status: {r.status}</p>
                  <p>Remarks: {r.remarks}</p>
                  {r.status === "Pending" && (
                    <div>
                      <button onClick={() => handleUpdateStatus(r.id, "Approved")} style={{ marginRight: "10px" }}>Approve</button>
                      <button onClick={() => handleUpdateStatus(r.id, "Rejected")}>Reject</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Post Intern Tab */}
      {activeTab === "post-intern" && (
        <div className="dashboard-card post-intern-section">
          <h2>POST NEW INTERNSHIP</h2>
          <input type="text" name="title" placeholder="Title" value={internForm.title} onChange={handleInternChange} />
          <textarea name="description" placeholder="Description" value={internForm.description} onChange={handleInternChange} />
          <input type="text" name="duration" placeholder="Duration" value={internForm.duration} onChange={handleInternChange} />
          <input type="text" name="stipend" placeholder="Stipend" value={internForm.stipend} onChange={handleInternChange} />
          <input type="text" name="skills" placeholder="Skills Required" value={internForm.skills} onChange={handleInternChange} />
          <button onClick={postInternship}>Post Internship</button>

          {internships.length > 0 && (
            <div className="posted-interns">
              <h3>Posted Internships:</h3>
              {internships.map((intern, idx) => (
                <div key={idx} className="intern-card">
                  <h4>{intern.title}</h4>
                  <p>{intern.description}</p>
                  <p>Duration: {intern.duration} | Stipend: {intern.stipend}</p>
                  <p>Skills: {intern.skills}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Students Tab */}
      {activeTab === "students" && (
        <div className="dashboard-card students-section">
          <h2>STUDENTS DETAILS</h2>
          {students.length === 0 ? (
            <p>Loading students...</p>
          ) : (
            students.map((student, idx) => (
              <div key={idx} className="student-card">
                <p><strong>Name:</strong> {student.name}</p>
                <p><strong>Email:</strong> {student.email}</p>
                <p><strong>Phone:</strong> {student.phone}</p>
                <p><strong>Skills:</strong> {student.skills}</p>
                <p><strong>Applied Internships:</strong> {student.appliedInterns?.join(", ")}</p>
              </div>
            ))
          )}
        </div>
      )}

      {/* Popup */}
      {popupMessage && (
        <div style={{
          position: "fixed",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "#b366ff",
          color: "#fff",
          padding: "15px 25px",
          borderRadius: "10px",
          boxShadow: "4px 4px 12px rgba(0,0,0,0.2)",
          zIndex: 1000,
        }}>
          {popupMessage}
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;
