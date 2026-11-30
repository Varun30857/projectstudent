import React from 'react';

/**
 * Dashboard component displaying summary statistics and the Add Student button.
 */
function Dashboard({ totalStudents, totalDepartments, filteredCount, onAddClick }) {
  return (
    <section className="dashboard-section">
      <div className="page-header">
        <div>
          <h2 className="page-title">Student Management Dashboard</h2>
          <p className="page-subtitle">
            Manage student records, search by name, and track enrollment.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={onAddClick}>
          + Add Student
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card stat-card-primary">
          <span className="stat-label">Total Students</span>
          <strong className="stat-value" data-testid="total-students">
            {totalStudents}
          </strong>
          <span className="stat-note">Registered in system</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Departments</span>
          <strong className="stat-value">{totalDepartments}</strong>
          <span className="stat-note">Active academic streams</span>
        </div>

        <div className="stat-card">
          <span className="stat-label">Showing Records</span>
          <strong className="stat-value">{filteredCount}</strong>
          <span className="stat-note">Matching current filter</span>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
