import React, { useState } from "react";
import "./Todo.css";

const Todo = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (text.trim() === "") return;

    setTodos([...todos, text]);
    setText("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="todo-box">
      <h1>Todo List</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Yangi reja qo'shing..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addTodo}>+ Qo'shish</button>
      </div>

      <ul>
        {todos.length === 0 ? (
          <p>Hozircha vazifalar yo'q...</p>
        ) : (
          todos.map((item, index) => (
            <li key={index}>
              {item}
              <button onClick={() => deleteTodo(index)}>
                O'chirish
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default Todo;