package com.taskmanager.repository;

import com.taskmanager.entity.Task;
import com.taskmanager.entity.TaskPriority;
import com.taskmanager.entity.TaskStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;

/**
 * TaskRepository — provides all database operations for Task entities.
 *
 * Uses Spring Data JPA:
 *   - Method name queries (findByUserIdAndStatus)
 *   - @Query with JPQL for complex queries
 *   - Pageable for pagination and sorting
 *
 * JPQL uses class names (Task) and field names (task.user.id),
 * NOT table/column names. Hibernate translates to SQL.
 */
@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    /**
     * Get all tasks for a user with optional filters + pagination.
     * JPQL LIKE with LOWER() for case-insensitive search.
     *
     * The :status and :priority params can be null — the WHERE clause
     * uses (:status IS NULL OR task.status = :status) to make filters optional.
     */
    @Query("""
        SELECT t FROM Task t
        WHERE t.user.id = :userId
          AND (:status IS NULL OR t.status = :status)
          AND (:priority IS NULL OR t.priority = :priority)
          AND (:search IS NULL OR LOWER(t.title) LIKE LOWER(CONCAT('%', :search, '%')))
        """)
    Page<Task> findByUserIdWithFilters(
            @Param("userId") Long userId,
            @Param("status") TaskStatus status,
            @Param("priority") TaskPriority priority,
            @Param("search") String search,
            Pageable pageable
    );

    /** Find a specific task ensuring it belongs to the authenticated user */
    Optional<Task> findByIdAndUserId(Long id, Long userId);

    /** Count tasks by user and status — used for dashboard statistics */
    long countByUserIdAndStatus(Long userId, TaskStatus status);

    /** Total task count for a user */
    long countByUserId(Long userId);

    /**
     * Count overdue tasks: status is not COMPLETED and due date is in the past.
     */
    @Query("""
        SELECT COUNT(t) FROM Task t
        WHERE t.user.id = :userId
          AND t.status != 'COMPLETED'
          AND t.dueDate < :now
        """)
    long countOverdueTasks(@Param("userId") Long userId, @Param("now") LocalDateTime now);

    /** Delete all tasks belonging to a user (used when deleting an account) */
    void deleteAllByUserId(Long userId);
}
