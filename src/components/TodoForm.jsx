import { useState } from "react";

function TodoForm({ addTask }) {
  const [task, setTask] = useState("");

  function handleSubmit() {
    addTask(task);
    setTask("");
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(event) => setTask(event.target.value)}
      />

      <button onClick={handleSubmit}>
        Add
      </button>
    </div>
  );
}

export default TodoForm;