import React, { useState } from "react";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";
import LanguageTabs from "../components/LanguageTabs";

export default function Dashboard() {
const languages = ["MySQL", "Java", "HTML", "CSS", "JavaScript", "React"];
    const [notes, setNotes] = useState([]);
    const [activeLanguage, setActiveLanguage] = useState("English");

    const addNote = (note) => setNotes([...notes, note]);

    const filteredNotes = notes.filter(note => note.language === activeLanguage);

    return (
        <div>
            <header>My Notes App</header>
            <div className="container">
                <NoteForm addNote={addNote} languages={languages} />
                <div className="notes-grid">
                    <LanguageTabs
                        languages={languages}
                        activeLanguage={activeLanguage}
                        setActiveLanguage={setActiveLanguage}
                    />
                    {filteredNotes.map((note, idx) => (
                        <NoteCard key={idx} note={note} />
                    ))}
                </div>
            </div>
        </div>
    );
}
