import TodoItem from "./TodoItem.jsx";

function TodoList({ tasks, onRemove, onToggle }) {
  if (tasks.length === 0) {
    return <p style={{ opacity: 0.45, fontSize: "15px" }}>No tasks yet. Add one above</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onRemove={onRemove}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default TodoList;