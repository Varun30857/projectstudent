import React from 'react';

/**
 * Sidebar component displaying the application title and navigation links.
 */
function Sidebar({ activeNav, onSelectNav, onAddClick }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-badge">SMS</span>
        <div>
          <h1 className="brand-title">Student MS</h1>
          <p className="brand-subtitle">Admin Dashboard</p>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        <button
          type="button"
          className={`nav-item ${activeNav === 'dashboard' ? 'active' : ''}`}
          onClick={() => onSelectNav('dashboard')}
        >
          Dashboard
        </button>

        <button
          type="button"
          className={`nav-item ${activeNav === 'students' ? 'active' : ''}`}
          onClick={() => onSelectNav('students')}
        >
          Students
        </button>

        <button
          type="button"
          className="nav-item nav-item-accent"
          onClick={onAddClick}
        >
          + Add Student
        </button>
      </nav>

      <div className="sidebar-footer">
        <p>Phase 2: Frontend UI</p>
      </div>
    </aside>
  );
}

export default Sidebar;
