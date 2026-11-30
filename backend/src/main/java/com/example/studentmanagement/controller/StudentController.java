package com.example.studentmanagement.controller;

import com.example.studentmanagement.model.Student;
import com.example.studentmanagement.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST Controller that exposes HTTP endpoints for managing students.
 * All endpoints in this controller start with "/api/students".
 */
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService studentService;

    // Constructor injection of StudentService
    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    /**
     * POST /api/students
     * Adds a new student.
     *
     * @RequestBody converts incoming JSON into a Student object.
     * Returns HTTP 201 (Created) with the saved student.
     */
    @PostMapping
    public ResponseEntity<Student> addStudent(@RequestBody Student student) {
        Student savedStudent = studentService.addStudent(student);
        return new ResponseEntity<>(savedStudent, HttpStatus.CREATED);
    }

    /**
     * GET /api/students
     * Retrieves all students.
     *
     * Returns HTTP 200 (OK) with the list of students.
     */
    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        List<Student> students = studentService.getAllStudents();
        return ResponseEntity.ok(students);
    }

    /**
     * GET /api/students/{id}
     * Retrieves a single student by ID.
     *
     * @PathVariable extracts {id} from the URL path.
     * Returns HTTP 200 (OK) if found, or HTTP 404 (Not Found) if not found.
     */
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return studentService.getStudentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * PUT /api/students/{id}
     * Updates an existing student's details.
     *
     * Returns HTTP 200 (OK) with the updated student, or HTTP 404 (Not Found) if not found.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student studentDetails) {
        return studentService.updateStudent(id, studentDetails)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * DELETE /api/students/{id}
     * Deletes a student by ID.
     *
     * Returns HTTP 200 (OK) with a confirmation message, or HTTP 404 (Not Found) if not found.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(@PathVariable Long id) {
        boolean deleted = studentService.deleteStudent(id);
        if (deleted) {
            return ResponseEntity.ok("Student deleted successfully.");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Student not found with id: " + id);
    }

    /**
     * GET /api/students/search?name={name}
     * Searches students by name (case-insensitive partial match).
     *
     * @RequestParam extracts the "name" query parameter from the URL.
     * Returns HTTP 200 (OK) with the matching students.
     */
    @GetMapping("/search")
    public ResponseEntity<List<Student>> searchStudentsByName(@RequestParam String name) {
        List<Student> results = studentService.searchStudentsByName(name);
        return ResponseEntity.ok(results);
    }
}
