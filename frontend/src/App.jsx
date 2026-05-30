import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import ProtectedRoute from './components/common/ProtectedRoute';
import Layout from './components/layout/Layout';

import LoginPage      from './pages/LoginPage';
import RegisterPage   from './pages/RegisterPage';
import DashboardPage  from './pages/DashboardPage';
import TasksPage      from './pages/TasksPage';
import TaskDetailPage from './pages/TaskDetailPage';
import CreateTaskPage from './pages/CreateTaskPage';
import EditTaskPage   from './pages/EditTaskPage';
import ProfilePage    from './pages/ProfilePage';

import './styles/global.css';

/**
 * App.jsx — root component.
 *
 * Route structure:
 *   /login          → LoginPage (public)
 *   /register       → RegisterPage (public)
 *   /               → Redirect to /dashboard
 *   /dashboard      → DashboardPage (protected)
 *   /tasks          → TasksPage (protected)
 *   /tasks/new      → CreateTaskPage (protected)
 *   /tasks/:id      → TaskDetailPage (protected)
 *   /tasks/:id/edit → EditTaskPage (protected)
 *   /profile        → ProfilePage (protected)
 *
 * Protected routes are wrapped in <ProtectedRoute> which redirects
 * to /login if the user is not authenticated.
 *
 * The <Layout> component renders the sidebar + main content wrapper
 * for all authenticated pages via React Router's <Outlet>.
 */
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/login"    element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Redirect root to dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Protected routes — all share the Layout (sidebar) */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard"         element={<DashboardPage />} />
              <Route path="tasks"             element={<TasksPage />} />
              <Route path="tasks/new"         element={<CreateTaskPage />} />
              <Route path="tasks/:id"         element={<TaskDetailPage />} />
              <Route path="tasks/:id/edit"    element={<EditTaskPage />} />
              <Route path="profile"           element={<ProfilePage />} />
            </Route>

            {/* 404 fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>

        {/* Toast notification container */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow-lg)',
              fontSize: '14px',
              fontFamily: 'var(--font-sans)',
            },
            success: { iconTheme: { primary: 'var(--success)', secondary: 'white' } },
            error:   { iconTheme: { primary: 'var(--danger)',  secondary: 'white' } },
          }}
        />
      </AuthProvider>
    </ThemeProvider>
  );
}
