package com.example.studentmanagement.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Entity class representing a Student record in the MySQL database.
 * Each instance of this class maps to a row in the "students" table.
 */
@Entity
@Table(name = "students")
public class Student {

    // Primary key with auto-increment (MySQL AUTO_INCREMENT)
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Student's unique registration number (e.g., "REG2026001")
    @Column(nullable = false)
    private String registerNumber;

    // Student's full name
    @Column(nullable = false)
    private String name;

    // Student's email address
    @Column(nullable = false)
    private String email;

    // Academic department (e.g., "Computer Science")
    @Column(nullable = false)
    private String department;

    // Current year of study (e.g., 1, 2, 3, 4)
    @Column(nullable = false)
    private Integer year;

    // Default no-argument constructor required by JPA/Hibernate
    public Student() {
    }

    // Parameterized constructor for convenience
    public Student(String registerNumber, String name, String email, String department, Integer year) {
        this.registerNumber = registerNumber;
        this.name = name;
        this.email = email;
        this.department = department;
        this.year = year;
    }

    // Getters and Setters (used by Spring/Jackson to serialize/deserialize JSON and by JPA)

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRegisterNumber() {
        return registerNumber;
    }

    public void setRegisterNumber(String registerNumber) {
        this.registerNumber = registerNumber;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }
}
