import { useState } from 'react';

const TaskForm = ({ onCreate }) => {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    setError('');
    onCreate(title.trim());
    setTitle('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-input-group">
        <input
          type="text"
          placeholder="Add a new task"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <button type="submit">Add Task</button>
      </div>
      {error ? <p className="field-error">{error}</p> : null}
    </form>
  );
};

export default TaskForm;
