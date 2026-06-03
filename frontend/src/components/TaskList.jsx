import TaskListItem from './TaskListItem.jsx';

const TaskList = ({ tasks, onToggle, onDelete, onEdit }) => {
  if (!tasks.length) {
    return <p className="empty-state">No tasks yet. Add your first one!</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskListItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
};

export default TaskList;
