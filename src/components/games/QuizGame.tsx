import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { ALPHABET_DATA, shuffle } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { AlphabetArt } from '../AlphabetArt';
import { ConfettiBurst, GameHeader, RoundCompleteCard, SpeakButton } from '../SharedUI';

interface QuizGameProps {
  quizTimerEnabled: boolean;
  quizTimerSeconds: number;
  onFinishRound: (gameId: string, stars: number, coins: number, score: number) => void;
  onBack: () => void;
}

interface QuizQuestion {
  prompt: string;
  artLetter?: string;
  displayBig?: string;
  options: string[];
  answer: string;
  type: 'object' | 'order' | 'case';
}

const TOTAL_Q = 10;

function buildQuizQuestions(): QuizQuestion[] {
  const qs: QuizQuestion[] = [];
  const chosenLetters = shuffle(ALPHABET_DATA);

  for (let i = 0; i < TOTAL_Q; i++) {
    const mode = i % 3;
    if (mode === 0) {
      // Starting letter from picture
      const target = chosenLetters[i];
      const distractors = shuffle(ALPHABET_DATA.filter((a) => a.letter !== target.letter))
        .slice(0, 3)
        .map((a) => a.letter);
      qs.push({
        type: 'object',
        prompt: `Which letter starts the word "${target.word}"?`,
        artLetter: target.letter,
        options: shuffle([target.letter, ...distractors]),
        answer: target.letter,
      });
    } else if (mode === 1) {
      // Alphabet order: what comes next?
      const idx = Math.floor(Math.random() * 24);
      const a = ALPHABET_DATA[idx].letter;
      const b = ALPHABET_DATA[idx + 1].letter;
      const next = ALPHABET_DATA[idx + 2].letter;
      const distractors = shuffle(ALPHABET_DATA.map((x) => x.letter).filter((l) => l !== next)).slice(0, 3);
      qs.push({
        type: 'order',
        prompt: `Which letter comes right after ${a}, ${b}?`,
        displayBig: `${a} → ${b} → ?`,
        options: shuffle([next, ...distractors]),
        answer: next,
      });
    } else {
      // Uppercase / lowercase pair
      const target = chosenLetters[i];
      const distractors = shuffle(ALPHABET_DATA.filter((a) => a.letter !== target.letter))
        .slice(0, 3)
        .map((a) => a.lower);
      qs.push({
        type: 'case',
        prompt: `Which small letter matches capital "${target.letter}"?`,
        displayBig: target.letter,
        options: shuffle([target.lower, ...distractors]),
        answer: target.lower,
      });
    }
  }
  return qs;
}

