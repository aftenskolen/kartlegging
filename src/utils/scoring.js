export const LEVEL_ORDER = [
  'Under Grunnopplæring',
  'Grunnopplæring',
  'A1',
  'A2',
  'B1',
  'B2',
];

const THRESHOLDS = {
  Grunnopplæring: 4,
  A1: 4,
  A2: 4,
  B1: 4,
  B2: 4,
};

export function calculateMultiChoiceLevel(answers, questions) {
  const scores = {};

  questions.forEach((q, i) => {
    if (!scores[q.level]) scores[q.level] = { correct: 0, total: 0 };
    scores[q.level].total++;
    if (answers[i] === q.correct) scores[q.level].correct++;
  });

  let highestLevel = 'Under Grunnopplæring';

  for (const level of LEVEL_ORDER.slice(1)) {
    const threshold = THRESHOLDS[level];
    if (scores[level] && scores[level].correct >= threshold) {
      highestLevel = level;
    }
  }

  return { level: highestLevel, scores };
}

export function combineLevels(level1, level2) {
  const i1 = LEVEL_ORDER.indexOf(level1);
  const i2 = LEVEL_ORDER.indexOf(level2);
  const max = Math.max(i1 >= 0 ? i1 : 0, i2 >= 0 ? i2 : 0);
  return LEVEL_ORDER[max];
}

export const LEVEL_DESCRIPTIONS = {
  'Under Grunnopplæring':
    'Trenger grunnleggende innføring i lesing og skriving på norsk.',
  Grunnopplæring:
    'Forstår enkle ord og symboler. Kan lese og skrive kjente ord med støtte.',
  A1: 'Forstår dagligdagse uttrykk. Kan gi enkel personlig informasjon og forstå korte meldinger.',
  A2: 'Forstår enkle tekster om kjente emner. Kan skrive enkle meldinger og fylle ut skjemaer.',
  B1: 'Forstår relativt enkle tekster. Kan skrive sammenhengende tekster og uttrykke egne meninger.',
  B2: 'Forstår komplekse tekster. Kan skrive klare og detaljerte tekster tilpasset ulike formål.',
};
