import React, { useState } from "react";

export default function NoteForm({ addNote, languages }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [language, setLanguage] = useState(languages[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        addNote({ title, content, language });
        setTitle("");
        setContent("");
    };

    return (
        <form className="note-form" onSubmit={handleSubmit}>
            <h2>Add Note</h2>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <textarea
                rows="5"
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
            ></textarea>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
            </select>
            <button type="submit">Save Note</button>
        </form>
    );
}
