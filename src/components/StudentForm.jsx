import React, { useState, useEffect } from 'react';

/**
 * StudentForm component used in a modal for both adding a new student
 * and editing an existing student.
 */
function StudentForm({ editingStudent, onSave, onCancel }) {
  const [registerNumber, setRegisterNumber] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [year, setYear] = useState('1');
  const [error, setError] = useState('');

  // Populate fields when editing an existing student
  useEffect(() => {
    if (editingStudent) {
      setRegisterNumber(editingStudent.registerNumber);
      setName(editingStudent.name);
      setEmail(editingStudent.email);
      setDepartment(editingStudent.department);
      setYear(String(editingStudent.year));
    } else {
      setRegisterNumber('');
      setName('');
      setEmail('');
      setDepartment('');
      setYear('1');
    }
    setError('');
  }, [editingStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !registerNumber.trim() ||
      !name.trim() ||
      !email.trim() ||
      !department.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    const studentData = {
      registerNumber: registerNumber.trim(),
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
      year: Number(year),
    };

    if (editingStudent) {
      studentData.id = editingStudent.id;
    }

    onSave(studentData);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-header">
          <h3>{editingStudent ? 'Edit Student' : 'Add New Student'}</h3>
          <button
            type="button"
            className="close-btn"
            onClick={onCancel}
            aria-label="Close form"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="student-form">
          {error && <p className="form-error">{error}</p>}

          <div className="form-group">
            <label htmlFor="registerNumber">Register Number</label>
            <input
              id="registerNumber"
              type="text"
              placeholder="e.g. REG2026006"
              value={registerNumber}
              onChange={(e) => setRegisterNumber(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Ananya Das"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="e.g. ananya@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <input
                id="department"
                type="text"
                placeholder="e.g. Computer Science"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="year">Year</label>
              <select
                id="year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="1">Year 1</option>
                <option value="2">Year 2</option>
                <option value="3">Year 3</option>
                <option value="4">Year 4</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingStudent ? 'Update Student' : 'Save Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
