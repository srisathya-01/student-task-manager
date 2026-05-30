import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTaskStats } from '../hooks/useTasks';
import { formatRelative } from '../utils/helpers';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { stats, loading } = useTaskStats();

  const initials = user?.fullName
    ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : user?.username?.[0]?.toUpperCase() || '?';

  return (
    <div className="page-container page-enter">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>My Profile</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>
          Your account information and statistics
        </p>
      </div>

      <div style={{ maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Avatar card */}
        <div className="card" style={{ padding: 28, display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{
            width: 72, height: 72,
            borderRadius: '50%',
            background: 'var(--primary)',
            color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: 26,
            flexShrink: 0,
          }}>
            {initials}
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>
              {user?.fullName || user?.username}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>@{user?.username}</p>
            <span style={{
              display: 'inline-block',
              marginTop: 8,
              padding: '3px 10px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--primary-bg)',
              color: 'var(--primary)',
              fontSize: 12,
              fontWeight: 600,
            }}>
              {user?.role}
            </span>
          </div>
        </div>

        {/* Account details */}
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Account Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Full Name',  value: user?.fullName || '—',   icon: '👤' },
              { label: 'Username',   value: `@${user?.username}`,    icon: '🏷️' },
              { label: 'Email',      value: user?.email,             icon: '📧' },
              { label: 'Role',       value: user?.role,              icon: '🛡️' },
            ].map(({ label, value, icon }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 18, width: 28, flexShrink: 0 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {label}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)' }}>
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task stats */}
        {!loading && stats && (
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Task Statistics</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {[
                { label: 'Total',      value: stats.totalTasks,      color: 'var(--primary)' },
                { label: 'Completed',  value: stats.completedTasks,  color: 'var(--success)' },
                { label: 'Pending',    value: stats.pendingTasks,    color: 'var(--warning)' },
                { label: 'In Progress', value: stats.inProgressTasks, color: 'var(--info)' },
                { label: 'Overdue',    value: stats.overdueTasks,    color: 'var(--danger)' },
                { label: 'Rate',       value: `${stats.completionRate}%`, color: 'var(--success)' },
              ].map(({ label, value, color }) => (
                <div key={label} style={{
                  padding: '12px',
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius)',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color }}>{value}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
