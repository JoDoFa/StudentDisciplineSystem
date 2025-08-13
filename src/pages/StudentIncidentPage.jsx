import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentIncidentPage.css";

export default function StudentIncidentPage() {
  const [students, setStudents] = useState([
    { name: "John Doe", id: "01", department: "BSIT", year: "III" }
  ]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState(""); // NEW STATE
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleAddStudent = (e) => {
    e.preventDefault();
    const form = e.target;
    const newStudent = {
      name: form.name.value,
      email: form.email.value,
      id: form.id.value,
      department: form.department?.value || "",
      year: form.year?.value || "",
      grade: form.grade?.value || "",
      section: form.section?.value || "",
      strand: form.strand?.value || ""
    };
    setStudents([...students, newStudent]);
    setShowAddModal(false);
    setSelectedLevel("");
  };

  const handleBulkUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      alert(`File "${file.name}" uploaded! (Processing logic here)`);
    }
  };

  const handleExport = () => {
    const csv = [
      ["Name", "ID", "Department", "Year"],
      ...students.map((s) => [s.name, s.id, s.department, s.year])
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students.csv";
    a.click();
  };

  const handleDownloadTemplate = () => {
    const csv = "Name,ID,Department,Year\n";
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "template.csv";
    a.click();
  };

  const goToIncidentPage = (student) => {
    setSelectedStudent(student);
    navigate("/incident", { state: { student } });
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header-bar">
        <h1 className="dashboard-title">Student Management</h1>
        <div className="user-account">
          <img src="/RCCLOGO.png" alt="Rcc Logo" className="account-logo" />
          <span className="account-name">OSA</span>
          <span className="dropdown-icon">▾</span>
        </div>
      </div>

      {/* Search + Buttons */}
      <div className="top-bar">
        <div className="search-box">
          <input type="text" placeholder="Search..." />
          <button className="search-btn">Search</button>
        </div>
        <div className="top-buttons">
          <button className="btn add" onClick={() => setShowAddModal(true)}>
            + Add
          </button>
          <button
            className="btn bulk"
            onClick={() => fileInputRef.current.click()}
          >
            Bulk Upload
          </button>
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleBulkUpload}
          />
          <button className="btn export" onClick={handleExport}>
            Export
          </button>
          <button
            className="btn filter"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            Filter
          </button>
          {filterOpen && (
            <div className="filter-dropdown">Filter options here...</div>
          )}
        </div>
      </div>

      {/* Table */}
      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Department</th>
            <th>Year</th>
            <th>Action</th>
            <th>Incident</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, idx) => (
            <tr key={idx}>
              <td>{s.name}</td>
              <td>{s.id}</td>
              <td>{s.department}</td>
              <td>{s.year}</td>
              <td>
                <button
                  className="btn view"
                  onClick={() => {
                    setSelectedStudent(s);
                    setShowViewModal(true);
                  }}
                >
                  View
                </button>
              </td>
              <td>
                <button
                  className="btn configure"
                  onClick={() => goToIncidentPage(s)}
                >
                  Configure
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Download Template Button */}
      <div className="download-template">
        <button onClick={handleDownloadTemplate}>Download Template</button>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Add Student</h3>
            <form onSubmit={handleAddStudent}>
              <label>
                Name<span style={{ color: "red" }}>*</span>
              </label>
              <input name="name" required />

              <label>
                Email<span style={{ color: "red" }}>*</span>
              </label>
              <input name="email" type="email" required />

              {/* Radio Buttons */}
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="level"
                    value="junior"
                    checked={selectedLevel === "junior"}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    required
                  />
                  Junior High School
                </label>
                <label>
                  <input
                    type="radio"
                    name="level"
                    value="senior"
                    checked={selectedLevel === "senior"}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                  />
                  Senior High School
                </label>
                <label>
                  <input
                    type="radio"
                    name="level"
                    value="college"
                    checked={selectedLevel === "college"}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                  />
                  College
                </label>
              </div>

              {/* Conditional Fields */}
              {selectedLevel === "junior" && (
                <>
                  <label>ID<span style={{ color: "red" }}>*</span></label>
                  <input name="id" required />

                  <label>Grade<span style={{ color: "red" }}>*</span></label>
                  <select name="grade" required>
                    <option value="">Select Grade</option>
                    <option value="7">Grade 7</option>
                    <option value="8">Grade 8</option>
                    <option value="9">Grade 9</option>
                    <option value="10">Grade 10</option>
                  </select>

                  <label>Section<span style={{ color: "red" }}>*</span></label>
                  <select name="section" required>
                    <option value="">Select Section</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                  </select>
                </>
              )}

              {selectedLevel === "senior" && (
                <>
                  <label>ID<span style={{ color: "red" }}>*</span></label>
                  <input name="id" required />

                  <label>Grade<span style={{ color: "red" }}>*</span></label>
                  <select name="grade" required>
                    <option value="">Select Grade</option>
                    <option value="11">Grade 11</option>
                    <option value="12">Grade 12</option>
                  </select>

                  <label>Section<span style={{ color: "red" }}>*</span></label>
                  <select name="section" required>
                    <option value="">Select Section</option>
                    <option value="A">A</option>
                    <option value="B">B</option>
                  </select>

                  <label>Strand<span style={{ color: "red" }}>*</span></label>
                  <input name="strand" required />
                </>
              )}

              {selectedLevel === "college" && (
                <>
                  <label>ID<span style={{ color: "red" }}>*</span></label>
                  <input name="id" required />

                  <label>Department<span style={{ color: "red" }}>*</span></label>
                  <select name="department" required>
                    <option value="">Select Department</option>
                    <option value="BSIT">BSIT</option>
                    <option value="BSED">BSED</option>
                  </select>

                  <label>Year<span style={{ color: "red" }}>*</span></label>
                  <select name="year" required>
                    <option value="">Select Year</option>
                    <option value="I">I</option>
                    <option value="II">II</option>
                    <option value="III">III</option>
                    <option value="IV">IV</option>
                  </select>
                </>
              )}

              {/* Buttons */}
              <div className="button-row">
                <button type="button" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {showViewModal && selectedStudent && (
        <div className="modal">
          <div className="modal-content">
            <h3>Student Details</h3>
            <p><b>Name:</b> {selectedStudent.name}</p>
            <p><b>ID:</b> {selectedStudent.id}</p>
            <p><b>Department:</b> {selectedStudent.department}</p>
            <p><b>Year:</b> {selectedStudent.year}</p>
            <div className="modal-actions">
              <button className="btn close" onClick={() => setShowViewModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
