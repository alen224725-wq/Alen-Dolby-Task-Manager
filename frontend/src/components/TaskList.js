// frontend/src/components/TaskList.js
import React from 'react';

function TaskList({ tasks, onEdit, onDelete, onToggleStatus }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (tasks.length === 0) {
    return (
      <div className="no-tasks">
        <p>No tasks found. Add your first task above!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2>📋 Your Tasks ({tasks.length})</h2>
      <div className="tasks-container">
        {tasks.map((task) => (
          <div
            key={task._id}
            className={`task-card ${task.status === 'Completed' ? 'completed' : ''}`}
          >
            <div className="task-header">
              <h3 className={task.status === 'Completed' ? 'line-through' : ''}>
                {task.title}
              </h3>
              <span className={`status-badge ${task.status.toLowerCase()}`}>
                {task.status}
              </span>
            </div>

            {task.description && (
              <p className="task-description">{task.description}</p>
            )}

            <div className="task-meta">
              <small className="task-date">
                📅 {formatDate(task.createdAt)}
              </small>
            </div>

            <div className="task-actions">
              <button
                className="btn btn-success"
                onClick={() => onToggleStatus(task)}
                title={task.status === 'Pending' ? 'Mark as Completed' : 'Mark as Pending'}
              >
                {task.status === 'Pending' ? '✓ Complete' : '↺ Reopen'}
              </button>
              <button
                className="btn btn-edit"
                onClick={() => onEdit(task)}
                title="Edit Task"
              >
                ✏️ Edit
              </button>
              <button
                className="btn btn-delete"
                onClick={() => onDelete(task._id)}
                title="Delete Task"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskList;