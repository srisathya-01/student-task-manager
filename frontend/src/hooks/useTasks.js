import { useState, useEffect, useCallback } from 'react';
import { tasksApi } from '../services/api';
import toast from 'react-hot-toast';

/**
 * useTasks — custom hook that encapsulates all task data fetching and mutations.
 *
 * Separating data logic into hooks keeps components clean and focused on UI.
 * The component just calls hook functions; the hook handles API calls, loading,
 * error states, and cache invalidation.
 */
export function useTasks(filters = {}) {
  const [tasks, setTasks]       = useState([]);
  const [pagination, setPagination] = useState({ page: 0, totalPages: 0, totalElements: 0 });
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page: filters.page || 0,
        size: filters.size || 10,
        sortBy: filters.sortBy || 'createdAt',
        sortDir: filters.sortDir || 'desc',
        ...(filters.status   && { status: filters.status }),
        ...(filters.priority && { priority: filters.priority }),
        ...(filters.search   && { search: filters.search }),
      };
      const { data } = await tasksApi.getAll(params);
      setTasks(data.content || []);
      setPagination({
        page: data.number,
        totalPages: data.totalPages,
        totalElements: data.totalElements,
        size: data.size,
      });
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to load tasks';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [
    filters.page, filters.size, filters.sortBy, filters.sortDir,
    filters.status, filters.priority, filters.search,
  ]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = useCallback(async (taskData) => {
    const toastId = toast.loading('Creating task...');
    try {
      const { data } = await tasksApi.create(taskData);
      toast.success('Task created!', { id: toastId });
      fetchTasks();
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create task';
      toast.error(message, { id: toastId });
      throw err;
    }
  }, [fetchTasks]);

  const updateTask = useCallback(async (id, taskData) => {
    const toastId = toast.loading('Updating task...');
    try {
      const { data } = await tasksApi.update(id, taskData);
      toast.success('Task updated!', { id: toastId });
      fetchTasks();
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update task';
      toast.error(message, { id: toastId });
      throw err;
    }
  }, [fetchTasks]);

  const deleteTask = useCallback(async (id) => {
    const toastId = toast.loading('Deleting task...');
    try {
      await tasksApi.delete(id);
      toast.success('Task deleted!', { id: toastId });
      fetchTasks();
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete task';
      toast.error(message, { id: toastId });
      throw err;
    }
  }, [fetchTasks]);

  return { tasks, pagination, loading, error, fetchTasks, createTask, updateTask, deleteTask };
}

export function useTaskStats() {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await tasksApi.getStats();
      setStats(data);
    } catch {
      // Stats are non-critical; don't show error toast
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  return { stats, loading, refetch: fetchStats };
}
