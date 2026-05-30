package com.taskmanager.service.impl;

import com.taskmanager.dto.request.TaskRequest;
import com.taskmanager.dto.response.TaskResponse;
import com.taskmanager.dto.response.TaskStatsResponse;
import com.taskmanager.entity.*;
import com.taskmanager.exception.ResourceNotFoundException;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.repository.UserRepository;
import com.taskmanager.service.TaskService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/**
 * TaskServiceImpl — all business logic for task operations.
 *
 * Key principles:
 *   - All DB operations are @Transactional (atomicity + rollback on error)
 *   - Every task lookup verifies it belongs to the requesting user
 *   - Entity → DTO mapping happens here, keeping entities out of the API layer
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)  // readOnly = true optimizes Hibernate for SELECT queries
    public Page<TaskResponse> getAllTasks(Long userId, TaskStatus status,
                                          TaskPriority priority, String search, Pageable pageable) {
        Page<Task> tasks = taskRepository.findByUserIdWithFilters(
                userId, status, priority,
                (search != null && search.isBlank()) ? null : search,
                pageable
        );
        return tasks.map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public TaskResponse getTaskById(Long taskId, Long userId) {
        Task task = taskRepository.findByIdAndUserId(taskId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", taskId));
        return mapToResponse(task);
    }

    @Override
    @Transactional
    public TaskResponse createTask(TaskRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Task task = Task.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .status(request.getStatus() != null ? request.getStatus() : TaskStatus.PENDING)
                .priority(request.getPriority() != null ? request.getPriority() : TaskPriority.MEDIUM)
                .dueDate(request.getDueDate())
                .user(user)
                .build();

        Task saved = taskRepository.save(task);
        log.info("Task created: '{}' for user {}", saved.getTitle(), userId);
        return mapToResponse(saved);
    }

    @Override
    @Transactional
    public TaskResponse updateTask(Long taskId, TaskRequest request, Long userId) {
        Task task = taskRepository.findByIdAndUserId(taskId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", taskId));

        // Only update fields that were provided (partial updates supported)
        if (request.getTitle() != null) task.setTitle(request.getTitle());
        if (request.getDescription() != null) task.setDescription(request.getDescription());
        if (request.getStatus() != null) task.setStatus(request.getStatus());
        if (request.getPriority() != null) task.setPriority(request.getPriority());
        if (request.getDueDate() != null) task.setDueDate(request.getDueDate());

        Task updated = taskRepository.save(task);
        log.info("Task updated: id={} for user {}", taskId, userId);
        return mapToResponse(updated);
    }

    @Override
    @Transactional
    public void deleteTask(Long taskId, Long userId) {
        Task task = taskRepository.findByIdAndUserId(taskId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Task", "id", taskId));
        taskRepository.delete(task);
        log.info("Task deleted: id={} for user {}", taskId, userId);
    }

    @Override
    @Transactional(readOnly = true)
    public TaskStatsResponse getTaskStats(Long userId) {
        long total = taskRepository.countByUserId(userId);
        long pending = taskRepository.countByUserIdAndStatus(userId, TaskStatus.PENDING);
        long inProgress = taskRepository.countByUserIdAndStatus(userId, TaskStatus.IN_PROGRESS);
        long completed = taskRepository.countByUserIdAndStatus(userId, TaskStatus.COMPLETED);
        long overdue = taskRepository.countOverdueTasks(userId, LocalDateTime.now());

        double completionRate = total > 0 ? (double) completed / total * 100.0 : 0.0;

        return TaskStatsResponse.builder()
                .totalTasks(total)
                .pendingTasks(pending)
                .inProgressTasks(inProgress)
                .completedTasks(completed)
                .overdueTasks(overdue)
                .completionRate(Math.round(completionRate * 10.0) / 10.0)
                .build();
    }

    /**
     * Maps a Task entity to a TaskResponse DTO.
     * Calculates the 'overdue' convenience flag on the fly.
     */
    private TaskResponse mapToResponse(Task task) {
        boolean overdue = task.getDueDate() != null
                && task.getDueDate().isBefore(LocalDateTime.now())
                && task.getStatus() != TaskStatus.COMPLETED;

        return TaskResponse.builder()
                .id(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .status(task.getStatus())
                .priority(task.getPriority())
                .dueDate(task.getDueDate())
                .createdAt(task.getCreatedAt())
                .updatedAt(task.getUpdatedAt())
                .userId(task.getUser().getId())
                .username(task.getUser().getUsername())
                .overdue(overdue)
                .build();
    }
}
