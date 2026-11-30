import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SearchBar from './components/SearchBar';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  searchStudentsByName,
} from './services/studentService';

function App() {
  const [students, setStudents] = useState([]);
  const [totalStudentsCount, setTotalStudentsCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState('dashboard');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch all students from the Spring Boot backend
  const fetchAllStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllStudents();
      setStudents(data);
      setTotalStudentsCount(data.length);
    } catch (err) {
      setError(
        'Unable to connect to the backend server. Please make sure Spring Boot is running on port 8080.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Load students when the application starts
  useEffect(() => {
    fetchAllStudents();
  }, []);

  // Automatically clear success feedback after 3.5 seconds
  useEffect(() => {
    if (!successMessage) return;
    const timer = setTimeout(() => setSuccessMessage(''), 3500);
    return () => clearTimeout(timer);
  }, [successMessage]);

  // Count unique departments among currently loaded students
  const totalDepartments = new Set(
    students.map((student) => student.department.trim().toLowerCase())
  ).size;

  // Handle search input changes using the backend search endpoint
  const handleSearchChange = async (value) => {
    setSearchQuery(value);
    setError('');

    if (!value.trim()) {
      await fetchAllStudents();
      return;
    }

    try {
      const results = await searchStudentsByName(value.trim());
      setStudents(results);
    } catch (err) {
      setError('Failed to search students. Please check the backend connection.');
    }
  };

  // Open the form to add a new student
  const handleOpenAddForm = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  // Open the form pre-filled to edit an existing student
  const handleOpenEditForm = (student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  // Save a newly added student or update an existing one via backend API
  const handleSaveStudent = async (studentData) => {
    setError('');
    try {
      if (editingStudent) {
        await updateStudent(studentData.id, studentData);
        setSuccessMessage('Student updated successfully.');
      } else {
        await addStudent(studentData);
        setSuccessMessage('Student added successfully.');
      }
      setIsFormOpen(false);
      setEditingStudent(null);
      setSearchQuery('');
      await fetchAllStudents();
    } catch (err) {
      setError(
        editingStudent
          ? 'Failed to update student. Please try again.'
          : 'Failed to add student. Please try again.'
      );
    }
  };

  // Open confirmation dialog before deleting a student
  const handleRequestDelete = (student) => {
    setStudentToDelete(student);
  };

  // Permanently remove the selected student via backend DELETE API
  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;
    setError('');
    try {
      await deleteStudent(studentToDelete.id);
      setStudentToDelete(null);
      setSuccessMessage('Student deleted successfully.');
      setSearchQuery('');
      await fetchAllStudents();
    } catch (err) {
      setStudentToDelete(null);
      setError('Failed to delete student. Please try again.');
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        onAddClick={handleOpenAddForm}
      />

      <main className="main-content">
        {activeNav === 'dashboard' && (
          <Dashboard
            totalStudents={totalStudentsCount}
            totalDepartments={totalDepartments}
            filteredCount={students.length}
            onAddClick={handleOpenAddForm}
          />
        )}

        {error && (
          <div className="alert alert-error" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="alert-close"
              onClick={() => setError('')}
              aria-label="Dismiss error"
            >
              &times;
            </button>
          </div>
        )}

        {successMessage && (
          <div className="alert alert-success" role="status">
            <span>{successMessage}</span>
            <button
              type="button"
              className="alert-close"
              onClick={() => setSuccessMessage('')}
              aria-label="Dismiss notification"
            >
              &times;
            </button>
          </div>
        )}

        <section className="table-section card">
          <div className="table-header">
            <div>
              <h3>Student Directory</h3>
              <p className="table-subtitle">
                {students.length} of {totalStudentsCount} students shown
              </p>
            </div>

            <div className="table-controls">
              <SearchBar
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
              />
              {activeNav === 'students' && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleOpenAddForm}
                >
                  + Add Student
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="loading-state">
              <p>Loading students...</p>
            </div>
          ) : (
            <StudentTable
              students={students}
              searchQuery={searchQuery}
              onEdit={handleOpenEditForm}
              onDelete={handleRequestDelete}
            />
          )}
        </section>
      </main>

      {isFormOpen && (
        <StudentForm
          editingStudent={editingStudent}
          onSave={handleSaveStudent}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingStudent(null);
          }}
        />
      )}

      {studentToDelete && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card confirm-modal">
            <div className="modal-header">
              <h3>Confirm Delete</h3>
              <button
                type="button"
                className="close-btn"
                onClick={() => setStudentToDelete(null)}
                aria-label="Close confirmation"
              >
                &times;
              </button>
            </div>
            <p className="confirm-text">
              Are you sure you want to delete{' '}
              <strong>{studentToDelete.name}</strong> (
              {studentToDelete.registerNumber})?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setStudentToDelete(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
