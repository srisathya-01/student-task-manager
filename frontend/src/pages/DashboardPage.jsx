import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTaskStats, useTasks } from '../hooks/useTasks';
import StatsCards from '../components/dashboard/StatsCards';
import TaskCard from '../components/tasks/TaskCard';
import { formatRelative } from '../utils/helpers';

export default function DashboardPage() {
  const { user }          = useAuth();
  const { stats, loading: statsLoading } = useTaskStats();
  const { tasks, loading, updateTask, deleteTask } = useTasks({
    size: 5,
    sortBy: 'createdAt',
    sortDir: 'desc',
  });
  const navigate = useNavigate();

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="page-container page-enter">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>
          {greeting()}, {user?.fullName?.split(' ')[0] || user?.username} 👋
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>
          Here's your task overview for today.
        </p>
      </div>

      {/* Stats */}
      <section style={{ marginBottom: 32 }}>
        <StatsCards stats={stats} loading={statsLoading} />
      </section>

      {/* Quick actions */}
      <section style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate('/tasks/new')}>
            ➕ New Task
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/tasks?status=PENDING')}>
            ⏳ View Pending
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/tasks?priority=HIGH')}>
            🔴 High Priority
          </button>
        </div>
      </section>

      {/* Recent tasks */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700 }}>Recent Tasks</h2>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/tasks')}>
            View all →
          </button>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="spinner spinner-lg" />
            <span>Loading tasks...</span>
          </div>
        ) : tasks.length === 0 ? (
          <div className="card">
            <div className="empty-state">
              <div className="empty-state-icon">📝</div>
              <h3>No tasks yet</h3>
              <p>Create your first task to get started with TaskMaster.</p>
              <button className="btn btn-primary" onClick={() => navigate('/tasks/new')}>
                ➕ Create First Task
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {tasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={deleteTask}
                onUpdate={updateTask}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
