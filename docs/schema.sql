-- ============================================
-- Student Task Manager — MySQL Schema
-- ============================================
-- NOTE: This is for reference only.
-- Spring Boot with hibernate.ddl-auto=update
-- creates and manages these tables automatically.
-- ============================================

CREATE DATABASE IF NOT EXISTS taskmanager_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE taskmanager_db;

-- ============================================
-- Users table
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    username    VARCHAR(50)  NOT NULL UNIQUE,
    email       VARCHAR(100) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,           -- BCrypt hash
    full_name   VARCHAR(100),
    role        VARCHAR(20)  NOT NULL DEFAULT 'STUDENT',
    active      BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at  DATETIME(6)  NOT NULL,
    updated_at  DATETIME(6),

    INDEX idx_user_email    (email),
    INDEX idx_user_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- Tasks table
-- ============================================
CREATE TABLE IF NOT EXISTS tasks (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(200) NOT NULL,
    description TEXT,
    status      VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
    priority    VARCHAR(10)  NOT NULL DEFAULT 'MEDIUM',
    due_date    DATETIME(6),
    user_id     BIGINT       NOT NULL,
    created_at  DATETIME(6)  NOT NULL,
    updated_at  DATETIME(6),

    CONSTRAINT fk_task_user FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,        -- Delete tasks when user is deleted

    INDEX idx_task_user     (user_id),
    INDEX idx_task_status   (status),
    INDEX idx_task_priority (priority),
    INDEX idx_task_due_date (due_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================
-- Sample data (optional — for testing)
-- ============================================
-- The password below is BCrypt hash of "password123"
-- INSERT INTO users (username, email, password, full_name, role, active, created_at)
-- VALUES ('demo_student', 'demo@example.com',
--         '$2a$12$exampleHashHere', 'Demo Student', 'STUDENT', TRUE, NOW());
