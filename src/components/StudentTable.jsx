import React from 'react';

/**
 * StudentTable component displaying the list of students with Edit and Delete actions.
 */
function StudentTable({ students, searchQuery, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <h3>No students found</h3>
        <p>
          {searchQuery.trim()
            ? `No student records match "${searchQuery}". Try a different name or clear the search.`
            : 'There are no student records yet. Click "+ Add Student" to create one.'}
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Register Number</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>#{student.id}</td>
              <td>
                <span className="reg-badge">{student.registerNumber}</span>
              </td>
              <td className="student-name">{student.name}</td>
              <td>{student.email}</td>
              <td>{student.department}</td>
              <td>Year {student.year}</td>
              <td>
                <div className="action-buttons">
                  <button
                    type="button"
                    className="btn btn-edit btn-sm"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(student)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