export const QuizGame: React.FC<QuizGameProps> = ({
  quizTimerEnabled,
  quizTimerSeconds,
  onFinishRound,
  onBack,
}) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(quizTimerSeconds);
  const [done, setDone] = useState(false);

  const startQuiz = useCallback(() => {
    const qs = buildQuizQuestions();
    setQuestions(qs);
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setTimeLeft(quizTimerSeconds);
    setDone(false);
    audio.speak(qs[0].prompt);
  }, [quizTimerSeconds]);

  useEffect(() => {
    startQuiz();
  }, [startQuiz]);

  const advance = useCallback(
    (updatedCorrect: number) => {
      if (index + 1 >= TOTAL_Q) {
        const stars = updatedCorrect >= 9 ? 3 : updatedCorrect >= 6 ? 2 : 1;
        const coins = updatedCorrect * 5 + stars * 5;
        setDone(true);
        audio.playSfx('victory');
        onFinishRound('quiz', stars, coins, updatedCorrect);
      } else {
        const nextIdx = index + 1;
        setIndex(nextIdx);
        setSelected(null);
        setTimeLeft(quizTimerSeconds);
        audio.speak(questions[nextIdx].prompt);
      }
    },
    [index, onFinishRound, questions, quizTimerSeconds]
  );

  // Optional countdown timer
  useEffect(() => {
    if (!quizTimerEnabled || done || selected || !questions.length) return;
    if (timeLeft <= 0) {
      setSelected('__TIMEOUT__');
      audio.playSfx('wrong');
      const t = window.setTimeout(() => advance(correctCount), 950);
      return () => window.clearTimeout(t);
    }
    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [quizTimerEnabled, done, selected, timeLeft, questions.length, advance, correctCount]);

  const handleAnswer = (opt: string) => {
    if (selected || !questions[index]) return;
    const q = questions[index];
    setSelected(opt);
    const isRight = opt === q.answer;
    const nextCorrect = isRight ? correctCount + 1 : correctCount;
    if (isRight) {
      setCorrectCount(nextCorrect);
      audio.playSfx('correct');
      audio.speak(`Correct! The answer is ${q.answer}!`);
    } else {
      audio.playSfx('wrong');
      audio.speak(`Good try! The correct answer is ${q.answer}.`);
    }
    window.setTimeout(() => advance(nextCorrect), 1050);
  };

  if (done) {
    const stars = correctCount >= 9 ? 3 : correctCount >= 6 ? 2 : 1;
    const coins = correctCount * 5 + stars * 5;
    return (
      <div className="max-w-4xl mx-auto">
        <ConfettiBurst active />
        <GameHeader title="Alphabet Quiz" accentColor="#E11D48" onBack={onBack} />
        <RoundCompleteCard
          title={correctCount >= 8 ? 'Quiz Superstar!' : 'Awesome Effort!'}
          subtitle={`You answered ${correctCount} out of ${TOTAL_Q} questions correctly!`}
          starsEarned={stars}
          coinsEarned={coins}
          extraStats={[
            { label: 'Score', value: `${correctCount}/${TOTAL_Q}` },
            { label: 'Accuracy', value: `${Math.round((correctCount / TOTAL_Q) * 100)}%` },
          ]}
          onPlayAgain={startQuiz}
          onHome={onBack}
        />
      </div>
    );
  }

  const q = questions[index];
  if (!q) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <GameHeader
        title="Alphabet Quiz"
        subtitle={`Question ${index + 1} of ${TOTAL_Q}`}
        accentColor="#E11D48"
        onBack={onBack}
        rightSlot={
          <>
            {quizTimerEnabled && (
              <div
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl font-display font-bold text-sm tabular-nums ${
                  timeLeft <= 5 ? 'bg-rose-100 text-rose-700' : 'bg-sky-100 text-sky-700'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{timeLeft}s</span>
              </div>
            )}
            <div className="px-3.5 py-1.5 rounded-2xl bg-emerald-100 text-emerald-700 font-display font-bold text-sm tabular-nums">
              {correctCount} Correct
            </div>
          </>
        }
      />

      {/* Progress bar */}
      <div className="h-3.5 rounded-full bg-white border border-rose-200 overflow-hidden mb-5">
        <div
          className="h-full bg-gradient-to-r from-rose-400 to-amber-400 rounded-full transition-all duration-300"
          style={{ width: `${((index + (selected ? 1 : 0)) / TOTAL_Q) * 100}%` }}
        />
      </div>

      <div className="bg-white rounded-[2.25rem] p-6 sm:p-8 border-4 border-rose-200 toy-shadow text-center">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-800">{q.prompt}</h2>

        <div className="my-6 flex flex-col items-center justify-center min-h-[160px]">
          {q.artLetter ? (
            <div className="p-4 rounded-[2rem] bg-rose-50 border-2 border-rose-200">
              <AlphabetArt letter={q.artLetter} className="w-36 h-36" />
            </div>
          ) : (
            <div className="px-8 py-6 rounded-[2rem] bg-rose-50 border-2 border-rose-200 font-display font-bold text-5xl sm:text-6xl text-rose-600 letter-3d">
              {q.displayBig}
            </div>
          )}
          <div className="mt-4">
            <SpeakButton size="sm" label="Read Question" onClick={() => audio.speak(q.prompt)} />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {q.options.map((opt) => {
            const isPicked = selected === opt;
            const isAnswer = opt === q.answer;
            let stateStyle = 'bg-sky-500 text-white hover:bg-sky-600';
            let shadow = '0 6px 0 #0369A1';
            if (selected) {
              if (isAnswer) {
                stateStyle = 'bg-emerald-500 text-white scale-105';
                shadow = '0 6px 0 #047857';
              } else if (isPicked) {
                stateStyle = 'bg-rose-500 text-white animate-wiggle';
                shadow = '0 6px 0 #BE123C';
              } else {
                stateStyle = 'bg-slate-200 text-slate-500 opacity-70';
                shadow = '0 4px 0 #CBD5E1';
              }
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={Boolean(selected)}
                onClick={() => handleAnswer(opt)}
                className={`toy-btn relative h-24 rounded-3xl font-display font-bold text-5xl flex items-center justify-center cursor-pointer transition-all ${stateStyle}`}
                style={{ boxShadow: shadow }}
              >
                {selected && isAnswer && <CheckCircle2 className="w-6 h-6 absolute top-2 right-2" />}
                {selected && isPicked && !isAnswer && <XCircle className="w-6 h-6 absolute top-2 right-2" />}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
