package com.taskmanager.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * ErrorResponse — standard error format for all API errors.
 *
 * Every error from the API has this structure, making it
 * easy for the frontend to handle errors consistently:
 * {
 *   "status": 400,
 *   "error": "Bad Request",
 *   "message": "Email is already in use",
 *   "timestamp": "2024-01-15T10:30:00"
 * }
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ErrorResponse {
    private int status;
    private String error;
    private String message;
    private LocalDateTime timestamp;
    /** For validation errors: field → error message map */
    private Map<String, String> validationErrors;
}
