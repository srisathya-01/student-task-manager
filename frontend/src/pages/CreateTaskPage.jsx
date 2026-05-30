import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tasksApi } from '../services/api';
import TaskForm from '../components/tasks/TaskForm';
import { getErrorMessage } from '../utils/helpers';
import toast from 'react-hot-toast';

export default function CreateTaskPage() {
  const navigate  = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const { data } = await tasksApi.create(formData);
      toast.success('Task created successfully! 🎉');
      navigate(`/tasks/${data.id}`);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container page-enter">
      <div style={{ marginBottom: 24 }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 12 }}>
          ← Back
        </button>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>Create New Task</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>
          Add a new task to your list
        </p>
      </div>

      <div className="card" style={{ maxWidth: 640, padding: 32 }}>
        <TaskForm
          onSubmit={handleSubmit}
          submitLabel="Create Task"
          loading={loading}
        />
      </div>
    </div>
  );
}
