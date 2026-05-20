export const questions = [
  // ── GRUNNOPPLÆRING (5 spørsmål) ──
  {
    id: 'G1',
    level: 'Grunnopplæring',
    text: 'Se på bildet: 🚪  Hva er dette?',
    options: ['Vindu', 'Dør', 'Bil', 'Hus'],
    correct: 1,
  },
  {
    id: 'G2',
    level: 'Grunnopplæring',
    text: 'Hva betyr «50 kr»?',
    options: ['Femti kilometer', 'Femti kilo', 'Femti kroner', 'Fem kroner'],
    correct: 2,
  },
  {
    id: 'G3',
    level: 'Grunnopplæring',
    text: 'Du ser skiltet: «ÅPENT». Hva betyr det?',
    options: ['Stengt', 'Farlig', 'Åpent', 'Privat'],
    correct: 2,
  },
  {
    id: 'G4',
    level: 'Grunnopplæring',
    text: 'Du skal fylle inn skjema. Hvor skriver du navnet ditt?',
    options: ['Under «Adresse»', 'Under «Navn»', 'Under «Dato»', 'Under «Telefon»'],
    correct: 1,
  },
  {
    id: 'G5',
    level: 'Grunnopplæring',
    text: 'Hvilken bokstav mangler?  B _ D',
    options: ['A', 'C', 'E', 'F'],
    correct: 1,
  },

  // ── A1 (6 spørsmål) ──
  {
    id: 'A1-L1',
    level: 'A1',
    passage: 'Hei! Jeg heter Anna. Jeg er fra Polen. Jeg bor i Oslo.',
    text: 'Hvor kommer Anna fra?',
    options: ['Oslo', 'Norge', 'Polen', 'Sverige'],
    correct: 2,
  },
  {
    id: 'A1-L2',
    level: 'A1',
    passage: 'Møtet er mandag klokken 10.',
    text: 'Når er møtet?',
    options: ['Tirsdag klokken 10', 'Mandag klokken 10', 'Mandag klokken 8', 'Fredag klokken 10'],
    correct: 1,
  },
  {
    id: 'A1-L3',
    level: 'A1',
    passage: 'Butikken er åpen mandag til fredag, fra klokken 9 til 17.',
    text: 'Er butikken åpen lørdag?',
    options: [
      'Ja, fra 9 til 17',
      'Ja, fra 10 til 15',
      'Nei',
      'Teksten sier ikke noe om lørdag',
    ],
    correct: 2,
  },
  {
    id: 'A1-S1',
    level: 'A1',
    text: 'Hvilken setning er riktig?',
    options: [
      'Jeg heter ikke norsk',
      'Jeg er fra Norge',
      'Jeg fra er Polen',
      'Fra jeg bor Oslo',
    ],
    correct: 1,
  },
  {
    id: 'A1-S2',
    level: 'A1',
    text: 'Hva betyr «å spise»?',
    options: ['To sleep', 'To drink', 'To eat', 'To walk'],
    correct: 2,
  },
  {
    id: 'A1-S3',
    level: 'A1',
    text: 'Klokken er halv tre. Hva er klokken?',
    options: ['02:30', '14:30', '03:00', '15:00'],
    correct: 1,
  },

  // ── A2 (6 spørsmål) ──
  {
    id: 'A2-L1',
    level: 'A2',
    passage:
      'Hei Fatima! Kan du komme på bursdagsfesten min på lørdag klokken 18? Det blir mat og musikk. Ta med noe å drikke. Hilsen Sara',
    text: 'Hva skal Fatima ta med?',
    options: ['Mat', 'Musikk', 'Noe å drikke', 'Gave'],
    correct: 2,
  },
  {
    id: 'A2-L2',
    level: 'A2',
    passage:
      'Det er meldt mye snø i Bergen denne helgen. Mange veier kan være stengt. Folk blir bedt om å ikke kjøre bil hvis de kan unngå det.',
    text: 'Hva er rådet til folk?',
    options: [
      'De bør reise til Bergen',
      'De bør unngå å kjøre bil',
      'De bør rydde snø',
      'De bør ringe politiet',
    ],
    correct: 1,
  },
  {
    id: 'A2-L3',
    level: 'A2',
    passage:
      'Biblioteket tilbyr gratis norskkurs hver tirsdag fra kl. 18–20. Kurset passer for alle nivåer. Ingen påmelding nødvendig.',
    text: 'Trenger du å melde deg på?',
    options: [
      'Ja, du må ringe',
      'Ja, du må sende e-post',
      'Nei',
      'Ja, du må møte opp dagen før',
    ],
    correct: 2,
  },
  {
    id: 'A2-S1',
    level: 'A2',
    text: '«I går ______ jeg på jobb.»',
    options: ['går', 'gikk', 'gå', 'har gå'],
    correct: 1,
  },
  {
    id: 'A2-S2',
    level: 'A2',
    text: 'Hva er det motsatte av «billig»?',
    options: ['Liten', 'Rask', 'Dyr', 'Ny'],
    correct: 2,
  },
  {
    id: 'A2-S3',
    level: 'A2',
    text: 'Velg den mest naturlige setningen:',
    options: [
      'Jeg liker ikke å stå opp tidlig om morgenen',
      'Jeg liker ikke tidlig om morgenen å stå opp',
      'Tidlig stå opp om morgenen ikke liker jeg',
      'Om morgenen ikke tidlig stå opp liker jeg',
    ],
    correct: 0,
  },

  // ── B1 (6 spørsmål) ──
  {
    id: 'B1-L1',
    level: 'B1',
    passage:
      'En ny rapport viser at stadig flere nordmenn jobber hjemmefra. Ifølge rapporten jobber nesten en tredjedel av alle ansatte minst én dag hjemmefra i uken. Arbeidsgivere peker på økt produktivitet, mens noen ansatte savner det sosiale på arbeidsplassen.',
    text: 'Hva er én ulempe som nevnes?',
    options: [
      'Folk jobber for mye',
      'Produktiviteten synker',
      'Noen savner det sosiale',
      'Rapporten er ikke troverdig',
    ],
    correct: 2,
  },
  {
    id: 'B1-L2',
    level: 'B1',
    passage:
      'Vi viser til din søknad datert 3. mai. Vi har gjennomgått søknaden og ønsker å invitere deg til intervju torsdag 15. mai kl. 13:00. Vennligst bekreft om du kan møte.',
    text: 'Hva må du gjøre?',
    options: [
      'Sende en ny søknad',
      'Bekrefte om du kan komme',
      'Ringe og avlyse',
      'Møte opp mandag',
    ],
    correct: 1,
  },
  {
    id: 'B1-L3',
    level: 'B1',
    passage:
      'Studier viser at barn som leser mye, utvikler bedre ordforråd og skriveferdigheter. Likevel leser færre barn bøker i dag enn for ti år siden. Skjermer og sosiale medier konkurrerer om barns oppmerksomhet. Mange lærere mener skolen bør prioritere lesing mer.',
    text: 'Hva er tekstens hovedbudskap?',
    options: [
      'Barn er flinkere til å skrive enn før',
      'Lesevanene blant barn er blitt dårligere, og det er bekymringsfullt',
      'Sosiale medier er bra for barn',
      'Lærere har for mye å gjøre',
    ],
    correct: 1,
  },
  {
    id: 'B1-S1',
    level: 'B1',
    text: '«Hvis jeg ______ mer tid, ville jeg lært meg å spille gitar.»',
    options: ['har', 'hadde', 'har hatt', 'ville hatt'],
    correct: 1,
  },
  {
    id: 'B1-S2',
    level: 'B1',
    text: 'Hva betyr «å utsette noe»?',
    options: [
      'Å gjøre noe raskt',
      'Å glemme noe',
      'Å flytte noe til et senere tidspunkt',
      'Å avlyse noe permanent',
    ],
    correct: 2,
  },
  {
    id: 'B1-S3',
    level: 'B1',
    text: '«Jeg vil gjerne komme, ______ jeg har en annen avtale den dagen.»',
    options: ['og', 'fordi', 'men', 'når'],
    correct: 2,
  },

  // ── B2 (6 spørsmål) ──
  {
    id: 'B2-L1',
    level: 'B2',
    passage:
      'Debatten om sekstimersdagen har pågått i Norge i flere tiår. Tilhengerne hevder at kortere arbeidstid fører til bedre helse, høyere produktivitet og mer tid til familie. Motstanderne peker på at en generell innføring vil være kostbar for næringslivet og vanskelig å gjennomføre i sektorer med døgnkontinuerlig drift. Forsøkene som er gjennomført, har vist positive resultater, men kritikerne mener disse ikke er representative nok.',
    text: 'Hva er kritikernes innvending?',
    options: [
      'Forsøkene var for dyre',
      'Forsøkene viste negative resultater',
      'Forsøkene er ikke representative nok',
      'Forsøkene ble ikke gjennomført ordentlig',
    ],
    correct: 2,
  },
  {
    id: 'B2-L2',
    level: 'B2',
    passage:
      'Selv om klimaendringene er vitenskapelig veldokumenterte, er det stor uenighet om hvilke tiltak som er mest effektive. Noen økonomer argumenterer for karbonprising som det mest markedseffektive virkemidlet, mens miljøorganisasjoner ofte krever mer direkte regulering og forbud. Politikere må navigere mellom disse posisjonene, samtidig som de tar hensyn til sosiale konsekvenser for dem som rammes hardest av grønne skatter.',
    text: 'Hva er poenget med å nevne sosiale konsekvenser?',
    options: [
      'At klimatiltak alltid er urettferdige',
      'At politikere ikke bryr seg om miljøet',
      'At klimapolitikk må balansere effektivitet og sosial rettferdighet',
      'At karbonprising er det beste alternativet',
    ],
    correct: 2,
  },
  {
    id: 'B2-L3',
    level: 'B2',
    passage:
      'Forskning på tospråklighet har i lengre tid vært preget av en debatt mellom dem som ser morsmålet som en ressurs i andrespråkslæringen, og dem som mener eksponering utelukkende for målspråket gir best resultater. Nyere studier peker imidlertid på at translanguaging – det vil si fleksibel bruk av alle språkressurser – kan fremme dypere forståelse og mer autentisk kommunikasjon.',
    text: 'Hva er «translanguaging»?',
    options: [
      'Oversettelse mellom to språk',
      'Bruk av kun målspråket',
      'Fleksibel bruk av alle språkressurser',
      'En metode for å lære morsmålet',
    ],
    correct: 2,
  },
  {
    id: 'B2-S1',
    level: 'B2',
    text: '«Rapporten ______ av ekspertgruppen i fjor.»',
    options: ['ble skrevet', 'har skrevet', 'er skrivet', 'ble skrive'],
    correct: 0,
  },
  {
    id: 'B2-S2',
    level: 'B2',
    text: 'Hva betyr «å implisere»?',
    options: [
      'Å si noe direkte',
      'Å antyde eller indirekte gi uttrykk for noe',
      'Å motsi noe',
      'Å gjenta noe',
    ],
    correct: 1,
  },
  {
    id: 'B2-S3',
    level: 'B2',
    text: 'Hvilken setning passer i en formell rapport?',
    options: [
      '«Det var jo ganske mange som møtte opp.»',
      '«Folk kom i hopetall, det var kult.»',
      '«Oppmøtet var betydelig høyere enn forventet.»',
      '«Veldig mange dukket opp, noe som var bra.»',
    ],
    correct: 2,
  },
];

export const LEVEL_SECTIONS = [
  { level: 'Grunnopplæring', label: 'Grunnopplæring', color: '#6366f1' },
  { level: 'A1', label: 'A1', color: '#0ea5e9' },
  { level: 'A2', label: 'A2', color: '#10b981' },
  { level: 'B1', label: 'B1', color: '#f59e0b' },
  { level: 'B2', label: 'B2', color: '#ef4444' },
];
