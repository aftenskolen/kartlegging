import { useState } from 'react';
import ProgressBar from './ProgressBar';

export default function WritingScreen({ onSubmit }) {
  const [text, setText] = useState('');

  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const MIN_WORDS = 20;
  const canSubmit = wordCount >= MIN_WORDS;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (canSubmit) onSubmit(text);
  };

  return (
    <div className="card">
      <ProgressBar questionIndex={0} isWriting />

      <div className="org-badge">
        <span>📝</span>
        Skriveoppgave
      </div>
      <h2 style={{ marginBottom: 8 }}>Skriv om deg selv</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
        Besvar oppgaven nedenfor på norsk.
      </p>

      <div className="writing-prompt">
        <p>
          Skriv en kort tekst (5–10 setninger) om deg selv. Fortell hvem du er,
          hvor du kommer fra, hva du gjør til daglig, og hva du liker å gjøre
          på fritiden.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          className="writing-textarea"
          placeholder="Skriv svaret ditt her…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={9}
        />

        <div className="writing-footer">
          <span className={`word-count${canSubmit ? '' : ' low'}`}>
            {wordCount} ord
            {!canSubmit && wordCount > 0 && (
              <span style={{ color: '#f59e0b', marginLeft: 6 }}>
                (minimum {MIN_WORDS} ord)
              </span>
            )}
          </span>
          <button
            type="submit"
            className="btn btn-accent"
            disabled={!canSubmit}
          >
            Send inn og få resultat →
          </button>
        </div>
      </form>
    </div>
  );
}
