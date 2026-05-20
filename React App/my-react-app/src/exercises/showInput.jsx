import { useState } from "react";

function NameForm() {
  const [name, setName] = useState("");

  const showAlert = () => {
    alert(`Hello, ${name}!`);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={showAlert}>Show Alert</button>
    </div>
  );
}

export default NameForm;