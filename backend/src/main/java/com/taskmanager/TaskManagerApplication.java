package com.taskmanager;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

/**
 * Main entry point for the Student Task Manager application.
 *
 * @SpringBootApplication enables:
 *   - @Configuration: marks this as a config class
 *   - @EnableAutoConfiguration: auto-configures Spring based on classpath
 *   - @ComponentScan: scans for components in this package
 *
 * @EnableJpaAuditing: enables automatic population of createdAt/updatedAt fields
 */
@SpringBootApplication
@EnableJpaAuditing
public class TaskManagerApplication {

    public static void main(String[] args) {
        SpringApplication.run(TaskManagerApplication.class, args);
    }
}
