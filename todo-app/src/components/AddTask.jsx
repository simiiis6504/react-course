import { useState } from "react";

function AddTask({ onAdd }) {
    
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;  
    onAdd(input.trim());             
    setInput("");    

  };


  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();

  };

  return (
    <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add a new task..."
        style={{ flex: 1, padding: "8px 12px", borderRadius: "6px", border: "1px solid #e5e4e7", fontSize: "16px" }}
      />
      <button onClick={handleAdd} style={{ padding: "8px 16px", borderRadius: "6px", border: "none", background: "#41b363", color: "#fff", cursor: "pointer", fontSize: "15px" }}>
        Add
      </button>
    </div>
  );

}

export default AddTask;