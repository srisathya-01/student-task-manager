package com.taskmanager.dto.response;

import com.taskmanager.entity.TaskPriority;
import com.taskmanager.entity.TaskStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * TaskResponse DTO — what the API sends to the frontend.
 *
 * Why not return the Task entity directly?
 *   1. Entities can have circular references (Task → User → List<Task> → ...) causing infinite JSON loops
 *   2. Entities may expose sensitive fields (password, internal IDs)
 *   3. DTOs let the API evolve independently from the database schema
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TaskResponse {
    private Long id;
    private String title;
    private String description;
    private TaskStatus status;
    private TaskPriority priority;
    private LocalDateTime dueDate;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Long userId;
    private String username;

    /** Convenience field for frontend — is this task past its due date? */
    private boolean overdue;
}
