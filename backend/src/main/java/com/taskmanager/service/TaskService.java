package com.taskmanager.service;

import com.taskmanager.dto.request.TaskRequest;
import com.taskmanager.dto.response.TaskResponse;
import com.taskmanager.dto.response.TaskStatsResponse;
import com.taskmanager.entity.TaskPriority;
import com.taskmanager.entity.TaskStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface TaskService {
    Page<TaskResponse> getAllTasks(Long userId, TaskStatus status, TaskPriority priority,
                                   String search, Pageable pageable);
    TaskResponse getTaskById(Long taskId, Long userId);
    TaskResponse createTask(TaskRequest request, Long userId);
    TaskResponse updateTask(Long taskId, TaskRequest request, Long userId);
    void deleteTask(Long taskId, Long userId);
    TaskStatsResponse getTaskStats(Long userId);
}
