package com.taskmanager;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * Main application class for Task Manager Backend
 * Enables JPA auditing for automatic timestamp management
 */
@SpringBootApplication
@EnableJpaAuditing
public class TaskManagerApplication {

    public static void main(String[] args) {
        SpringApplication.run(TaskManagerApplication.class, args);
        System.out.println("\n=================================");
        System.out.println("Task Manager API is running!");
        System.out.println("Swagger UI: http://localhost:8080/swagger-ui.html");
        System.out.println("=================================\n");
    }
}
