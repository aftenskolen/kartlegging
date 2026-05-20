import ProgressBar from './ProgressBar';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  selectedAnswer,
  onAnswer,
  onNext,
  onPrev,
}) {
  const isFirst = questionIndex === 0;
  const isLast = questionIndex === totalQuestions - 1;
  const canProceed = selectedAnswer !== null && selectedAnswer !== undefined;

  return (
    <div className="card">
      <ProgressBar questionIndex={questionIndex} />

      <div className="question-level">
        <span>Nivå</span>
        {question.level}
      </div>

      {question.passage && (
        <blockquote className="question-passage">{question.passage}</blockquote>
      )}

      <p className="question-text">{question.text}</p>

      <ul className="options-list">
        {question.options.map((opt, i) => (
          <li key={i}>
            <button
              className={`option-btn${selectedAnswer === i ? ' selected' : ''}`}
              onClick={() => onAnswer(i)}
              type="button"
            >
              <span className="option-letter">{LETTERS[i]}</span>
              {opt}
            </button>
          </li>
        ))}
      </ul>

      <div className="quiz-nav">
        <button
          className="btn btn-ghost"
          onClick={onPrev}
          disabled={isFirst}
          type="button"
        >
          ← Forrige
        </button>

        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={!canProceed}
          type="button"
        >
          {isLast ? 'Til skriveoppgaven →' : 'Neste →'}
        </button>
      </div>
    </div>
  );
}
