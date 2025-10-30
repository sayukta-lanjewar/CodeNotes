import React from "react";

export default function NoteCard({ note }) {
    return (
        <div className="note-card">
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <small>{note.language}</small>
        </div>
    );
}
