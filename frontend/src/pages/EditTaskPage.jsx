import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { tasksApi } from '../services/api';
import TaskForm from '../components/tasks/TaskForm';
import { getErrorMessage } from '../utils/helpers';
import toast from 'react-hot-toast';

export default function EditTaskPage() {
  const { id }  = useParams();
  const navigate = useNavigate();

  const [task, setTask]       = useState(null);
  const [fetching, setFetching] = useState(true);
  const [saving, setSaving]   = useState(false);

  useEffect(() => {
    tasksApi.getById(id)
      .then(({ data }) => setTask(data))
      .catch(err => {
        toast.error(getErrorMessage(err));
        navigate('/tasks');
      })
      .finally(() => setFetching(false));
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    setSaving(true);
    try {
      await tasksApi.update(id, formData);
      toast.success('Task updated successfully!');
      navigate(`/tasks/${id}`);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (fetching) {
    return (
      <div className="loading-container" style={{ minHeight: '60vh' }}>
        <div className="spinner spinner-lg" />
        <span>Loading task...</span>
      </div>
    );
  }

  return (
    <div className="page-container page-enter">
      <div style={{ marginBottom: 24 }}>
        <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 12 }}>
          ← Back
        </button>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>Edit Task</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 4 }}>
          Update "{task?.title}"
        </p>
      </div>

      <div className="card" style={{ maxWidth: 640, padding: 32 }}>
        <TaskForm
          initialData={task}
          onSubmit={handleSubmit}
          submitLabel="Update Task"
          loading={saving}
        />
      </div>
    </div>
  );
}
