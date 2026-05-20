import { LEVEL_DESCRIPTIONS, LEVEL_ORDER } from '../utils/scoring';
import { LEVEL_SECTIONS } from '../data/questions';

const ALL_LEVELS = ['Grunnopplæring', 'A1', 'A2', 'B1', 'B2'];

const LEVEL_TOTALS = {
  Grunnopplæring: 5,
  A1: 6,
  A2: 6,
  B1: 6,
  B2: 6,
};

export default function ResultScreen({ results, userName, onRestart }) {
  const { finalLevel, multiChoiceLevel, writingLevel, writingFeedback, scoresByLevel } = results;

  const description = LEVEL_DESCRIPTIONS[finalLevel] ?? '';

  return (
    <div className="card">
      <div className="org-badge">
        <span>📚</span>
        Aftenskolen i Agder og Rogaland
      </div>

      <div className="result-header">
        <div className="result-badge">
          <span className="result-level-text">
            {finalLevel === 'Under Grunnopplæring' ? '–' : finalLevel}
          </span>
        </div>

        <h2 className="result-title">
          {userName ? `${userName}, ditt CEFR-nivå er:` : 'Ditt CEFR-nivå er:'}
        </h2>
        <p style={{ fontSize: '1.6rem', fontFamily: "'Playfair Display', serif", fontWeight: 700, color: 'var(--primary)', marginBottom: 12 }}>
          {finalLevel}
        </p>
        <p className="result-description">{description}</p>
      </div>

      {/* Level combination breakdown */}
      <div className="result-final-row">
        <span className="level-pill">
          <span className="dot" />
          Flervalg: {multiChoiceLevel}
        </span>
        <span className="arrow-icon">+</span>
        <span className="level-pill">
          <span className="dot" style={{ background: '#e8a020' }} />
          Skriving: {writingLevel}
        </span>
        <span className="arrow-icon">→</span>
        <span className="level-pill" style={{ background: 'var(--primary)', color: '#fff', border: 'none' }}>
          <span className="dot" style={{ background: '#fff' }} />
          {finalLevel}
        </span>
      </div>

      {/* Writing feedback */}
      {writingFeedback && writingFeedback !== 'Automatisk vurdering ikke tilgjengelig.' && (
        <div className="result-writing-feedback">
          <h3>Tilbakemelding på skriveoppgaven</h3>
          <p>{writingFeedback}</p>
        </div>
      )}

      {/* Score breakdown per level */}
      <div className="scores-section">
        <p className="scores-title">Poeng per nivå (flervalg)</p>
        {ALL_LEVELS.map((level) => {
          const s = scoresByLevel?.[level] ?? { correct: 0, total: LEVEL_TOTALS[level] };
          const total = s.total || LEVEL_TOTALS[level];
          const pct = total > 0 ? (s.correct / total) * 100 : 0;
          return (
            <div className="score-row" key={level}>
              <span className="score-level">{level}</span>
              <div className="score-bar-track">
                <div className="score-bar-fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="score-fraction">
                {s.correct}/{total}
              </span>
            </div>
          );
        })}
      </div>

      <div className="result-actions">
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 16 }}>
          Resultatet er registrert. Ta kontakt med skolen for mer informasjon om
          norskkurs på ditt nivå.
        </p>
        <button className="btn btn-ghost" onClick={onRestart}>
          ↩ Start på nytt
        </button>
      </div>
    </div>
  );
}
