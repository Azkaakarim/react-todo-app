import { useState } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(newTask) {
    if (newTask.trim() === "") return;

    setTasks([...tasks, newTask]);
  }

  return (
    <div>
      <Header />
      <TodoForm addTask={addTask} />
      <TodoList tasks={tasks} />
    </div>
  );
}

export default App;