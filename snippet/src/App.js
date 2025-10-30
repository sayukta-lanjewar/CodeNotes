import React, { useState, useEffect } from "react";
import LandingPage from "./pages/LandingPage";
import SnippetForm from "./pages/SnippetForm";
import SnippetList from "./pages/SnippetList";
import AuthPage from "./pages/AuthPage";
import { FaUserCircle } from "react-icons/fa";
import "./App.css";

function App() {
  const [view, setView] = useState("landing");
  const [snippets, setSnippets] = useState([]);
  const [editingSnippet, setEditingSnippet] = useState(null);

  // Load snippets from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("snippets");
      if (saved) setSnippets(JSON.parse(saved));
    } catch (err) {
      console.error("Failed to load snippets:", err);
    }
  }, []);

  // Save snippets to localStorage
  const saveSnippets = (updatedSnippets) => {
    try {
      localStorage.setItem("snippets", JSON.stringify(updatedSnippets));
      setSnippets(updatedSnippets);
    } catch (err) {
      console.error("Failed to save snippets:", err);
    }
  };

  const handleSnippetAdded = (snippet) => {
    if (editingSnippet) {
      const updated = snippets.map((s) =>
        s.id === editingSnippet.id ? { ...snippet, id: s.id } : s
      );
      saveSnippets(updated);
      setEditingSnippet(null);
    } else {
      const newSnippet = { ...snippet, id: Date.now() };
      saveSnippets([...snippets, newSnippet]);
    }
    setView("saved");
  };

  const handleEdit = (snippet) => {
    setEditingSnippet(snippet);
    setView("add");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this snippet?")) {
      const updated = snippets.filter((s) => s.id !== id);
      saveSnippets(updated);
    }
  };

  return (
    <div className={`app ${view === "landing" ? "" : "secondary-bg"}`}>
      <nav className={view === "auth" ? "auth-navbar" : "navbar"}>
        <h1 className="logo">CodeNotes</h1>
        <div className="nav-links">
          <button onClick={() => setView("landing")}>Home</button>
          <button onClick={() => setView("add")}>Add Snippet</button>
          <button onClick={() => setView("saved")}>Saved </button>
          <button onClick={() => setView("auth")}>Login</button>
        </div>
      </nav>

      <main className="main-content">
        {view === "landing" && <LandingPage />}
        {view === "add" && (
          <SnippetForm
            onSnippetAdded={handleSnippetAdded}
            editingSnippet={editingSnippet}
            setEditingSnippet={setEditingSnippet}
          />
        )}
        {view === "saved" && (
          <SnippetList
            snippets={snippets}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        {view === "auth" && <AuthPage setView={setView} />}
      </main>
    </div>
  );
}

export default App;
