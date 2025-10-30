import React from "react";
import "./SnippetList.css";

function SnippetList({ snippets, onEdit, onDelete }) {
  if (!snippets || snippets.length === 0) {
    return <p className="no-snippets">No saved snippets yet.</p>;
  }

  const grouped = snippets.reduce((acc, snippet) => {
    if (!acc[snippet.language]) acc[snippet.language] = [];
    acc[snippet.language].push(snippet);
    return acc;
  }, {});

  return (
    <div className="snippet-list">
      {Object.keys(grouped).map((language) => (
        <div key={language} className="language-group">
          <h2 className="language-title">{language.toUpperCase()}</h2>
          {grouped[language].map((snippet) => (
            <div
              key={snippet.id}
              className={`snippet-card snippet-${snippet.language.toLowerCase()}`}
            >
              <h3>{snippet.title}</h3>
              <span className={`language language-${snippet.language.toLowerCase()}`}>
                {snippet.language}
              </span>
              <pre>{snippet.code}</pre>
              {snippet.notes && <div className="notes">{snippet.notes}</div>}
              <div className="snippet-actions">
                <button className="save-btn" onClick={() => onEdit(snippet)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => onDelete(snippet.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default SnippetList;
