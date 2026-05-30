import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

/**
 * TaskForm — reusable form for creating and editing tasks.
 *
 * Props:
 *   initialData  - pre-populated values (for edit mode)
 *   onSubmit     - async function(formData) called on submit
 *   submitLabel  - button text ("Create Task" or "Update Task")
 *   loading      - shows spinner on submit button
 */
export default function TaskForm({ initialData = {}, onSubmit, submitLabel = 'Create Task', loading = false }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title:       initialData.title       || '',
    description: initialData.description || '',
    status:      initialData.status      || 'PENDING',
    priority:    initialData.priority    || 'MEDIUM',
    dueDate:     initialData.dueDate
      ? format(new Date(initialData.dueDate), "yyyy-MM-dd'T'HH:mm")
      : '',
  });

  const [errors, setErrors] = useState({});

  // Update form if initialData changes (e.g., data loaded after mount)
  useEffect(() => {
    if (initialData.title) {
      setForm({
        title:       initialData.title       || '',
        description: initialData.description || '',
        status:      initialData.status      || 'PENDING',
        priority:    initialData.priority    || 'MEDIUM',
        dueDate:     initialData.dueDate
          ? format(new Date(initialData.dueDate), "yyyy-MM-dd'T'HH:mm")
          : '',
      });
    }
  }, [initialData.title, initialData.description, initialData.status,
      initialData.priority, initialData.dueDate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim())          newErrors.title = 'Title is required';
    if (form.title.length > 200)     newErrors.title = 'Title must be under 200 characters';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      title:       form.title.trim(),
      description: form.description.trim() || null,
      status:      form.status,
      priority:    form.priority,
      dueDate:     form.dueDate ? new Date(form.dueDate).toISOString() : null,
    };

    await onSubmit(payload);
  };

  const inputStyle = (field) => ({
    ...field && errors[field] ? { borderColor: 'var(--danger)' } : {},
  });

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* Title */}
      <div className="form-group">
        <label className="form-label">Title *</label>
        <input
          className="form-input"
          style={inputStyle('title')}
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="What needs to be done?"
          maxLength={200}
          autoFocus
        />
        {errors.title && <span className="form-error">⚠ {errors.title}</span>}
        <span style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'right' }}>
          {form.title.length}/200
        </span>
      </div>

      {/* Description */}
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea
          className="form-input"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Add more details about this task..."
          rows={4}
        />
      </div>

      {/* Status + Priority (side by side) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-input" name="status" value={form.status} onChange={handleChange}>
            <option value="PENDING">⏳ Pending</option>
            <option value="IN_PROGRESS">🔄 In Progress</option>
            <option value="COMPLETED">✅ Completed</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Priority</label>
          <select className="form-input" name="priority" value={form.priority} onChange={handleChange}>
            <option value="LOW">🟢 Low</option>
            <option value="MEDIUM">🟡 Medium</option>
            <option value="HIGH">🔴 High</option>
          </select>
        </div>
      </div>

      {/* Due Date */}
      <div className="form-group">
        <label className="form-label">Due Date</label>
        <input
          className="form-input"
          type="datetime-local"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          min={format(new Date(), "yyyy-MM-dd'T'HH:mm")}
        />
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          Optional — tasks without a due date won't show as overdue.
        </span>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid var(--border)' }}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
          disabled={loading}
        >
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? <><span className="spinner" /> Saving...</> : submitLabel}
        </button>
      </div>
    </form>
  );
}
