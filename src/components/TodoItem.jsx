import { useState } from "react";

function TodoItem({ todo, deleteTodo, updateTodo }) {
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleUpdate = () => {
    updateTodo(todo.id, text);
    setEdit(false);
  };

  return (
    <div className="todo-card">
      {edit ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      ) : (
        <p>{todo.text}</p>
      )}

      <div className="actions">
        {edit ? (
          <button className="update-btn" onClick={handleUpdate}>
            Save
          </button>
        ) : (
          <button
            className="update-btn"
            onClick={() => setEdit(true)}
          >
            Update
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() => deleteTodo(todo.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;