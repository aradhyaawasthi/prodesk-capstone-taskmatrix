import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import TaskDetails from "./pages/TaskDetails";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [selectedTask, setSelectedTask] = useState(null);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design Dashboard",
      description: "Create the main TaskMatrix dashboard UI.",
      status: "In Progress",
      priority: "High",
    },
    {
      id: 2,
      title: "Setup Authentication",
      description: "Implement login functionality.",
      status: "To Do",
      priority: "Medium",
    },
    {
      id: 3,
      title: "Deploy Application",
      description: "Deploy the application to Vercel.",
      status: "Done",
      priority: "Low",
    },
  ]);

  const handleLogin = () => {
    setPage("dashboard");
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setPage("details");
  };

  const handleAddTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now() }]);
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    setPage("dashboard");
  };

  const handleBack = () => {
    setPage("dashboard");
  };

  return (
    <div className="app">
      {page === "login" && <Login onLogin={handleLogin} />}

      {page === "dashboard" && (
        <Dashboard
          tasks={tasks}
          onTaskClick={handleTaskClick}
          onAddTask={handleAddTask}
          onLogout={() => setPage("login")}
        />
      )}

      {page === "details" && selectedTask && (
        <TaskDetails
          task={selectedTask}
          onBack={handleBack}
          onDelete={handleDeleteTask}
        />
      )}
    </div>
  );
}

export default App;