import React, { useState } from "react";

function TodoList() {
  const [tasks, setTasks] = useState(["reading", "swimming"]);
  const [newTask, setNewTask] = useState("");

  const updateTodoList = () => {
    setTasks([...tasks, newTask]);
    setNewTask("");
  };
  return (
    <>
      <div>
        <input
          type="text"
          value={newTask}
          placeholder="Add New Task"
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={updateTodoList}>Add task</button>
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default TodoList;
