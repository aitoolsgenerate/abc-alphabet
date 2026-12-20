export interface AlphabetItem {
  letter: string;
  lower: string;
  word: string;
  phonetic: string;
  soundHint: string;
  color: string;
  bgLight: string;
  borderColor: string;
  shadowColor: string;
  accent: string;
}

export const ALPHABET_DATA: AlphabetItem[] = [
  { letter: 'A', lower: 'a', word: 'Apple', phonetic: 'ah', soundHint: 'A is for Apple', color: '#EF4444', bgLight: '#FEF2F2', borderColor: '#FCA5A5', shadowColor: '#B91C1C', accent: '#22C55E' },
  { letter: 'B', lower: 'b', word: 'Ball', phonetic: 'buh', soundHint: 'B is for Ball', color: '#2563EB', bgLight: '#EFF6FF', borderColor: '#93C5FD', shadowColor: '#1D4ED8', accent: '#FACC15' },
  { letter: 'C', lower: 'c', word: 'Cat', phonetic: 'kuh', soundHint: 'C is for Cat', color: '#F97316', bgLight: '#FFF7ED', borderColor: '#FDBA74', shadowColor: '#C2410C', accent: '#FACC15' },
  { letter: 'D', lower: 'd', word: 'Dog', phonetic: 'duh', soundHint: 'D is for Dog', color: '#92400E', bgLight: '#FEF3C7', borderColor: '#FCD34D', shadowColor: '#78350F', accent: '#F97316' },
  { letter: 'E', lower: 'e', word: 'Elephant', phonetic: 'eh', soundHint: 'E is for Elephant', color: '#0284C7', bgLight: '#F0F9FF', borderColor: '#7DD3FC', shadowColor: '#0369A1', accent: '#EC4899' },
  { letter: 'F', lower: 'f', word: 'Fish', phonetic: 'fuh', soundHint: 'F is for Fish', color: '#06B6D4', bgLight: '#ECFEFF', borderColor: '#67E8F9', shadowColor: '#0E7490', accent: '#F97316' },
  { letter: 'G', lower: 'g', word: 'Grapes', phonetic: 'guh', soundHint: 'G is for Grapes', color: '#9333EA', bgLight: '#FAF5FF', borderColor: '#D8B4FE', shadowColor: '#6B21A8', accent: '#22C55E' },
  { letter: 'H', lower: 'h', word: 'Horse', phonetic: 'huh', soundHint: 'H is for Horse', color: '#D97706', bgLight: '#FFFBEB', borderColor: '#FCD34D', shadowColor: '#B45309', accent: '#92400E' },
  { letter: 'I', lower: 'i', word: 'Ice Cream', phonetic: 'eye', soundHint: 'I is for Ice Cream', color: '#EC4899', bgLight: '#FDF2F8', borderColor: '#F9A8D4', shadowColor: '#BE185D', accent: '#FBBF24' },
  { letter: 'J', lower: 'j', word: 'Jug', phonetic: 'juh', soundHint: 'J is for Jug', color: '#3B82F6', bgLight: '#EFF6FF', borderColor: '#93C5FD', shadowColor: '#1D4ED8', accent: '#38BDF8' },
  { letter: 'K', lower: 'k', word: 'Kite', phonetic: 'kuh', soundHint: 'K is for Kite', color: '#E11D48', bgLight: '#FFF1F2', borderColor: '#FDA4AF', shadowColor: '#9F1239', accent: '#FACC15' },
  { letter: 'L', lower: 'l', word: 'Lion', phonetic: 'luh', soundHint: 'L is for Lion', color: '#F59E0B', bgLight: '#FFFBEB', borderColor: '#FCD34D', shadowColor: '#B45309', accent: '#EA580C' },
  { letter: 'M', lower: 'm', word: 'Monkey', phonetic: 'muh', soundHint: 'M is for Monkey', color: '#B45309', bgLight: '#FEF3C7', borderColor: '#FCD34D', shadowColor: '#78350F', accent: '#FDE68A' },
  { letter: 'N', lower: 'n', word: 'Nest', phonetic: 'nuh', soundHint: 'N is for Nest', color: '#16A34A', bgLight: '#F0FDF4', borderColor: '#86EFAC', shadowColor: '#15803D', accent: '#0EA5E9' },
  { letter: 'O', lower: 'o', word: 'Orange', phonetic: 'oh', soundHint: 'O is for Orange', color: '#EA580C', bgLight: '#FFF7ED', borderColor: '#FDBA74', shadowColor: '#C2410C', accent: '#22C55E' },
  { letter: 'P', lower: 'p', word: 'Parrot', phonetic: 'puh', soundHint: 'P is for Parrot', color: '#10B981', bgLight: '#ECFDF5', borderColor: '#6EE7B7', shadowColor: '#047857', accent: '#EF4444' },
  { letter: 'Q', lower: 'q', word: 'Queen', phonetic: 'kwuh', soundHint: 'Q is for Queen', color: '#7C3AED', bgLight: '#F5F3FF', borderColor: '#C4B5FD', shadowColor: '#5B21B6', accent: '#FACC15' },
  { letter: 'R', lower: 'r', word: 'Rabbit', phonetic: 'ruh', soundHint: 'R is for Rabbit', color: '#F43F5E', bgLight: '#FFF1F2', borderColor: '#FDA4AF', shadowColor: '#BE123C', accent: '#FBCFE8' },
  { letter: 'S', lower: 's', word: 'Sun', phonetic: 'suh', soundHint: 'S is for Sun', color: '#EAB308', bgLight: '#FEFCE8', borderColor: '#FDE047', shadowColor: '#A16207', accent: '#F97316' },
  { letter: 'T', lower: 't', word: 'Tiger', phonetic: 'tuh', soundHint: 'T is for Tiger', color: '#F97316', bgLight: '#FFF7ED', borderColor: '#FDBA74', shadowColor: '#C2410C', accent: '#1E293B' },
  { letter: 'U', lower: 'u', word: 'Umbrella', phonetic: 'uh', soundHint: 'U is for Umbrella', color: '#8B5CF6', bgLight: '#F5F3FF', borderColor: '#C4B5FD', shadowColor: '#6D28D9', accent: '#EC4899' },
  { letter: 'V', lower: 'v', word: 'Van', phonetic: 'vuh', soundHint: 'V is for Van', color: '#0EA5E9', bgLight: '#F0F9FF', borderColor: '#7DD3FC', shadowColor: '#0369A1', accent: '#FACC15' },
  { letter: 'W', lower: 'w', word: 'Watch', phonetic: 'wuh', soundHint: 'W is for Watch', color: '#14B8A6', bgLight: '#F0FDFA', borderColor: '#5EEAD4', shadowColor: '#0F766E', accent: '#F59E0B' },
  { letter: 'X', lower: 'x', word: 'Xylophone', phonetic: 'zeye', soundHint: 'X is for Xylophone', color: '#EC4899', bgLight: '#FDF2F8', borderColor: '#F9A8D4', shadowColor: '#BE185D', accent: '#3B82F6' },
  { letter: 'Y', lower: 'y', word: 'Yo-yo', phonetic: 'yuh', soundHint: 'Y is for Yo-yo', color: '#D946EF', bgLight: '#FDF4FF', borderColor: '#F0ABFC', shadowColor: '#A21CAF', accent: '#FACC15' },
  { letter: 'Z', lower: 'z', word: 'Zebra', phonetic: 'zuh', soundHint: 'Z is for Zebra', color: '#475569', bgLight: '#F8FAFC', borderColor: '#CBD5E1', shadowColor: '#1E293B', accent: '#38BDF8' },
];

