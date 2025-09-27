import React, { useState } from "react";
import "./AdminDashboard.css";

interface Student { id: number; name: string; email: string; course: string; age: number; contact: string; }
interface Employee { id: number; name: string; position: string; email: string; phone: string; department: string; }
interface Intern { id: number; name: string; technologies: string; internship: string; duration: string; mentor: string; }
interface InternRequest { id: number; studentName: string; studentEmail: string; internshipApplied: string; status: string; remarks: string; }

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("students");
  const [selectedItem, setSelectedItem] = useState<Student | Employee | Intern | InternRequest | null>(null);

  const [students] = useState<Student[]>([
    { id: 1, name: "Adhithya", email: "adhi@example.com", course: "CSE", age: 21, contact: "1234567890" },
    { id: 2, name: "Varun", email: "varun4@example.com", course: "IT", age: 22, contact: "9876543210" },
  ]);

  const [employees] = useState<Employee[]>([
    { id: 1, name: "Vijay Kumar", position: "Manager", email: "kumar@example.com", phone: "1112223333", department: "HR" },
    { id: 2, name: "Dhawan", position: "Developer", email: "dn@example.com", phone: "4445556666", department: "IT" },
  ]);

  const [interns] = useState<Intern[]>([
    { id: 1, name: "Java Full Stack", technologies: "Java,SpringBoot,Javascript,React", internship: "Developer", duration: "12 months", mentor: "Vijay Kumar" },
    { id: 2, name: "Python Development", technologies: "Python,Django", internship: "Backend", duration: "12 months", mentor: "Vikram" },
  ]);

  const [internRequests, setInternRequests] = useState<InternRequest[]>([
    { id: 1, studentName: "Adhithya", studentEmail: "adhi@example.com", internshipApplied: "Frontend", status: "Pending", remarks: "Looking for experience" },
    { id: 2, studentName: "Varun", studentEmail: "varun@example.com", internshipApplied: "Backend", status: "Approved", remarks: "Strong in coding" },
  ]);

  const handleCloseModal = () => setSelectedItem(null);

  // Update status function
  const handleUpdateStatus = (id: number, newStatus: string) => {
    setInternRequests(internRequests.map(r => r.id === id ? { ...r, status: newStatus } : r));
  };

  // Type Guards
  const isStudent = (item: any): item is Student => "course" in item;
  const isEmployee = (item: any): item is Employee => "position" in item;
  const isIntern = (item: any): item is Intern => "internship" in item && "duration" in item;
  const isInternRequest = (item: any): item is InternRequest => "internshipApplied" in item;

  return (
    <div className="dashboard-container">
      <h2>ADMIN DASHBOARD</h2>

      {/* Tabs */}
      <div className="tabs">
        {["STUDENTS", "EMPLOYEES", "INTERNS", "REQUESTS"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "internRequests" ? "Intern Req Details" : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === "STUDENTS" && (
          <ul>
            {students.map((s) => (
              <li key={s.id} onClick={() => setSelectedItem(s)}>
                {s.name} - {s.email} - {s.course}
              </li>
            ))}
          </ul>
        )}

        {activeTab === "EMPLOYEES" && (
          <ul>
            {employees.map((e) => (
              <li key={e.id} onClick={() => setSelectedItem(e)}>
                {e.name} - {e.position} - {e.email}
              </li>
            ))}
          </ul>
        )}

        {activeTab === "INTERNS" && (
          <ul>
            {interns.map((i) => (
              <li key={i.id} onClick={() => setSelectedItem(i)}>
                {i.name} - {i.technologies} - {i.internship}
              </li>
            ))}
          </ul>
        )}

        {activeTab === "REQUESTS" && (
          <ul>
            {internRequests.map((r) => (
              <li key={r.id} onClick={() => setSelectedItem(r)}>
                {r.studentName} - {r.studentEmail} - {r.internshipApplied} - {r.status}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Modal */}
      {selectedItem && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={handleCloseModal}>X</button>

            {isStudent(selectedItem) && (
              <div>
                <h3>{selectedItem.name} (STUDENTS)</h3>
                <p>Email: {selectedItem.email}</p>
                <p>Course: {selectedItem.course}</p>
                <p>Age: {selectedItem.age}</p>
                <p>Contact: {selectedItem.contact}</p>
              </div>
            )}

            {isEmployee(selectedItem) && (
              <div>
                <h3>{selectedItem.name} (EMPLOYEE)</h3>
                <p>Email: {selectedItem.email}</p>
                <p>Position: {selectedItem.position}</p>
                <p>Phone: {selectedItem.phone}</p>
                <p>Department: {selectedItem.department}</p>
              </div>
            )}

            {isIntern(selectedItem) && (
              <div>
                <h3>{selectedItem.name} (INTERNSHIP)</h3>
                <p>Email: {selectedItem.technologies}</p>
                <p>Internship: {selectedItem.internship}</p>
                <p>Duration: {selectedItem.duration}</p>
                <p>Mentor: {selectedItem.mentor}</p>
              </div>
            )}

            {isInternRequest(selectedItem) && (
              <div>
                <h3>{selectedItem.studentName} (INTERN REQUEST)</h3>
                <p>Email: {selectedItem.studentEmail}</p>
                <p>Applied Internship: {selectedItem.internshipApplied}</p>
                <p>Status: {selectedItem.status}</p>
                <p>Remarks: {selectedItem.remarks}</p>

                {selectedItem.status === "Pending" && (
                  <div style={{ marginTop: "15px" }}>
                    <button
                      onClick={() => {
                        handleUpdateStatus(selectedItem.id, "Approved");
                        handleCloseModal();
                      }}
                      style={{ marginRight: "10px" }}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        handleUpdateStatus(selectedItem.id, "Rejected");
                        handleCloseModal();
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
