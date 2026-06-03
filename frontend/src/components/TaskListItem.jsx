import { useState } from 'react';

const TaskListItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const handleSave = () => {
    const trimmedValue = editValue.trim();
    if (!trimmedValue) {
      setEditValue(task.title);
      setIsEditing(false);
      return;
    }

    onEdit(task._id, trimmedValue);
    setIsEditing(false);
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <button
        type="button"
        className="task-toggle"
        onClick={() => onToggle(task)}
        aria-label="Toggle task"
      >
        <span className="checkbox">{task.completed ? '✓' : ''}</span>
      </button>

      <div className="task-content">
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(event) => setEditValue(event.target.value)}
            onBlur={handleSave}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                handleSave();
              }
            }}
            autoFocus
          />
        ) : (
          <span className="task-title">{task.title}</span>
        )}
        <span className="task-status">
          {task.completed ? 'Completed' : 'Pending'}
        </span>
      </div>

      <div className="task-actions">
        <button type="button" onClick={() => setIsEditing((prev) => !prev)}>
          {isEditing ? 'Cancel' : 'Edit'}
        </button>
        <button type="button" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskListItem;
