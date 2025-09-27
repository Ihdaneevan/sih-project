import React, { useState, useEffect } from "react";
import axios from "axios";
import "./StudentDashboard.css";

type AppliedCourse = {
  course_name: string;
  progress: number;
  description?: string;
  duration?: string;
  mentor?: string;
  skills?: string;
  stipend?: string;
};

function StudentDashboard() {
  // Tabs and profile
  const [activeTab, setActiveTab] = useState("profile");
  const [profileCompletion, setProfileCompletion] = useState(70);
  const [showCompleteProfile, setShowCompleteProfile] = useState(false);

  const [profileFields, setProfileFields] = useState({
    education: "",
    interestedField: "",
    skills: ""
  });

  // Courses
  const [availableCourses, setAvailableCourses] = useState<AppliedCourse[]>([
    { course_name: "Web Development Intern", progress: 0, description: "Learn HTML, CSS, JS, and build web apps", duration: "12 Months", mentor: "John Doe", skills: "HTML, CSS, JavaScript", stipend: "₹5,000/month" },
    { course_name: "AI & Data Science Intern", progress: 0, description: "Learn Python, Machine Learning, and Data Analysis", duration: "12 Months", mentor: "Jane Smith", skills: "Python, ML, Pandas", stipend: "₹6,000/month" },
    { course_name: "Cloud Computing Intern", progress: 0, description: "Learn Cloud infrastructure, AWS, DevOps basics", duration: "12 Months", mentor: "Mike Johnson", skills: "AWS, DevOps, Cloud", stipend: "₹5,000/month" },
  ]);

  const [appliedCourses, setAppliedCourses] = useState<AppliedCourse[]>([
    { course_name: "Web Development", progress: 40, description: "Learn HTML, CSS, JS", duration: "3 months", mentor: "John Doe" },
    { course_name: "AI & Data Science", progress: 70, description: "Learn Python & ML", duration: "6 months", mentor: "Jane Smith" },
  ]);

  const [selectedCourse, setSelectedCourse] = useState<AppliedCourse | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // PM Scheme
  const [isSchemeModalOpen, setIsSchemeModalOpen] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState<{ title: string; description: string } | null>(null);

  // AI Chat
  const [aiMessages, setAiMessages] = useState<{ from: "user" | "ai"; text: string }[]>([]);
  const [aiInput, setAiInput] = useState("");

  // Profile form handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileFields(prev => ({ ...prev, [name]: value }));
  };

  const completeProfile = () => {
    setProfileCompletion(100);
    setShowCompleteProfile(false);
  };

  // Course modal
  const openCourseModal = (course: AppliedCourse) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };
  const closeCourseModal = () => {
    setSelectedCourse(null);
    setIsModalOpen(false);
  };

  const applyCourse = (course: AppliedCourse) => {
    if (appliedCourses.some(c => c.course_name === course.course_name)) {
      alert("You have already applied to this course!");
      return;
    }
    setAppliedCourses(prev => [...prev, { ...course, progress: 0 }]);
    alert(`${course.course_name} applied successfully!`);
  };

  // Scheme modal
  const openSchemeModal = (scheme: { title: string; description: string }) => {
    setSelectedScheme(scheme);
    setIsSchemeModalOpen(true);
  };
  const closeSchemeModal = () => {
    setSelectedScheme(null);
    setIsSchemeModalOpen(false);
  };

  // AI Chat handlers
  const handleAiSend = () => {
    if (!aiInput.trim()) return;

    setAiMessages(prev => {
      const userMessage = { from: "user" as const, text: aiInput };
      const aiMessage = { from: "ai" as const, text: generateAiReply(aiInput) };
      return [...prev, userMessage, aiMessage];
    });

    setAiInput(""); // Clear input after sending
  };

  const generateAiReply = (message: string) => {
    const msg = message.toLowerCase();
    if (msg.includes("hello") || msg.includes("hi")) return "Hello! How can I help you today?";
    if (msg.includes("course")) return "You can apply to courses in the 'Courses' tab!";
    if (msg.includes("scheme")) return "Check out the PM Scheme tab for government skill programs.";
    return "I’m here to help! Can you please elaborate?";
  };

  // Fetch available internships from backend
  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:5000/internships");
        const courses: AppliedCourse[] = res.data.map((c: any) => ({ ...c, progress: 0 }));
        setAvailableCourses(courses);
      } catch (err) {
        console.error("Error fetching internships:", err);
      }
    };
    fetchInternships();
  }, []);

  return (
    <div className="dashboard-page">

  <h1 className="dashboard-title">🎓 STUDENT DASHBOARD</h1>

  {/* Tabs */}
  <div className="tabs">
    <button className={`tab-btn ${activeTab === "profile" ? "active" : ""}`} onClick={() => setActiveTab("profile")}>PROFILE</button>
    <button className={`tab-btn ${activeTab === "courses" ? "active" : ""}`} onClick={() => setActiveTab("courses")}>COURSES</button>
    <button className={`tab-btn ${activeTab === "scheme" ? "active" : ""}`} onClick={() => setActiveTab("scheme")}>PM SCHEME</button>
    <button className={`tab-btn ${activeTab === "ai" ? "active" : ""}`} onClick={() => setActiveTab("ai")}>AI COUNSELOR</button>
  </div>

  {/* Profile Tab */}
  {activeTab === "profile" && (
    <div className="dashboard-card profile-completion glass-card">
      <h2>DASHBOARD</h2>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${profileCompletion}%`}}></div>
      </div>
      <p>{profileCompletion}% Completed</p>

      {!showCompleteProfile && profileCompletion < 100 && (
        <button className="complete-btn animated-btn" onClick={() => setShowCompleteProfile(true)}>Complete Profile</button>
      )}

      {showCompleteProfile && (
        <div className="complete-profile-form">
          <h3>Complete Your Profile</h3>
          <div className="form-group">
            <label>Education</label>
            <input type="text" name="education" value={profileFields.education} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Interested Field</label>
            <input type="text" name="interestedField" value={profileFields.interestedField} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Skills</label>
            <input type="text" name="skills" value={profileFields.skills} onChange={handleChange} />
          </div>
          <button className="save-btn animated-btn" onClick={completeProfile}>Save & Complete</button>
        </div>
      )}

      {/* Applied Courses */}
      {appliedCourses.length > 0 && (
        <div className="applied-courses-card glass-card">
          <h2>APPLIED COURSES</h2>
          {appliedCourses.map((course, index) => (
            <div key={index} className="course-card motion-card" onClick={() => openCourseModal(course)}>
              <h4>{course.course_name}</h4>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
              </div>
              <p >{course.progress}% Completed</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )}

  {/* Courses Tab */}
  {activeTab === "courses" && (
    <div className="dashboard-card glass-card">
      <h2>AVAILABLE INTERNSHIPS</h2>
      <div className="internship-grid">
        {availableCourses.map((course, idx) => (
          <div key={idx} className="internship-card motion-card">
            <h3>{course.course_name}</h3>
            <p>{course.description}</p>
            <p>Duration: {course.duration}</p>
            <p>Stipend: {course.stipend}</p>
            <p>Skills: {course.skills}</p>
            <button className="apply-btn animated-btn" onClick={() => applyCourse(course)}>Apply</button>
          </div>
        ))}
      </div>

      {appliedCourses.length > 0 && (
        <div className="applied-internships glass-card">
          <h2>APPLIED INTERNSHIPS</h2>
          {appliedCourses.map((course, idx) => (
            <div key={idx} className="course-card motion-card">
              <h4>{course.course_name}</h4>
              <p>Progress: {course.progress}%</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )}

  {/* PM Scheme Tab */}
  {activeTab === "scheme" && (
    <div className="dashboard-card pm-scheme glass-card">
      <h2>🇮🇳 PM INDIAN SCHEME</h2>
      <h3>Pradhan Mantri Kaushal Vikas Yojana (PMKVY)</h3>
      <p>This scheme provides skill training to youth across India, aimed at increasing employability and entrepreneurship opportunities. Certified courses are offered free of cost to empower students with industry-ready skills.</p>
      <button
        className="save-btn animated-btn"
        onClick={() =>
          openSchemeModal({
            title: "Pradhan Mantri Kaushal Vikas Yojana (PMKVY)",
            description: "PMKVY provides free skill training and certification to youth, helping them get industry-ready skills and improve employability. Students can enroll in various certified courses across different sectors."
          })
        }
      >
        View Details
      </button>
    </div>
  )}

  {/* AI Tab */}
  {activeTab === "ai" && (
    <div className="dashboard-card ai-counselor glass-card">
      <h2>🤖 AI COUNSELOR</h2>
      <div className="ai-chat-box motion-card">
        {aiMessages.map((msg, idx) => (
          <p key={idx} className={msg.from === "user" ? "user-msg" : "ai-msg"}>
            <strong>{msg.from === "user" ? "You:" : "AI:"}</strong> {msg.text}
          </p>
        ))}
      </div>
      <div className="ai-input-group">
        <input
          type="text"
          placeholder="Ask me anything..."
          value={aiInput}
          onChange={(e) => setAiInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleAiSend(); }}
        />
        <button className="send-btn animated-btn" onClick={handleAiSend}>Send</button>
      </div>
    </div>
  )}

  {/* Course Modal */}
  {isModalOpen && selectedCourse && (
    <div className="modal-overlay" onClick={closeCourseModal}>
      <div className="modal-content motion-card" onClick={e => e.stopPropagation()}>
        <h2>{selectedCourse.course_name}</h2>
        <p><strong>Progress:</strong> {selectedCourse.progress}%</p>
        {selectedCourse.description && <p><strong>Description:</strong> {selectedCourse.description}</p>}
        {selectedCourse.duration && <p><strong>Duration:</strong> {selectedCourse.duration}</p>}
        {selectedCourse.mentor && <p><strong>Mentor:</strong> {selectedCourse.mentor}</p>}
        <button className="save-btn animated-btn" onClick={closeCourseModal}>Close</button>
      </div>
    </div>
  )}

  {/* PM Scheme Modal */}
  {isSchemeModalOpen && selectedScheme && (
    <div className="modal-overlay" onClick={closeSchemeModal}>
      <div className="modal-content motion-card" onClick={e => e.stopPropagation()}>
        <h2>{selectedScheme.title}</h2>
        <p>{selectedScheme.description}</p>
        <button className="save-btn animated-btn" onClick={closeSchemeModal}>Close</button>
      </div>
    </div>
  )}

</div>

  );
}

export default StudentDashboard;
