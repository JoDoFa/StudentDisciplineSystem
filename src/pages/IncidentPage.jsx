import React from "react";
import "./IncidentPage.css";

function IncidentPage() {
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
        <button className="bulk-upload">Bulk Upload</button>
        <button className="export-btn">Export</button>
        <button className="download-btn">Download Template</button>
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
            <td><button className="view-btn">View</button></td>
            <td>
              <button className="edit-btn">✎</button>
              <button className="delete-btn">🗑</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default IncidentPage;
