package com.taskmanager.dto.request;

import com.taskmanager.entity.TaskPriority;
import com.taskmanager.entity.TaskStatus;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.time.LocalDateTime;

/** Payload for POST /api/tasks and PUT /api/tasks/{id} */
@Data
public class TaskRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 200, message = "Title must be under 200 characters")
    private String title;

    private String description;

    private TaskStatus status;

    private TaskPriority priority;

    /** Due date must be in the future when creating a task */
    private LocalDateTime dueDate;
}
