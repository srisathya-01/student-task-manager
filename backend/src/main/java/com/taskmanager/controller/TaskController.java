package com.taskmanager.controller;

import com.taskmanager.dto.request.TaskRequest;
import com.taskmanager.dto.response.TaskResponse;
import com.taskmanager.dto.response.TaskStatsResponse;
import com.taskmanager.entity.TaskPriority;
import com.taskmanager.entity.TaskStatus;
import com.taskmanager.entity.User;
import com.taskmanager.exception.ResourceNotFoundException;
import com.taskmanager.repository.UserRepository;
import com.taskmanager.service.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

/**
 * TaskController — REST API for task CRUD operations.
 *
 * All endpoints are PROTECTED (JWT required).
 * The 'Authentication' parameter is injected by Spring Security
 * and contains the logged-in user's info from the JWT.
 *
 * @SecurityRequirement tells Swagger to show the lock icon on these endpoints.
 */
@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@Tag(name = "Tasks", description = "Task management endpoints")
@SecurityRequirement(name = "bearerAuth")
public class TaskController {

    private final TaskService taskService;
    private final UserRepository userRepository;

    /**
     * GET /api/tasks
     * Supports: ?status=PENDING&priority=HIGH&search=math&page=0&size=10&sort=dueDate,asc
     */
    @GetMapping
    @Operation(summary = "Get all tasks", description = "Returns paginated tasks with optional filters")
    public ResponseEntity<Page<TaskResponse>> getAllTasks(
            @RequestParam(required = false) TaskStatus status,
            @RequestParam(required = false) TaskPriority priority,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            Authentication authentication
    ) {
        Long userId = getCurrentUserId(authentication);
        Sort sort = sortDir.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(taskService.getAllTasks(userId, status, priority, search, pageable));
    }

    /** GET /api/tasks/stats — dashboard statistics */
    @GetMapping("/stats")
    @Operation(summary = "Get task statistics", description = "Returns counts and completion rate")
    public ResponseEntity<TaskStatsResponse> getStats(Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        return ResponseEntity.ok(taskService.getTaskStats(userId));
    }

    /** GET /api/tasks/{id} */
    @GetMapping("/{id}")
    @Operation(summary = "Get task by ID")
    public ResponseEntity<TaskResponse> getTaskById(@PathVariable Long id, Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        return ResponseEntity.ok(taskService.getTaskById(id, userId));
    }

    /** POST /api/tasks */
    @PostMapping
    @Operation(summary = "Create a new task")
    public ResponseEntity<TaskResponse> createTask(
            @Valid @RequestBody TaskRequest request,
            Authentication authentication
    ) {
        Long userId = getCurrentUserId(authentication);
        TaskResponse response = taskService.createTask(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /** PUT /api/tasks/{id} */
    @PutMapping("/{id}")
    @Operation(summary = "Update an existing task")
    public ResponseEntity<TaskResponse> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskRequest request,
            Authentication authentication
    ) {
        Long userId = getCurrentUserId(authentication);
        return ResponseEntity.ok(taskService.updateTask(id, request, userId));
    }

    /** DELETE /api/tasks/{id} */
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a task")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id, Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        taskService.deleteTask(id, userId);
        return ResponseEntity.noContent().build();
    }

    /**
     * Extracts the authenticated user's database ID from the JWT principal.
     * Authentication.getName() returns the email (set as subject in JwtUtil).
     */
    private Long getCurrentUserId(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
        return user.getId();
    }
}
