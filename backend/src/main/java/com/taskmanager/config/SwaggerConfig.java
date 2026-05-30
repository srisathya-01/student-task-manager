package com.taskmanager.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeIn;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import io.swagger.v3.oas.annotations.servers.Server;
import org.springframework.context.annotation.Configuration;

/**
 * SwaggerConfig — configures the OpenAPI/Swagger documentation.
 *
 * Access at: http://localhost:8080/swagger-ui.html
 *
 * The @SecurityScheme annotation adds a JWT input field to Swagger UI,
 * allowing you to test protected endpoints directly in the browser.
 */
@Configuration
@OpenAPIDefinition(
    info = @Info(
        title = "Student Task Manager API",
        version = "1.0.0",
        description = "REST API for the Student Task Manager application. " +
                      "Authenticate via /api/auth/login, copy the token, " +
                      "and use the Authorize button above to test protected endpoints.",
        contact = @Contact(name = "Student Task Manager", email = "support@taskmanager.com")
    ),
    servers = {
        @Server(url = "http://localhost:8080", description = "Local Development"),
        @Server(url = "https://api.taskmanager.com", description = "Production")
    }
)
@SecurityScheme(
    name = "bearerAuth",
    description = "JWT token. Format: Bearer <token>",
    scheme = "bearer",
    type = SecuritySchemeType.HTTP,
    bearerFormat = "JWT",
    in = SecuritySchemeIn.HEADER
)
public class SwaggerConfig {
    // Configuration is done via annotations above
}
