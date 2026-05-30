import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { tasksApi } from '../services/api';
import ConfirmModal from '../components/common/ConfirmModal';
import { STATUS_CONFIG, PRIORITY_CONFIG, formatDateTime, formatRelative, getErrorMessage } from '../utils/helpers';
import toast from 'react-hot-toast';

export default function TaskDetailPage() {
  const { id }   = useParams();
  const navigate = useNavigate();

  const [task, setTask]           = useState(null);
  const [loading, setLoading]     = useState(true);
  const [deleting, setDeleting]   = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    tasksApi.getById(id)
      .then(({ data }) => setTask(data))
      .catch(err => {
        toast.error(getErrorMessage(err));
        navigate('/tasks');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await tasksApi.delete(id);
      toast.success('Task deleted');
      navigate('/tasks');
    } catch (err) {
      toast.error(getErrorMessage(err));
      setDeleting(false);
      setShowDelete(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      const { data } = await tasksApi.update(id, { ...task, status: newStatus });
      setTask(data);
      toast.success(`Status updated to ${newStatus.replace('_', ' ')}`);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: '60vh' }}>
        <div className="spinner spinner-lg" />
        <span>Loading task...</span>
      </div>
    );
  }

  if (!task) return null;

  const statusCfg   = STATUS_CONFIG[task.status]    || {};
  const priorityCfg = PRIORITY_CONFIG[task.priority] || {};

  return (
    <div className="page-container page-enter">
      {/* Back button */}
      <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 20 }}>
        ← Back to Tasks
      </button>

      <div style={{ maxWidth: 680 }}>
        {/* Header card */}
        <div className="card" style={{ padding: 28, marginBottom: 16, borderLeft: `4px solid ${
          task.overdue ? 'var(--danger)' :
          task.status === 'COMPLETED' ? 'var(--success)' :
          task.priority === 'HIGH' ? 'var(--danger)' :
          task.priority === 'MEDIUM' ? 'var(--warning)' : 'var(--border)'
        }` }}>
          {/* Title + actions */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 16 }}>
            <h1 style={{
              fontSize: 22, fontWeight: 700,
              textDecoration: task.status === 'COMPLETED' ? 'line-through' : 'none',
              opacity: task.status === 'COMPLETED' ? 0.7 : 1,
              flex: 1,
            }}>
              {task.title}
            </h1>
            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => navigate(`/tasks/${id}/edit`)}
              >
                ✏️ Edit
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => setShowDelete(true)}
              >
                🗑️ Delete
              </button>
            </div>
          </div>

          {/* Badges */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
            <span className={`badge badge-${task.status.toLowerCase()}`}>
              {statusCfg.icon} {statusCfg.label}
            </span>
            <span className={`badge badge-${task.priority.toLowerCase()}`}>
              {priorityCfg.icon} {priorityCfg.label} Priority
            </span>
            {task.overdue && <span className="badge badge-overdue">⚠️ Overdue</span>}
          </div>

          {/* Description */}
          {task.description ? (
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: 15,
              lineHeight: 1.7,
              marginBottom: 20,
              whiteSpace: 'pre-wrap',
            }}>
              {task.description}
            </p>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: 14, fontStyle: 'italic', marginBottom: 20 }}>
              No description provided.
            </p>
          )}

          {/* Meta info grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 16,
            padding: '16px 0',
            borderTop: '1px solid var(--border)',
          }}>
            {[
              { label: 'Due Date',    value: task.dueDate ? formatDateTime(task.dueDate) : '—',       icon: '📅' },
              { label: 'Created',     value: formatRelative(task.createdAt),                           icon: '🕐' },
              { label: 'Last Updated', value: formatRelative(task.updatedAt),                          icon: '🔄' },
              { label: 'Owner',       value: task.username,                                            icon: '👤' },
            ].map(({ label, value, icon }) => (
              <div key={label}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
                  {icon} {label}
                </div>
                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick status change */}
        {task.status !== 'COMPLETED' && (
          <div className="card" style={{ padding: '16px 20px' }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Update Status
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {task.status !== 'IN_PROGRESS' && (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleStatusChange('IN_PROGRESS')}
                >
                  🔄 Start Working
                </button>
              )}
              <button
                className="btn btn-sm"
                style={{ background: 'var(--success-bg)', color: 'var(--success)', border: '1px solid var(--success)' }}
                onClick={() => handleStatusChange('COMPLETED')}
              >
                ✅ Mark Complete
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This cannot be undone.`}
      />
    </div>
  );
}
