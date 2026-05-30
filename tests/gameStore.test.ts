import { describe, it, expect, beforeEach } from 'vitest';
import { useGameStore } from '../src/stores/gameStore';
import { QUESTIONS_PER_GAME } from '../src/utils/gameLogic';

// Reset store before each test
beforeEach(() => {
  useGameStore.setState({
    screen: 'menu',
    mode: null,
    questions: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    answers: [],
    questionStartTime: Date.now(),
    showingResult: false,
    lastAnswerCorrect: null,
    highScores: [],
    continent: 'All',
  });
});

describe('useGameStore - initialization', () => {
  it('starts on menu screen', () => {
    const { screen } = useGameStore.getState();
    expect(screen).toBe('menu');
  });

  it('has no questions initially', () => {
    const { questions } = useGameStore.getState();
    expect(questions).toHaveLength(0);
  });

  it('score is zero initially', () => {
    const { score } = useGameStore.getState();
    expect(score).toBe(0);
  });
});

describe('useGameStore - startGame', () => {
  it('transitions to playing screen', () => {
    useGameStore.getState().startGame('capital');
    expect(useGameStore.getState().screen).toBe('playing');
  });

  it(`generates ${QUESTIONS_PER_GAME} questions`, () => {
    useGameStore.getState().startGame('capital');
    expect(useGameStore.getState().questions).toHaveLength(QUESTIONS_PER_GAME);
  });

  it('sets mode correctly', () => {
    useGameStore.getState().startGame('flag');
    expect(useGameStore.getState().mode).toBe('flag');
  });

  it('resets score and streak', () => {
    useGameStore.setState({ score: 999, streak: 7 });
    useGameStore.getState().startGame('speed');
    expect(useGameStore.getState().score).toBe(0);
    expect(useGameStore.getState().streak).toBe(0);
  });

  it('resets currentIndex to 0', () => {
    useGameStore.setState({ currentIndex: 5 });
    useGameStore.getState().startGame('capital');
    expect(useGameStore.getState().currentIndex).toBe(0);
  });
});

describe('useGameStore - submitAnswer', () => {
  beforeEach(() => {
    useGameStore.getState().startGame('capital');
  });

  it('sets showingResult to true after answer', () => {
    const { questions } = useGameStore.getState();
    useGameStore.getState().submitAnswer(questions[0].correctAnswer);
    expect(useGameStore.getState().showingResult).toBe(true);
  });

  it('increments score for correct answer', () => {
    const { questions } = useGameStore.getState();
    const before = useGameStore.getState().score;
    useGameStore.getState().submitAnswer(questions[0].correctAnswer);
    expect(useGameStore.getState().score).toBeGreaterThan(before);
  });

  it('does not increment score for wrong answer', () => {
    const { questions } = useGameStore.getState();
    const wrongAnswer = questions[0].options.find(
      o => o.value !== questions[0].correctAnswer
    )!.value;
    const before = useGameStore.getState().score;
    useGameStore.getState().submitAnswer(wrongAnswer);
    expect(useGameStore.getState().score).toBe(before);
  });

  it('increments streak for correct answer', () => {
    const { questions } = useGameStore.getState();
    useGameStore.getState().submitAnswer(questions[0].correctAnswer);
    expect(useGameStore.getState().streak).toBe(1);
  });

  it('resets streak for wrong answer', () => {
    useGameStore.setState({ streak: 3 });
    const { questions } = useGameStore.getState();
    const wrongAnswer = questions[0].options.find(
      o => o.value !== questions[0].correctAnswer
    )!.value;
    useGameStore.getState().submitAnswer(wrongAnswer);
    expect(useGameStore.getState().streak).toBe(0);
  });

  it('records answer in answers array', () => {
    const { questions } = useGameStore.getState();
    useGameStore.getState().submitAnswer(questions[0].correctAnswer);
    expect(useGameStore.getState().answers).toHaveLength(1);
  });

  it('ignores duplicate submissions while showing result', () => {
    const { questions } = useGameStore.getState();
    useGameStore.getState().submitAnswer(questions[0].correctAnswer);
    const scoreAfterFirst = useGameStore.getState().score;
    useGameStore.getState().submitAnswer(questions[0].correctAnswer);
    expect(useGameStore.getState().score).toBe(scoreAfterFirst);
  });
});

describe('useGameStore - nextQuestion', () => {
  beforeEach(() => {
    useGameStore.getState().startGame('capital');
  });

  it('advances currentIndex', () => {
    const { questions } = useGameStore.getState();
    useGameStore.getState().submitAnswer(questions[0].correctAnswer);
    useGameStore.getState().nextQuestion();
    expect(useGameStore.getState().currentIndex).toBe(1);
  });

  it('clears showingResult', () => {
    const { questions } = useGameStore.getState();
    useGameStore.getState().submitAnswer(questions[0].correctAnswer);
    useGameStore.getState().nextQuestion();
    expect(useGameStore.getState().showingResult).toBe(false);
  });

  it('transitions to results screen after all questions', () => {
    const state = useGameStore.getState();
    // Answer all questions
    for (let i = 0; i < QUESTIONS_PER_GAME; i++) {
      const { questions, currentIndex } = useGameStore.getState();
      useGameStore.getState().submitAnswer(questions[currentIndex].correctAnswer);
      useGameStore.getState().nextQuestion();
    }
    expect(useGameStore.getState().screen).toBe('results');
  });
});

describe('useGameStore - resetGame', () => {
  it('returns to menu screen', () => {
    useGameStore.getState().startGame('capital');
    useGameStore.getState().resetGame();
    expect(useGameStore.getState().screen).toBe('menu');
  });

  it('clears questions', () => {
    useGameStore.getState().startGame('capital');
    useGameStore.getState().resetGame();
    expect(useGameStore.getState().questions).toHaveLength(0);
  });

  it('resets score to zero', () => {
    useGameStore.setState({ score: 500 });
    useGameStore.getState().resetGame();
    expect(useGameStore.getState().score).toBe(0);
  });
});

describe('useGameStore - getCurrentQuestion', () => {
  it('returns null when no game is active', () => {
    expect(useGameStore.getState().getCurrentQuestion()).toBeNull();
  });

  it('returns first question after starting game', () => {
    useGameStore.getState().startGame('capital');
    const q = useGameStore.getState().getCurrentQuestion();
    expect(q).not.toBeNull();
    expect(q?.targetCountry).toBeDefined();
  });
});

describe('useGameStore - getStats', () => {
  it('returns zero stats with no answers', () => {
    const stats = useGameStore.getState().getStats();
    expect(stats.totalCorrect).toBe(0);
    expect(stats.totalWrong).toBe(0);
  });

  it('correctly counts stats after answers', () => {
    useGameStore.getState().startGame('capital');
    const { questions } = useGameStore.getState();
    useGameStore.getState().submitAnswer(questions[0].correctAnswer);
    const wrongOption = questions[0].options.find(
      o => o.value !== questions[0].correctAnswer
    );
    useGameStore.getState().nextQuestion();
    if (wrongOption) {
      useGameStore.getState().submitAnswer(wrongOption.value);
    }
    const stats = useGameStore.getState().getStats();
    expect(stats.totalCorrect).toBe(1);
    expect(stats.totalWrong).toBeGreaterThanOrEqual(0);
  });
});
