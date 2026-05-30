export type Continent =
  | 'Africa'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'South America'
  | 'Oceania';

export type GameMode = 'capital' | 'flag' | 'map' | 'speed';

export type Screen = 'menu' | 'playing' | 'results';

export type QuestionType = 'capital' | 'reverse-capital' | 'flag' | 'map';

export interface Country {
  id: string;
  name: string;
  capital: string;
  flag: string;
  continent: Continent;
  isoNumeric: string;
  mapEnabled: boolean;
}

export interface QuizOption {
  label: string;
  value: string;
}

export interface Question {
  type: QuestionType;
  prompt: string;
  flag?: string;
  correctAnswer: string;
  options: QuizOption[];
  targetCountry: Country;
}

export interface Answer {
  question: Question;
  selected: string;
  correct: boolean;
  timeMs: number;
}

export interface GameStats {
  totalCorrect: number;
  totalWrong: number;
  highestStreak: number;
  avgTimeMs: number;
  totalScore: number;
}

export interface HighScore {
  mode: GameMode;
  score: number;
  date: string;
}
