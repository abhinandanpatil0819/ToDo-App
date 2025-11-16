import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/EditToDo.css";

const EditTodoPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const loadTodo = async () => {
      const res = await api.get(`/api/todos/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setTitle(res.data.title);
      setDescription(res.data.description);
      setCompleted(res.data.completed);
    };
    loadTodo();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await api.put(
      `/api/todos/${id}`,
      { title, description, completed },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    navigate("/home");
  };

  return (
    <div className="todo-container">
      <div className="todo-box">
        <h2 className="todo-title">Edit Todo</h2>

        <form onSubmit={handleUpdate}>
          <input
            className="todo-input"
            value={title}
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            className="todo-input"
            value={description}
            placeholder="Description"
            onChange={(e) => setDescription(e.target.value)}
          />

          <label className="todo-checkbox-label">
            <input
              type="checkbox"
              checked={completed}
              onChange={(e) => setCompleted(e.target.checked)}
            />
            <span>Completed</span>
          </label>

          <button className="todo-btn">Update</button>
        </form>
      </div>
    </div>
  );
};

export default EditTodoPage;
