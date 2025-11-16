import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import AddTodoPage from "./pages/AddToDoPage";
import EditTodoPage from "./pages/EditToDoPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* DEFAULT ROUTE */}
        <Route path="/" element={<LoginPage />} />

        {/* AUTH ROUTES */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* TODO ROUTES */}
        <Route path="/home" element={<HomePage />} />
        <Route path="/add-todo" element={<AddTodoPage />} />
        <Route path="/edit-todo/:id" element={<EditTodoPage />} />
      </Routes>
    </Router>
  );
}

export default App;
