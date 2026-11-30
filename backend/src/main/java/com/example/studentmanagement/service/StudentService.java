package com.example.studentmanagement.service;

import com.example.studentmanagement.model.Student;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service layer that handles business logic for Student management.
 * Sits between the Controller (HTTP layer) and the Repository (Database layer).
 */
@Service
public class StudentService {

    private final StudentRepository studentRepository;

    // Constructor injection: Spring automatically provides the StudentRepository bean
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Add a new student to the database
    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    // Retrieve all students from the database
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Retrieve a single student by their ID
    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    // Update an existing student's details if the student exists
    public Optional<Student> updateStudent(Long id, Student updatedDetails) {
        return studentRepository.findById(id).map(existingStudent -> {
            existingStudent.setRegisterNumber(updatedDetails.getRegisterNumber());
            existingStudent.setName(updatedDetails.getName());
            existingStudent.setEmail(updatedDetails.getEmail());
            existingStudent.setDepartment(updatedDetails.getDepartment());
            existingStudent.setYear(updatedDetails.getYear());
            return studentRepository.save(existingStudent);
        });
    }

    // Delete a student by ID; returns true if deleted, false if student was not found
    public boolean deleteStudent(Long id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // Search for students whose name matches or contains the given search text
    public List<Student> searchStudentsByName(String name) {
        return studentRepository.findByNameContainingIgnoreCase(name);
    }
}
