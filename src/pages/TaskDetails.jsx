function TaskDetails({ task, onBack, onDelete }) {
  return (
    <div className="details-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to Dashboard
      </button>

      <div className="details-card">
        <span className="details-status">{task.status}</span>

        <h1>{task.title}</h1>

        <p>{task.description}</p>

        <div className="details-info">
          <div>
            <strong>Priority</strong>
            <span>{task.priority}</span>
          </div>

          <div>
            <strong>Status</strong>
            <span>{task.status}</span>
          </div>

          <div>
            <strong>Task ID</strong>
            <span>#{task.id}</span>
          </div>
        </div>

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          Delete Task
        </button>
      </div>
    </div>
  );
}

export default TaskDetails;