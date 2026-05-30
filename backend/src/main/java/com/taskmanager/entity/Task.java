package com.taskmanager.entity;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

/**
 * Task entity — maps to the 'tasks' table in MySQL.
 *
 * Relationships:
 *   - Many Tasks belong to One User (ManyToOne)
 *   - The foreign key 'user_id' lives on this (Task) table — it's the owning side
 *
 * Indexed columns:
 *   - user_id: for fast lookup of all tasks by user
 *   - status: for filtering by status
 *   - priority: for filtering by priority
 *   - due_date: for sorting and deadline queries
 */
@Entity
@Table(name = "tasks", indexes = {
    @Index(name = "idx_task_user", columnList = "user_id"),
    @Index(name = "idx_task_status", columnList = "status"),
    @Index(name = "idx_task_priority", columnList = "priority"),
    @Index(name = "idx_task_due_date", columnList = "due_date")
})
@EntityListeners(AuditingEntityListener.class)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    /**
     * Task status: PENDING | IN_PROGRESS | COMPLETED
     * Stored as a readable string (not numeric ordinal) for database clarity.
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private TaskStatus status = TaskStatus.PENDING;

    /**
     * Task priority: LOW | MEDIUM | HIGH
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    @Builder.Default
    private TaskPriority priority = TaskPriority.MEDIUM;

    @Column(name = "due_date")
    private LocalDateTime dueDate;

    /**
     * ManyToOne relationship — the 'user_id' foreign key lives in the tasks table.
     * FetchType.LAZY: User data is only loaded from DB when explicitly accessed.
     * This prevents the N+1 query problem.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
