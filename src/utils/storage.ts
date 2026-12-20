import { Difficulty } from '../data/alphabet';

export interface AppSettings {
  childName: string;
  voiceEnabled: boolean;
  sfxEnabled: boolean;
  musicEnabled: boolean;
  speechRate: number;
  quizTimerEnabled: boolean;
  quizTimerSeconds: number;
  autoSpeak: boolean;
  showLowercaseFirst: boolean;
}

export interface DailyChallenge {
  date: string;
  id: string;
  title: string;
  target: number;
  progress: number;
  rewardCoins: number;
  claimed: boolean;
}

export interface ProgressState {
  stars: number;
  coins: number;
  learnedLetters: string[];
  tracedLetters: string[];
  balloonPops: number;
  memoryWins: number;
  bestQuizScore: number;
  totalGamesPlayed: number;
  gameHighScores: Record<string, number>;
  gameStars: Record<string, number>;
  badges: string[];
  dailyChallenge: DailyChallenge;
  settings: AppSettings;
}

const STORAGE_KEY = 'abc_alphabet_learning_games_v1';

const getTodayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

const createDailyChallenge = (): DailyChallenge => {
  const date = getTodayKey();
  const seed = date.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const templates = [
    { id: 'learn_5', title: 'Complete 2 fun alphabet games today', target: 2, rewardCoins: 30 },
    { id: 'play_3', title: 'Finish 3 learning rounds today', target: 3, rewardCoins: 40 },
    { id: 'star_run', title: 'Play 2 rounds to win bonus coins', target: 2, rewardCoins: 35 },
  ];
  const pick = templates[seed % templates.length];
  return {
    date,
    id: pick.id,
    title: pick.title,
    target: pick.target,
    progress: 0,
    rewardCoins: pick.rewardCoins,
    claimed: false,
  };
};

export const DEFAULT_SETTINGS: AppSettings = {
  childName: 'Little Learner',
  voiceEnabled: true,
  sfxEnabled: true,
  musicEnabled: false,
  speechRate: 0.88,
  quizTimerEnabled: false,
  quizTimerSeconds: 15,
  autoSpeak: true,
  showLowercaseFirst: false,
};

export function createInitialProgress(): ProgressState {
  return {
    stars: 0,
    coins: 0,
    learnedLetters: [],
    tracedLetters: [],
    balloonPops: 0,
    memoryWins: 0,
    bestQuizScore: 0,
    totalGamesPlayed: 0,
    gameHighScores: {},
    gameStars: {},
    badges: [],
    dailyChallenge: createDailyChallenge(),
    settings: { ...DEFAULT_SETTINGS },
  };
}

export function loadProgress(): ProgressState {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const base = createInitialProgress();
    const merged: ProgressState = {
      ...base,
      ...parsed,
      learnedLetters: Array.isArray(parsed.learnedLetters) ? parsed.learnedLetters : [],
      tracedLetters: Array.isArray(parsed.tracedLetters) ? parsed.tracedLetters : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      gameHighScores: parsed.gameHighScores && typeof parsed.gameHighScores === 'object' ? parsed.gameHighScores : {},
      gameStars: parsed.gameStars && typeof parsed.gameStars === 'object' ? parsed.gameStars : {},
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings || {}),
      },
      dailyChallenge:
        parsed.dailyChallenge && parsed.dailyChallenge.date === getTodayKey()
          ? parsed.dailyChallenge
          : createDailyChallenge(),
    };
    return merged;
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(state: ProgressState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function evaluateBadges(state: ProgressState): string[] {
  const earned = new Set(state.badges);
  if (state.stars >= 1) earned.add('first_star');
  if (state.learnedLetters.length >= 10) earned.add('abc_explorer');
  if (state.learnedLetters.length >= 26) earned.add('alphabet_master');
  if (state.tracedLetters.length >= 5) earned.add('tracing_artist');
  if (state.memoryWins >= 1) earned.add('memory_wizard');
  if (state.bestQuizScore >= 8) earned.add('quiz_champion');
  if (state.balloonPops >= 15) earned.add('balloon_hero');
  if (state.coins >= 100) earned.add('coin_collector');
  return Array.from(earned);
}

export function getPlayerLevel(stars: number): { level: Difficulty; label: string; nextAt: number; progressPct: number } {
  if (stars >= 10) {
    return { level: 'advanced', label: 'Advanced', nextAt: 30, progressPct: Math.min(100, Math.round((stars / 30) * 100)) };
  }
  if (stars >= 4) {
    return { level: 'intermediate', label: 'Intermediate', nextAt: 10, progressPct: Math.round(((stars - 4) / 6) * 100) };
  }
  return { level: 'beginner', label: 'Beginner', nextAt: 4, progressPct: Math.round((stars / 4) * 100) };
}
