# ============================================
# Backend Dockerfile — Multi-stage build
# ============================================
# Stage 1: BUILD — uses full Maven + JDK image to compile
# Stage 2: RUN   — uses slim JRE image (much smaller final image)
# ============================================

# Stage 1: Build the JAR with Maven
FROM maven:3.9.5-eclipse-temurin-17 AS builder

WORKDIR /app

# Copy pom.xml first — Docker caches this layer.
# Dependencies are only re-downloaded when pom.xml changes.
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copy source code and build
COPY src ./src
RUN mvn clean package -DskipTests -B

# ============================================
# Stage 2: Create the runtime image
# eclipse-temurin:17-jre is much smaller than the full JDK
# ============================================
FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

# Create non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Copy only the built JAR from the builder stage
COPY --from=builder /app/target/*.jar app.jar

# Set file ownership
RUN chown appuser:appgroup app.jar

USER appuser

# Expose backend port
EXPOSE 8080

# Health check — Docker will restart container if unhealthy
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:8080/actuator/health || exit 1

# Start the Spring Boot application
ENTRYPOINT ["java", "-jar", "app.jar"]
