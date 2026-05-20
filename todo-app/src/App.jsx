import { useState } from "react";
import AddTask from "./components/AddTask.jsx";
import TodoList from "./components/TodoList.jsx";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {

    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const removeTask = (id) => {

    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleTask = (id) => {

    setTasks(tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div style={{ maxWidth: "480px", margin: "60px auto", padding: "0 20px", fontFamily: "system-ui, sans-serif" }}>
      
      <h1 style={{ fontSize: "32px", fontWeight: 500, marginBottom: "8px" }}>To-Do List</h1>
      
      <p style={{ opacity: 0.5, marginBottom: "24px", fontSize: "14px" }}>
        {remaining} task{remaining !== 1 ? "s" : ""} remaining
      </p>

      <AddTask onAdd={addTask} />
      
      <TodoList tasks={tasks} onRemove={removeTask} onToggle={toggleTask} />
   
    </div>
  );
}

export default App;