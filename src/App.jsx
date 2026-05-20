import { useReducer } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import RegistrationScreen from './components/RegistrationScreen';
import QuizScreen from './components/QuizScreen';
import WritingScreen from './components/WritingScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultScreen from './components/ResultScreen';
import { questions } from './data/questions';
import { calculateMultiChoiceLevel, combineLevels } from './utils/scoring';
import './App.css';

const DISCORD_WEBHOOK =
  'https://discord.com/api/webhooks/1506567102897586176/vWM-keDYj67zbGENkh5eMHZVALh0TSPHfazZAiAO0dfdNbOkP0r1JCuxlxa1Rx-3nYQZ';

const SCREENS = {
  WELCOME: 'welcome',
  REGISTRATION: 'registration',
  QUIZ: 'quiz',
  WRITING: 'writing',
  LOADING: 'loading',
  RESULTS: 'results',
};

const initialState = {
  screen: SCREENS.WELCOME,
  userData: { name: '', email: '' },
  currentQuestion: 0,
  answers: new Array(questions.length).fill(null),
  writingText: '',
  results: null,
};

function reducer(state, action) {
  switch (action.type) {
    case 'GO_REGISTRATION':
      return { ...state, screen: SCREENS.REGISTRATION };
    case 'REGISTER':
      return { ...state, userData: action.payload, screen: SCREENS.QUIZ };
    case 'ANSWER': {
      const next = [...state.answers];
      next[action.index] = action.value;
      return { ...state, answers: next };
    }
    case 'NEXT_QUESTION':
      if (state.currentQuestion < questions.length - 1) {
        return { ...state, currentQuestion: state.currentQuestion + 1 };
      }
      return { ...state, screen: SCREENS.WRITING };
    case 'PREV_QUESTION':
      return { ...state, currentQuestion: Math.max(0, state.currentQuestion - 1) };
    case 'START_LOADING':
      return { ...state, screen: SCREENS.LOADING };
    case 'SET_RESULTS':
      return { ...state, results: action.payload, screen: SCREENS.RESULTS };
    case 'RESTART':
      return { ...initialState };
    default:
      return state;
  }
}

async function sendDiscord(userData, level) {
  try {
    await fetch(DISCORD_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content: `**${userData.name}** – ${userData.email} – **${level}**`,
      }),
    });
  } catch {
    // fire-and-forget; ignore failures
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleSubmitWriting = async (writingText) => {
    dispatch({ type: 'START_LOADING' });

    const multiChoiceResult = calculateMultiChoiceLevel(state.answers, questions);

    let writingLevel = 'Under Grunnopplæring';
    let writingFeedback = 'Automatisk vurdering ikke tilgjengelig.';

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    if (apiKey && writingText.trim().length > 0) {
      try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true',
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 512,
            system:
              'Du er en ekspert på CEFR-vurdering av norsk som andrespråk. Vurder teksten etter to dimensjoner: Formidling og Språk. Sett ett samlet CEFR-nivå: Under Grunnopplæring, Grunnopplæring, A1, A2, B1 eller B2. Returner kun JSON: {"niva": "A2", "begrunnelse": "kort forklaring på norsk, maks 2 setninger"}',
            messages: [{ role: 'user', content: writingText }],
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const parsed = JSON.parse(data.content[0].text);
          writingLevel = parsed.niva;
          writingFeedback = parsed.begrunnelse;
        }
      } catch {
        // use fallback values above
      }
    }

    const finalLevel = combineLevels(multiChoiceResult.level, writingLevel);

    sendDiscord(state.userData, finalLevel);

    dispatch({
      type: 'SET_RESULTS',
      payload: {
        multiChoiceLevel: multiChoiceResult.level,
        writingLevel,
        writingFeedback,
        finalLevel,
        scoresByLevel: multiChoiceResult.scores,
      },
    });
  };

  const { screen, userData, currentQuestion, answers, results } = state;

  return (
    <div className="app">
      {screen === SCREENS.WELCOME && (
        <WelcomeScreen onStart={() => dispatch({ type: 'GO_REGISTRATION' })} />
      )}
      {screen === SCREENS.REGISTRATION && (
        <RegistrationScreen
          onRegister={(data) => dispatch({ type: 'REGISTER', payload: data })}
        />
      )}
      {screen === SCREENS.QUIZ && (
        <QuizScreen
          question={questions[currentQuestion]}
          questionIndex={currentQuestion}
          totalQuestions={questions.length}
          selectedAnswer={answers[currentQuestion]}
          onAnswer={(value) =>
            dispatch({ type: 'ANSWER', index: currentQuestion, value })
          }
          onNext={() => dispatch({ type: 'NEXT_QUESTION' })}
          onPrev={() => dispatch({ type: 'PREV_QUESTION' })}
        />
      )}
      {screen === SCREENS.WRITING && (
        <WritingScreen onSubmit={handleSubmitWriting} />
      )}
      {screen === SCREENS.LOADING && <LoadingScreen />}
      {screen === SCREENS.RESULTS && (
        <ResultScreen
          results={results}
          userName={userData.name}
          onRestart={() => dispatch({ type: 'RESTART' })}
        />
      )}
    </div>
  );
}
