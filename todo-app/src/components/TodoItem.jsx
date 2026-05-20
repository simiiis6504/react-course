import styles from "../styles/TodoItem.module.css";

function TodoItem({ task, onRemove, onToggle }) {
  return (
    <div className={styles.item}>
      {}
      <span
        className={`${styles.text} ${task.completed ? styles.completed : ""}`}
        onClick={() => onToggle(task.id)}
        style={{ cursor: "pointer" }}
      >
        {task.text}
      </span>
      <button className={styles.removeBtn} onClick={() => onRemove(task.id)}>
        Remove
      </button>
    </div>
  );
}

export default TodoItem;