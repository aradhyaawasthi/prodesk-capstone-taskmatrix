function Dashboard({ tasks, onTaskClick, onAddTask, onLogout }) {
  const addTask = () => {
    const title = prompt("Enter task title:");

    if (!title) return;

    onAddTask({
      title,
      description: "New task created in TaskMatrix.",
      status: "To Do",
      priority: "Medium",
    });
  };

  return (
    <div className="dashboard">
      <header className="topbar">
        <div>
          <h1>TaskMatrix</h1>
          <p>Agile Project Management Dashboard</p>
        </div>

        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </header>

      <section className="stats">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <strong>{tasks.length}</strong>
        </div>

        <div className="stat-card">
          <h3>To Do</h3>
          <strong>
            {tasks.filter((task) => task.status === "To Do").length}
          </strong>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <strong>
            {tasks.filter((task) => task.status === "In Progress").length}
          </strong>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <strong>
            {tasks.filter((task) => task.status === "Done").length}
          </strong>
        </div>
      </section>

      <div className="task-header">
        <h2>Tasks</h2>
        <button onClick={addTask}>+ Add Task</button>
      </div>

      <div className="task-grid">
        {tasks.map((task) => (
          <div
            className="task-card"
            key={task.id}
            onClick={() => onTaskClick(task)}
          >
            <span className={`status ${task.status.replace(" ", "-").toLowerCase()}`}>
              {task.status}
            </span>

            <h3>{task.title}</h3>
            <p>{task.description}</p>

            <span className="priority">
              Priority: {task.priority}
            </span>

            <button>View Details →</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;