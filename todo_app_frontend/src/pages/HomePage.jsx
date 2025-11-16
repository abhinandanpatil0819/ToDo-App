import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/Home.css";

const HomePage = () => {
  const [todos, setTodos] = useState([]);
  const navigate = useNavigate();

  const loadTodos = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/api/todos", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTodos(res.data);
    } catch (err) {
      console.log("TODOS ERROR:", err);
    }
  };

  const toggleCompleted = async (todo) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/api/todos/${todo.id}`,
        {
          title: todo.title,
          description: todo.description,
          completed: !todo.completed,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setTodos((prev) =>
        prev.map((t) =>
          t.id === todo.id ? { ...t, completed: !t.completed } : t
        )
      );
    } catch (err) {
      console.log("TOGGLE ERROR:", err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.delete(`/api/todos/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.log("DELETE ERROR:", err);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <div className="home-container">
      <h1 className="home-title">Your Todos</h1>

      <button className="add-btn" onClick={() => navigate("/add-todo")}>
        Add Todo
      </button>

      <ul className="todo-list">
        {todos.map((t) => (
          <li key={t.id} className="todo-item">
            <div className="todo-left">
              <input
                type="checkbox"
                className="todo-checkbox"
                checked={t.completed}
                onChange={() => toggleCompleted(t)}
              />

              <div>
                <span
                  className={`todo-title ${
                    t.completed ? "completed-text" : ""
                  }`}
                >
                  {t.title}
                </span>
                <span
                  className={`todo-desc ${t.completed ? "completed-text" : ""}`}
                >
                  {t.description}
                </span>
              </div>
            </div>

            <div className="todo-actions">
              <button
                className="edit-btn"
                onClick={() => navigate(`/edit-todo/${t.id}`)}
              >
                Edit
              </button>

              <button className="delete-btn" onClick={() => deleteTodo(t.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HomePage;
