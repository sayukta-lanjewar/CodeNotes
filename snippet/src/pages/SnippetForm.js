import React, { useState, useEffect } from "react";
import "./SnippetForm.css";

function SnippetForm({ onSnippetAdded, editingSnippet, setEditingSnippet }) {
  const [title, setTitle] = useState("");
  const [language, setLanguage] = useState("");
  const [code, setCode] = useState("");
  const [notes, setNotes] = useState("");

  // Fill form with existing snippet for editing
  useEffect(() => {
    if (editingSnippet) {
      setTitle(editingSnippet.title);
      setLanguage(editingSnippet.language);
      setCode(editingSnippet.code);
      setNotes(editingSnippet.notes || "");
    } else {
      setTitle("");
      setLanguage("");
      setCode("");
      setNotes("");
    }
  }, [editingSnippet]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !language || !code) {
      alert("Please fill all required fields!");
      return;
    }
    onSnippetAdded({ title, language, code, notes });
    setTitle("");
    setLanguage("");
    setCode("");
    setNotes("");
  };

  return (
    <form className="snippet-form" onSubmit={handleSubmit}>
      <h2>{editingSnippet ? "Edit Snippet" : "Add Snippet"}</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="">Select Language</option>
        <option value="JavaScript">JavaScript</option>
        <option value="Java">Java</option>
        <option value="HTML">HTML</option>
        <option value="CSS">CSS</option>
        <option value="React">React</option>
        <option value="SQL">SQL</option>
      </select>

      <textarea
        placeholder="Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <textarea
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="form-buttons">
        <button type="submit">{editingSnippet ? "Save Changes" : "Add Snippet"}</button>
        {editingSnippet && (
          <button
            type="button"
            className="cancel-btn"
            onClick={() => setEditingSnippet(null)}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default SnippetForm;