export type GameId =
  | 'home'
  | 'learn'
  | 'tracing'
  | 'matching'
  | 'find'
  | 'missing'
  | 'memory'
  | 'quiz'
  | 'order'
  | 'cases'
  | 'balloon'
  | 'settings';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface GameMeta {
  id: Exclude<GameId, 'home' | 'settings'>;
  title: string;
  shortTitle: string;
  description: string;
  color: string;
  shadow: string;
  bg: string;
  ageHint: string;
}

export const GAMES_META: GameMeta[] = [
  {
    id: 'learn',
    title: 'Learn ABC A to Z',
    shortTitle: 'Learn ABC',
    description: 'Explore all 26 letters with cute pictures, voice, and slideshow.',
    color: '#2563EB',
    shadow: '#1D4ED8',
    bg: '#EFF6FF',
    ageHint: 'Ages 3–6',
  },
  {
    id: 'tracing',
    title: 'Alphabet Tracing',
    shortTitle: 'Tracing',
    description: 'Trace dotted capital and small letters with finger or mouse.',
    color: '#EC4899',
    shadow: '#BE185D',
    bg: '#FDF2F8',
    ageHint: 'Ages 3–7',
  },
  {
    id: 'matching',
    title: 'Match Letters & Pictures',
    shortTitle: 'Matching',
    description: 'Drag or tap letters to pair them with the matching object.',
    color: '#16A34A',
    shadow: '#15803D',
    bg: '#F0FDF4',
    ageHint: 'Ages 3–7',
  },
  {
    id: 'find',
    title: 'Find the Correct Letter',
    shortTitle: 'Find Letters',
    description: 'Listen carefully and pick the starting letter for each picture.',
    color: '#F59E0B',
    shadow: '#B45309',
    bg: '#FFFBEB',
    ageHint: 'Ages 4–7',
  },
  {
    id: 'missing',
    title: 'Missing Alphabet Game',
    shortTitle: 'Missing ABC',
    description: 'Spot the missing letter to complete the alphabet train.',
    color: '#8B5CF6',
    shadow: '#6D28D9',
    bg: '#F5F3FF',
    ageHint: 'Ages 4–8',
  },
  {
    id: 'memory',
    title: 'Alphabet Memory Match',
    shortTitle: 'Memory Game',
    description: 'Flip cards to match capital with small letters or pictures.',
    color: '#06B6D4',
    shadow: '#0E7490',
    bg: '#ECFEFF',
    ageHint: 'Ages 4–8',
  },
  {
    id: 'quiz',
    title: 'Alphabet Quiz',
    shortTitle: 'Quiz',
    description: '10 fun multiple-choice questions to earn shining stars.',
    color: '#E11D48',
    shadow: '#9F1239',
    bg: '#FFF1F2',
    ageHint: 'Ages 5–8',
  },
  {
    id: 'order',
    title: 'Arrange ABC in Order',
    shortTitle: 'ABC Order',
    description: 'Put mixed-up letter blocks back into A to Z order.',
    color: '#F97316',
    shadow: '#C2410C',
    bg: '#FFF7ED',
    ageHint: 'Ages 4–8',
  },
  {
    id: 'cases',
    title: 'Capital & Small Letters',
    shortTitle: 'Capital & Small',
    description: 'Practice uppercase and lowercase pairs and take the test.',
    color: '#10B981',
    shadow: '#047857',
    bg: '#ECFDF5',
    ageHint: 'Ages 4–7',
  },
  {
    id: 'balloon',
    title: 'Alphabet Balloon Pop',
    shortTitle: 'Balloon Pop',
    description: 'Listen for the letter and pop the right floating balloon!',
    color: '#D946EF',
    shadow: '#A21CAF',
    bg: '#FDF4FF',
    ageHint: 'Ages 3–8',
  },
];

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  color: string;
}

