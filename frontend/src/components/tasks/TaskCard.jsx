import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { STATUS_CONFIG, PRIORITY_CONFIG, formatDate, formatRelative } from '../../utils/helpers';
import ConfirmModal from '../common/ConfirmModal';

/**
 * TaskCard — displays a single task in the task list.
 *
 * Props:
 *   task      - task object from the API
 *   onDelete  - function(id) to delete the task
 *   onUpdate  - function(id, data) to quick-update status
 */
export default function TaskCard({ task, onDelete, onUpdate }) {
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const statusCfg   = STATUS_CONFIG[task.status]   || {};
  const priorityCfg = PRIORITY_CONFIG[task.priority] || {};

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onDelete(task.id);
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  const handleQuickComplete = async (e) => {
    e.stopPropagation();
    if (task.status === 'COMPLETED') return;
    await onUpdate(task.id, { ...task, status: 'COMPLETED' });
  };

  return (
    <>
      <div
        className="card task-card"
        onClick={() => navigate(`/tasks/${task.id}`)}
        style={{
          padding: '16px 20px',
          cursor: 'pointer',
          borderLeft: `3px solid ${
            task.overdue ? 'var(--danger)' :
            task.status === 'COMPLETED' ? 'var(--success)' :
            task.priority === 'HIGH' ? 'var(--danger)' :
            task.priority === 'MEDIUM' ? 'var(--warning)' : 'var(--border)'
          }`,
          opacity: task.status === 'COMPLETED' ? 0.75 : 1,
        }}
      >
        {/* Top row: title + actions */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 style={{
              fontSize: 15,
              fontWeight: 600,
              color: 'var(--text-primary)',
              textDecoration: task.status === 'COMPLETED' ? 'line-through' : 'none',
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {task.title}
            </h3>
            {task.description && (
              <p style={{
                fontSize: 13,
                color: 'var(--text-muted)',
                marginTop: 3,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {task.description}
              </p>
            )}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 6, flexShrink: 0 }} onClick={e => e.stopPropagation()}>
            {task.status !== 'COMPLETED' && (
              <button
                className="btn btn-ghost btn-icon btn-sm"
                title="Mark as complete"
                onClick={handleQuickComplete}
                style={{ fontSize: 14 }}
              >
                ✓
              </button>
            )}
            <button
              className="btn btn-ghost btn-icon btn-sm"
              title="Edit task"
              onClick={(e) => { e.stopPropagation(); navigate(`/tasks/${task.id}/edit`); }}
              style={{ fontSize: 14 }}
            >
              ✏️
            </button>
            <button
              className="btn btn-ghost btn-icon btn-sm"
              title="Delete task"
              onClick={(e) => { e.stopPropagation(); setShowDeleteModal(true); }}
              style={{ fontSize: 14, color: 'var(--danger)' }}
            >
              🗑️
            </button>
          </div>
        </div>

        {/* Bottom row: badges + due date */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span className={`badge badge-${task.status.toLowerCase()}`}>
              {statusCfg.icon} {statusCfg.label}
            </span>
            <span className={`badge badge-${task.priority.toLowerCase()}`}>
              {priorityCfg.label}
            </span>
            {task.overdue && (
              <span className="badge badge-overdue">⚠️ Overdue</span>
            )}
          </div>

          {task.dueDate && (
            <div style={{
              fontSize: 12,
              color: task.overdue ? 'var(--danger)' : 'var(--text-muted)',
              display: 'flex', alignItems: 'center', gap: 4,
              fontWeight: task.overdue ? 600 : 400,
            }}>
              📅 {formatDate(task.dueDate)}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        loading={deleting}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
      />
    </>
  );
}
