export default function WelcomeScreen({ onStart }) {
  return (
    <div className="card">
      <div className="welcome-header">
        <div className="org-badge">
          <span>📚</span>
          Aftenskolen i Agder og Rogaland
        </div>
        <div className="welcome-icon">
          <span>🇳🇴</span>
        </div>
        <h1 className="welcome-title">Norsk kartleggingsprøve</h1>
        <p className="welcome-subtitle">
          Finn ditt norsk-nivå etter CEFR-skalaen. Prøven tar ca. 20–30 minutter
          og gir deg et veiledende nivå fra Grunnopplæring til B2.
        </p>
      </div>

      <div className="info-grid">
        <div className="info-card">
          <span className="info-card-icon">✏️</span>
          <div className="info-card-text">
            <strong>29 flervalgsoppgaver</strong>
            <span>Fordelt på 5 nivåer</span>
          </div>
        </div>
        <div className="info-card">
          <span className="info-card-icon">📝</span>
          <div className="info-card-text">
            <strong>Skriveoppgave</strong>
            <span>5–10 setninger om deg selv</span>
          </div>
        </div>
        <div className="info-card">
          <span className="info-card-icon">🤖</span>
          <div className="info-card-text">
            <strong>AI-vurdering</strong>
            <span>Automatisk CEFR-analyse</span>
          </div>
        </div>
        <div className="info-card">
          <span className="info-card-icon">⏱️</span>
          <div className="info-card-text">
            <strong>Ca. 20–30 min</strong>
            <span>Ta deg god tid</span>
          </div>
        </div>
      </div>

      <div className="welcome-actions">
        <button className="btn btn-accent" onClick={onStart}>
          Start prøven →
        </button>
      </div>
    </div>
  );
}
