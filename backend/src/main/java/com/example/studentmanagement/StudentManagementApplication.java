package com.example.studentmanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point of the Spring Boot application.
 *
 * @SpringBootApplication combines:
 * - @Configuration: Marks this class as a source of bean definitions.
 * - @EnableAutoConfiguration: Automatically configures Spring Boot based on dependencies.
 * - @ComponentScan: Scans this package and sub-packages (controller, service, repository, model)
 *   for Spring components.
 */
@SpringBootApplication
public class StudentManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentManagementApplication.class, args);
    }
}
