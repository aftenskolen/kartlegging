import { questions, LEVEL_SECTIONS } from '../data/questions';

export default function ProgressBar({ questionIndex, isWriting = false }) {
  const total = questions.length + 1; // +1 for writing task
  const current = isWriting ? questions.length : questionIndex;
  const pct = Math.round((current / total) * 100);

  const currentLevel = isWriting ? null : questions[questionIndex]?.level;

  const getSectionState = (level) => {
    if (isWriting) return 'done';
    const firstIdx = questions.findIndex((q) => q.level === level);
    const lastIdx = questions.findLastIndex((q) => q.level === level);
    if (questionIndex > lastIdx) return 'done';
    if (questionIndex >= firstIdx) return 'active';
    return 'pending';
  };

  return (
    <div className="progress-wrapper">
      <div className="progress-top">
        <span className="progress-label">
          {isWriting ? 'Skriveoppgave' : `Spørsmål ${questionIndex + 1} av ${questions.length}`}
        </span>
        <span className="progress-counter">{pct}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-sections">
        {LEVEL_SECTIONS.map(({ level, label }) => {
          const state = getSectionState(level);
          return (
            <span
              key={level}
              className={`section-chip ${state === 'active' ? 'active' : ''} ${state === 'done' ? 'done' : ''}`}
            >
              {label}
            </span>
          );
        })}
        <span className={`section-chip ${isWriting ? 'active' : ''}`}>
          Skriving
        </span>
      </div>
    </div>
  );
}
