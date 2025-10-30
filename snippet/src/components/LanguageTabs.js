import React from "react";

export default function LanguageTabs({ languages, activeLanguage, setActiveLanguage }) {
    return (
        <div className="language-tabs">
            {languages.map(lang => (
                <div
                    key={lang}
                    className={`language-tab ${activeLanguage === lang ? "active" : ""}`}
                    onClick={() => setActiveLanguage(lang)}
                >
                    {lang}
                </div>
            ))}
        </div>
    );
}
