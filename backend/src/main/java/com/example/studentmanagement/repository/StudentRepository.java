package com.example.studentmanagement.repository;

import com.example.studentmanagement.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository interface for Student database operations.
 *
 * Extending JpaRepository<Student, Long> automatically provides CRUD methods such as:
 * save(), findAll(), findById(), deleteById(), existsById(), etc.
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    /**
     * Custom derived query method to search students whose name contains
     * the given keyword (case-insensitive).
     * Spring Data JPA generates the SQL query automatically from the method name.
     */
    List<Student> findByNameContainingIgnoreCase(String name);
}
