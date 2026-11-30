import axios from 'axios';

// Base URL of the Spring Boot Student REST API
const API_BASE_URL = 'http://localhost:8080/api/students';

// Retrieve all students
export const getAllStudents = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

// Retrieve a single student by ID
export const getStudentById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  return response.data;
};

// Add a new student
export const addStudent = async (studentData) => {
  const response = await axios.post(API_BASE_URL, studentData);
  return response.data;
};

// Update an existing student by ID
export const updateStudent = async (id, studentData) => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, studentData);
  return response.data;
};

// Delete a student by ID
export const deleteStudent = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/${id}`);
  return response.data;
};

// Search students by name (calls GET /api/students/search?name=...)
export const searchStudentsByName = async (name) => {
  const response = await axios.get(`${API_BASE_URL}/search`, {
    params: { name },
  });
  return response.data;
};
