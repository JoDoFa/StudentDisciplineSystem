import React from "react";
import "./IncidentPage.css";

function IncidentPage() {
  // Bulk Upload
  const handleBulkUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      alert(`File "${file.name}" uploaded! (Processing logic here)`);
    }
  };

  // Export Table Data
  const handleExport = () => {
    const tableData = [
      ["ID", "Name", "Dept.", "Year", "Section", "Violation"],
      ["01", "John Doe", "BSIT", "III", "", "No Uniform"],
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([tableData], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "incident_records.csv";
    a.click();
  };

  // Download Template
  const handleDownloadTemplate = () => {
    const csv = "ID,Name,Dept.,Year,Section,Violation\n";
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "incident_template.csv";
    a.click();
  };

  return (
    <div className="incident-container">
      {/* Header */}
      <div className="incident-header-bar">
        <h1 className="incident-title">Student Management ▸ Incident Management</h1>
        <div className="user-account">
          <img src="/rcclogo.png" alt="RCC Logo" className="account-logo" />
          <span className="account-name">OSA</span>
          <span className="dropdown-icon">▾</span>
        </div>
      </div>

      {/* Violation Entry Form */}
      <div className="violation-entry">
        <h3>Violation Entry</h3>
        <div className="form-grid">
          <div>
            <label>Name of Student</label>
            <input type="text" defaultValue="John Doe" />
          </div>
          <div>
            <label>Year</label>
            <input type="text" defaultValue="III" />
          </div>
          <div>
            <label>Student ID</label>
            <input type="text" defaultValue="01" />
          </div>
          <div>
            <label>Types of Violation</label>
            <select>
              <option>Select Violation</option>
            </select>
          </div>
          <div>
            <label>Number of Offense</label>
            <select>
              <option>1st</option>
            </select>
          </div>
          <div>
            <label>Violation</label>
            <select>
              <option>No Uniform</option>
            </select>
          </div>
          <div>
            <label>Department</label>
            <input type="text" defaultValue="BSIT" />
          </div>
          <div>
            <label>Sanction</label>
            <select>
              <option>Written Warning</option>
            </select>
            <button className="add-btn">Add</button>
          </div>
        </div>
      </div>

      {/* Table Header Controls */}
      <div className="table-controls">
        <input type="text" placeholder="Search..." />
        <button
          className="bulk-upload"
          onClick={() => document.getElementById("bulkUploadInput").click()}
        >
          Bulk Upload
        </button>
        <input
          type="file"
          id="bulkUploadInput"
          style={{ display: "none" }}
          onChange={handleBulkUpload}
        />
        <button className="export-btn" onClick={handleExport}>
          Export
        </button>
      </div>

      {/* Data Table */}
      <table className="incident-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Dept.</th>
            <th>Year</th>
            <th>Section</th>
            <th>Violation</th>
            <th>Profile</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>01</td>
            <td>John Doe</td>
            <td>BSIT</td>
            <td>III</td>
            <td></td>
            <td>No Uniform</td>
            <td>
              <button className="view-btn">View</button>
            </td>
            <td>
              <button className="edit-btn">✎</button>
              <button className="delete-btn">🗑</button>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Download Template at Bottom Right */}
      <div className="download-template">
        <button onClick={handleDownloadTemplate}>Download Template</button>
      </div>
    </div>
  );
}

export default IncidentPage;
