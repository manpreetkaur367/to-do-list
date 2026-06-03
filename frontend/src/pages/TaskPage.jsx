import { useEffect, useState } from 'react';
import axios from 'axios';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const TaskPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadTasks = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.get(`${API_BASE_URL}/api/tasks`);
      setTasks(response.data);
    } catch (err) {
      setError('Unable to load tasks right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = async (title) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/tasks`, { title });
      setTasks((prev) => [response.data, ...prev]);
    } catch (err) {
      setError('Unable to create the task.');
    }
  };

  const handleToggleTask = async (task) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/api/tasks/${task._id}`, {
        completed: !task.completed
      });
      setTasks((prev) =>
        prev.map((item) => (item._id === task._id ? response.data : item))
      );
    } catch (err) {
      setError('Unable to update the task.');
    }
  };

  const handleEditTask = async (taskId, newTitle) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/api/tasks/${taskId}`, {
        title: newTitle
      });
      setTasks((prev) =>
        prev.map((item) => (item._id === taskId ? response.data : item))
      );
    } catch (err) {
      setError('Unable to edit the task.');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/tasks/${taskId}`);
      setTasks((prev) => prev.filter((task) => task._id !== taskId));
    } catch (err) {
      setError('Unable to delete the task.');
    }
  };

  return (
    <section className="task-container">
      <header className="task-header">
        <h1>Task Tracker</h1>
        <p>Plan your day and keep your tasks on track.</p>
      </header>

      <TaskForm onCreate={handleCreateTask} />

      {error ? <p className="error-message">{error}</p> : null}
      {loading ? <p className="loading">Loading tasks...</p> : null}

      <TaskList
        tasks={tasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
        onEdit={handleEditTask}
      />
    </section>
  );
};

export default TaskPage;
