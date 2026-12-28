import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Theme
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  // Load saved tasks
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch {
      return [];
    }
  });

  // Save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save theme
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Change theme
  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  // Statistics
  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  // Add task
  function addTask() {
    if (task.trim() === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: task.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  // Delete task
  function deleteTask(id) {
    setTasks(tasks.filter((item) => item.id !== id));

    if (editId === id) {
      cancelEdit();
    }
  }

  // Complete task
  function toggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  // Start editing
  function editTask(item) {
    setTask(item.text);
    setEditId(item.id);
  }

  // Save edited task
  function saveTask() {
    if (task.trim() === "") {
      return;
    }

    setTasks(
      tasks.map((item) =>
        item.id === editId
          ? { ...item, text: task.trim() }
          : item
      )
    );

    cancelEdit();
  }

  // Cancel editing
  function cancelEdit() {
    setTask("");
    setEditId(null);
  }

  // Clear completed tasks
  function clearCompleted() {
    setTasks(tasks.filter((item) => !item.completed));
  }

  // Filter and Search Tasks
  const filteredTasks = tasks.filter((item) => {

    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !item.completed) ||
      (filter === "completed" && item.completed);

    const matchesSearch = item.text
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;

  });

  return (
    <div className={`app ${theme}-mode`}>

      <div className="todo-container">

        {/* Header */}

        <div className="top-bar">

          <h1>My To-Do List</h1>

          <button
            className="theme-button"
            onClick={toggleTheme}
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>

        </div>

        <p>Organize your day, one task at a time.</p>

        {/* Statistics */}

        <div className="stats">

          <div className="stat-box">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-box">
            <h3>{completedTasks}</h3>
            <p>Completed</p>
          </div>

          <div className="stat-box">
            <h3>{pendingTasks}</h3>
            <p>Pending</p>
          </div>

        </div>

        {/* Input Section */}

        <div className="todo-input">

          <input
            type="text"
            placeholder="Add a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                editId !== null ? saveTask() : addTask();
              }
            }}
          />

          <button
            onClick={editId !== null ? saveTask : addTask}
          >
            {editId !== null ? "Save" : "Add Task"}
          </button>

          {editId !== null && (
            <button onClick={cancelEdit}>
              Cancel
            </button>
          )}

        </div>

        {/* Filter Buttons */}

        <div className="filter-buttons">

          <button
            className={filter === "all" ? "active-filter" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "active" ? "active-filter" : ""}
            onClick={() => setFilter("active")}
          >
            Active
          </button>

          <button
            className={filter === "completed" ? "active-filter" : ""}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>

        </div>

        {/* Search Tasks */}

        <div className="search-box">

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {/* Clear Completed */}

        <button
          className="clear-button"
          onClick={clearCompleted}
          disabled={completedTasks === 0}
        >
          Clear Completed
        </button>

        {/* Tasks List */}

        <div className="task-list">

          {filteredTasks.length === 0 ? (

            <p className="empty-message">
              No tasks found!
            </p>

          ) : (

            filteredTasks.map((item) => (

              <div className="task-item" key={item.id}>

                <span className={item.completed ? "completed" : ""}>
                  {item.text}
                </span>

                <div className="task-buttons">

                  <button onClick={() => toggleTask(item.id)}>
                    {item.completed ? "Undo" : "Complete"}
                  </button>

                  <button onClick={() => editTask(item)}>
                    Edit
                  </button>

                  <button onClick={() => deleteTask(item.id)}>
                    Delete
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default App;