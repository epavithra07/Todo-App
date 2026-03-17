import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, updateTodo }) {
  return (
    <div className="todo-list">
      {todos.length === 0 && <p className="empty">No tasks yet</p>}

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          updateTodo={updateTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;