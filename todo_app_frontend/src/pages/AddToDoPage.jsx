import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/AddToDo.css";

const AddTodoPage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await api.post("/api/todos", {
      title,
      description,
      completed: false,
    });

    navigate("/home");
  };

  return (
    <div className="add-container">
      <h1 className="add-title">Add New Todo</h1>

      <form className="add-form" onSubmit={handleSubmit}>
        <input
          className="add-input"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="add-input"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="add-btn" type="submit">
          Add Todo
        </button>
        <button
          className="back-btn"
          onClick={() => navigate("/home")}
          type="button"
        >
          Back to Home
        </button>
      </form>
    </div>
  );
};

export default AddTodoPage;
