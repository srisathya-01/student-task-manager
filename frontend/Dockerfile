# ============================================
# Frontend Dockerfile — Multi-stage build
# ============================================
# Stage 1: BUILD — Node.js compiles React to static files
# Stage 2: SERVE — Nginx serves those static files (tiny image)
# ============================================

# Stage 1: Build React application
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files first for Docker layer caching
COPY package*.json ./
RUN npm ci --silent

# Copy source and build
COPY . .

# Inject the backend API URL at build time
ARG REACT_APP_API_URL=http://localhost:8080
ENV REACT_APP_API_URL=$REACT_APP_API_URL

RUN npm run build

# ============================================
# Stage 2: Serve with Nginx
# nginx:alpine is only ~25MB
# ============================================
FROM nginx:alpine

# Copy built React files
COPY --from=builder /app/build /usr/share/nginx/html

# Copy custom Nginx config that handles React Router (SPA routing)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

# Nginx runs in foreground
CMD ["nginx", "-g", "daemon off;"]
