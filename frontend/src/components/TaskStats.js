// frontend/src/components/TaskStats.js
import React from 'react';

function TaskStats({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === 'Completed').length;
  const pendingTasks = tasks.filter(task => task.status === 'Pending').length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="task-stats">
      <div className="stat-card">
        <div className="stat-icon">📊</div>
        <div className="stat-info">
          <h3>{totalTasks}</h3>
          <p>Total Tasks</p>
        </div>
      </div>

      <div className="stat-card pending">
        <div className="stat-icon">⏳</div>
        <div className="stat-info">
          <h3>{pendingTasks}</h3>
          <p>Pending</p>
        </div>
      </div>

      <div className="stat-card completed">
        <div className="stat-icon">✅</div>
        <div className="stat-info">
          <h3>{completedTasks}</h3>
          <p>Completed</p>
        </div>
      </div>

      <div className="stat-card rate">
        <div className="stat-icon">📈</div>
        <div className="stat-info">
          <h3>{completionRate}%</h3>
          <p>Completion Rate</p>
        </div>
      </div>
    </div>
  );
}

export default TaskStats;