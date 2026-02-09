import axios from "axios";
import { useEffect, useState } from "react";
import "../App.css";
import { authHeader } from "../utils/authHeader";

const API_URL = "http://localhost:5003/api/todos";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("latest");
  const [selectedDate, setSelectedDate] = useState("");

  const formatDateTime = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleString();
  };

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await axios.get(API_URL, {
        headers: authHeader(),
      });
      setTodos(res.data);
    };
    fetchTodos();
  }, []);

  
  const handleSubmit = async () => {
    if (!title.trim()) return;

    if (editId) {
      const res = await axios.put(
        `${API_URL}/${editId}`,
        { title },
        { headers: authHeader() }
      );

      //update state locally
      setTodos((prev) =>
        prev.map((todo) =>
          todo._id === editId ? res.data : todo
        )
      );

      setEditId(null);
    } else {
      const res = await axios.post(
        API_URL,
        { title },
        { headers: authHeader() }
      );

      //Add new todo to state
      setTodos((prev) => [res.data, ...prev]);
    }

    setTitle("");
  };

  
  const handleEdit = (todo) => {
    if (todo.completed) return;
    setEditId(todo._id);
    setTitle(todo.title);
  };


  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`, {
      headers: authHeader(),
    });

    //Remove from state
    setTodos((prev) => prev.filter((todo) => todo._id !== id));
  };

  
  const toggleComplete = async (todo) => {
    const res = await axios.put(
      `${API_URL}/${todo._id}`,
      { completed: !todo.completed },
      { headers: authHeader() }
    );

    //Update completion in state
    setTodos((prev) =>
      prev.map((t) =>
        t._id === todo._id ? res.data : t
      )
    );
  };

  const logout = () => {
    sessionStorage.removeItem("token");
    window.location.href = "/login";
  };

  
  const filteredTodos = todos
    .filter((todo) => {
      if (filter === "completed") return todo.completed;
      if (filter === "pending") return !todo.completed;
      return true;
    })
    .filter((todo) => {
      if (!selectedDate) return true;
      const todoDate = new Date(todo.createdAt)
        .toISOString()
        .split("T")[0];
      return todoDate === selectedDate;
    })
    .sort((a, b) => {
      if (sort === "latest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return new Date(a.createdAt) - new Date(b.createdAt);
    });

  return (
    <div className="page-wrapper">
      <header className="app-header">
        <div className="app-title">📑 My Todo App</div>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </header>

      <main className="app-container todo-content">
        {/* ADD / EDIT */}
        <div className="card">
          <div className="card-header">
            <div className="card-icon blue">🖋</div>
            <div className="card-title">
              {editId ? "Edit Task" : "Add New Task"}
            </div>
          </div>

          <div className="add-input-row">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                editId
                  ? "Modify your task and click ✔"
                  : "Type a new task and press +"
              }
            />
            <button className="add-button" onClick={handleSubmit}>
              {editId ? "✔" : "+"}
            </button>
          </div>
        </div>

        {/* FILTER */}
        <div className="card">
          <div className="filter-row">
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All Tasks</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="latest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>

            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
        </div>

        {/* LIST */}
        <div className="card todo-list">
          {filteredTodos.length === 0 && (
            <p className="empty-text">No todos found</p>
          )}

          {filteredTodos.map((todo) => (
            <div className="todo-item" key={todo._id}>
              <div className="todo-left">
                <div
                  className={`check-circle ${
                    todo.completed ? "done" : ""
                  }`}
                  onClick={() => toggleComplete(todo)}
                >
                  {todo.completed ? "✅" : "🔳"}
                </div>

                <span
                  className={`todo-text ${
                    todo.completed ? "completed" : ""
                  }`}
                >
                  {todo.title}
                  <br />
                  <small className="todo-date">
                    Created: {formatDateTime(todo.createdAt)}
                    <br />
                    Edited: {formatDateTime(todo.updatedAt)}
                    <br />
                    Completed: {formatDateTime(todo.completedAt)}
                  </small>
                </span>
              </div>

              <div className="todo-actions">
                <button
                  className="edit"
                  disabled={todo.completed}
                  onClick={() => handleEdit(todo)}
                >
                  ✍️
                </button>
                <button
                  className="delete"
                  onClick={() => handleDelete(todo._id)}
                >
                  ❌
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
