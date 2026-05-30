import React from 'react';

const STAT_CARDS = [
  { key: 'totalTasks',      label: 'Total Tasks',   icon: '📋', color: 'var(--primary)',  bg: 'var(--primary-bg)' },
  { key: 'pendingTasks',    label: 'Pending',        icon: '⏳', color: 'var(--warning)',  bg: 'var(--warning-bg)' },
  { key: 'inProgressTasks', label: 'In Progress',   icon: '🔄', color: 'var(--info)',     bg: 'var(--info-bg)' },
  { key: 'completedTasks',  label: 'Completed',     icon: '✅', color: 'var(--success)',  bg: 'var(--success-bg)' },
  { key: 'overdueTasks',    label: 'Overdue',        icon: '⚠️', color: 'var(--danger)',   bg: 'var(--danger-bg)' },
];

export default function StatsCards({ stats, loading }) {
  if (loading) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card" style={{ height: 100, animation: 'pulse 1.5s ease infinite' }} />
        ))}
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
      {STAT_CARDS.map(({ key, label, icon, color, bg }) => (
        <div key={key} className="card" style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 36, height: 36,
              background: bg,
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
            }}>
              {icon}
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {label}
            </span>
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color }}>
            {stats?.[key] ?? 0}
          </div>
        </div>
      ))}

      {/* Completion rate card */}
      {stats && (
        <div className="card" style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 36, height: 36,
              background: 'var(--success-bg)',
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18,
            }}>
              📈
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Completion Rate
            </span>
          </div>
          {/* Progress bar */}
          <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--success)', marginBottom: 8 }}>
            {stats.completionRate}%
          </div>
          <div style={{ height: 6, background: 'var(--bg-tertiary)', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${stats.completionRate}%`,
              background: 'var(--success)',
              borderRadius: 99,
              transition: 'width 0.8s ease',
            }} />
          </div>
        </div>
      )}
    </div>
  );
}
