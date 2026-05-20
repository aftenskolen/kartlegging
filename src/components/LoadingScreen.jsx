export default function LoadingScreen() {
  return (
    <div className="card" style={{ maxWidth: 480 }}>
      <div className="loading-wrap">
        <div className="spinner" />
        <h2 className="loading-title">Vurderer besvarelsen…</h2>
        <p className="loading-sub">
          AI-en analyserer skriveoppgaven og beregner CEFR-nivå.
          <br />
          Dette tar noen sekunder.
        </p>
      </div>
    </div>
  );
}
