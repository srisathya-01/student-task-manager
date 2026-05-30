import React, { useState, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import TaskCard from '../components/tasks/TaskCard';
import TaskFilters from '../components/tasks/TaskFilters';

export default function TasksPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    status:   searchParams.get('status')   || '',
    priority: searchParams.get('priority') || '',
    search:   '',
    page:     0,
    size:     10,
    sortBy:   'createdAt',
    sortDir:  'desc',
  });

  const { tasks, pagination, loading, error, createTask, updateTask, deleteTask } = useTasks(filters);

  const handleFilterChange = useCallback((changes) => {
    setFilters(prev => ({ ...prev, ...changes, page: changes.page ?? 0 }));
  }, []);

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-container page-enter">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700 }}>My Tasks</h1>
          {!loading && (
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>
              {pagination.totalElements} task{pagination.totalElements !== 1 ? 's' : ''} total
            </p>
          )}
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/tasks/new')}>
          ➕ New Task
        </button>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '16px 20px', marginBottom: 20 }}>
        <TaskFilters filters={filters} onChange={handleFilterChange} />
      </div>

      {/* Task list */}
      {loading ? (
        <div className="loading-container">
          <div className="spinner spinner-lg" />
          <span>Loading tasks...</span>
        </div>
      ) : error ? (
        <div className="card" style={{ padding: 32, textAlign: 'center' }}>
          <p style={{ color: 'var(--danger)', marginBottom: 12 }}>⚠️ {error}</p>
          <button className="btn btn-secondary" onClick={() => handleFilterChange({})}>
            Try again
          </button>
        </div>
      ) : tasks.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>{filters.search || filters.status || filters.priority ? 'No matching tasks' : 'No tasks yet'}</h3>
            <p>
              {filters.search || filters.status || filters.priority
                ? 'Try adjusting your filters to find what you\'re looking for.'
                : 'Create your first task to start tracking your work.'}
            </p>
            {!filters.search && !filters.status && !filters.priority && (
              <button className="btn btn-primary" onClick={() => navigate('/tasks/new')}>
                ➕ Create Task
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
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

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              marginTop: 24,
              flexWrap: 'wrap',
            }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handlePageChange(0)}
                disabled={pagination.page === 0}
              >
                «
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 0}
              >
                ‹ Previous
              </button>

              {[...Array(Math.min(pagination.totalPages, 7))].map((_, i) => {
                const pageNum = i;
                return (
                  <button
                    key={pageNum}
                    className="btn btn-sm"
                    onClick={() => handlePageChange(pageNum)}
                    style={{
                      background: pagination.page === pageNum ? 'var(--primary)' : 'var(--bg-tertiary)',
                      color: pagination.page === pageNum ? 'white' : 'var(--text-primary)',
                      border: '1px solid var(--border)',
                      minWidth: 36,
                    }}
                  >
                    {pageNum + 1}
                  </button>
                );
              })}

              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page >= pagination.totalPages - 1}
              >
                Next ›
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handlePageChange(pagination.totalPages - 1)}
                disabled={pagination.page >= pagination.totalPages - 1}
              >
                »
              </button>

              <span style={{ fontSize: 13, color: 'var(--text-muted)', marginLeft: 8 }}>
                Page {pagination.page + 1} of {pagination.totalPages}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