export const BADGES_META: BadgeDef[] = [
  { id: 'first_star', title: 'First Star', description: 'Earn your very first star', color: '#F59E0B' },
  { id: 'abc_explorer', title: 'ABC Explorer', description: 'Explore 10 letters in Learn ABC', color: '#2563EB' },
  { id: 'alphabet_master', title: 'Alphabet Master', description: 'Learn all 26 letters A to Z', color: '#9333EA' },
  { id: 'tracing_artist', title: 'Tracing Artist', description: 'Trace 5 different letters', color: '#EC4899' },
  { id: 'memory_wizard', title: 'Memory Wizard', description: 'Complete a Memory Match round', color: '#06B6D4' },
  { id: 'quiz_champion', title: 'Quiz Champion', description: 'Score 8+ on the Alphabet Quiz', color: '#E11D48' },
  { id: 'balloon_hero', title: 'Balloon Hero', description: 'Pop 15 correct balloons', color: '#D946EF' },
  { id: 'coin_collector', title: 'Coin Collector', description: 'Collect 100 golden coins', color: '#EAB308' },
];

export const DIFFICULTY_INFO: Record<Difficulty, { label: string; color: string; bg: string; starsNeeded: number }> = {
  beginner: { label: 'Beginner', color: '#15803D', bg: '#DCFCE7', starsNeeded: 0 },
  intermediate: { label: 'Intermediate', color: '#B45309', bg: '#FEF3C7', starsNeeded: 4 },
  advanced: { label: 'Advanced', color: '#6D28D9', bg: '#EDE9FE', starsNeeded: 10 },
};

export function getLetterItem(letter: string): AlphabetItem {
  const upper = letter.toUpperCase();
  return ALPHABET_DATA.find((item) => item.letter === upper) || ALPHABET_DATA[0];
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
