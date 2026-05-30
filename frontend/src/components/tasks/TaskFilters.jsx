import React, { useState, useCallback } from 'react';

/**
 * TaskFilters — search and filter bar for the task list.
 *
 * Debounces the search input (300ms) to avoid an API call on every keystroke.
 */
export default function TaskFilters({ filters, onChange }) {
  const [searchInput, setSearchInput] = useState(filters.search || '');

  // Debounced search: wait 400ms after user stops typing before calling onChange
  const debounceRef = React.useRef(null);
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchInput(value);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onChange({ search: value, page: 0 });
    }, 400);
  };

  const handleFilterChange = (key, value) => {
    onChange({ [key]: value, page: 0 });
  };

  const handleClear = () => {
    setSearchInput('');
    onChange({ search: '', status: '', priority: '', page: 0 });
  };

  const hasActiveFilters = filters.search || filters.status || filters.priority;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>

      {/* Search */}
      <div style={{ position: 'relative', flex: '1 1 200px', minWidth: 180 }}>
        <span style={{
          position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
          fontSize: 14, color: 'var(--text-muted)',
        }}>🔍</span>
        <input
          className="form-input"
          value={searchInput}
          onChange={handleSearch}
          placeholder="Search tasks..."
          style={{ paddingLeft: 34 }}
        />
      </div>

      {/* Status filter */}
      <select
        className="form-input"
        value={filters.status || ''}
        onChange={e => handleFilterChange('status', e.target.value)}
        style={{ flex: '0 1 150px', minWidth: 130 }}
      >
        <option value="">All Statuses</option>
        <option value="PENDING">⏳ Pending</option>
        <option value="IN_PROGRESS">🔄 In Progress</option>
        <option value="COMPLETED">✅ Completed</option>
      </select>

      {/* Priority filter */}
      <select
        className="form-input"
        value={filters.priority || ''}
        onChange={e => handleFilterChange('priority', e.target.value)}
        style={{ flex: '0 1 140px', minWidth: 130 }}
      >
        <option value="">All Priorities</option>
        <option value="LOW">🟢 Low</option>
        <option value="MEDIUM">🟡 Medium</option>
        <option value="HIGH">🔴 High</option>
      </select>

      {/* Sort */}
      <select
        className="form-input"
        value={`${filters.sortBy || 'createdAt'}_${filters.sortDir || 'desc'}`}
        onChange={e => {
          const [sortBy, sortDir] = e.target.value.split('_');
          onChange({ sortBy, sortDir, page: 0 });
        }}
        style={{ flex: '0 1 160px', minWidth: 150 }}
      >
        <option value="createdAt_desc">Newest First</option>
        <option value="createdAt_asc">Oldest First</option>
        <option value="dueDate_asc">Due Date (soonest)</option>
        <option value="dueDate_desc">Due Date (latest)</option>
        <option value="priority_desc">Priority (high first)</option>
        <option value="title_asc">Title A–Z</option>
      </select>

      {/* Clear filters */}
      {hasActiveFilters && (
        <button className="btn btn-ghost btn-sm" onClick={handleClear}>
          ✕ Clear
        </button>
      )}
    </div>
  );
}
