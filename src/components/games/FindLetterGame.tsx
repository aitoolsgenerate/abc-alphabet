import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Flame } from 'lucide-react';
import { ALPHABET_DATA, AlphabetItem, Difficulty, shuffle } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { AlphabetArt } from '../AlphabetArt';
import { ConfettiBurst, DifficultyPicker, GameHeader, RoundCompleteCard, SpeakButton } from '../SharedUI';

interface FindLetterGameProps {
  totalStars: number;
  onFinishRound: (gameId: string, stars: number, coins: number, score: number) => void;
  onBack: () => void;
}

const TOTAL_QUESTIONS = 8;

export const FindLetterGame: React.FC<FindLetterGameProps> = ({
  totalStars,
  onFinishRound,
  onBack,
}) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [questions, setQuestions] = useState<AlphabetItem[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [options, setOptions] = useState<AlphabetItem[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [wrongPick, setWrongPick] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const current = questions[qIndex];

  const makeOptions = (target: AlphabetItem) => {
    const distractors = shuffle(ALPHABET_DATA.filter((a) => a.letter !== target.letter)).slice(0, 3);
    return shuffle([target, ...distractors]);
  };

  const startRound = useCallback((diff: Difficulty) => {
    const pool = diff === 'beginner' ? ALPHABET_DATA.slice(0, 14) : ALPHABET_DATA;
    const pickedQs = shuffle(pool).slice(0, TOTAL_QUESTIONS);
    setQuestions(pickedQs);
    setQIndex(0);
    setOptions(makeOptions(pickedQs[0]));
    setScore(0);
    setStreak(0);
    setPicked(null);
    setWrongPick(null);
    setDone(false);
    audio.speak(`Which letter does ${pickedQs[0].word} start with?`);
  }, []);

  useEffect(() => {
    startRound(difficulty);
  }, [difficulty, startRound]);

  const handleChoose = (choice: AlphabetItem) => {
    if (!current || picked) return;
    if (choice.letter === current.letter) {
      const bonus = streak >= 2 ? 5 : 0;
      const newScore = score + 10 + bonus;
      setScore(newScore);
      setStreak((s) => s + 1);
      setPicked(choice.letter);
      setWrongPick(null);
      audio.playSfx('correct');
      audio.speak(`Yes! ${current.word} starts with ${current.letter}!`);

      window.setTimeout(() => {
        if (qIndex + 1 >= TOTAL_QUESTIONS) {
          const stars = newScore >= 70 ? 3 : newScore >= 45 ? 2 : 1;
          setDone(true);
          audio.playSfx('victory');
          onFinishRound('find', stars, Math.round(newScore / 2) + stars * 5, newScore);
        } else {
          const nextIdx = qIndex + 1;
          setQIndex(nextIdx);
          setOptions(makeOptions(questions[nextIdx]));
          setPicked(null);
          audio.speak(`Which letter does ${questions[nextIdx].word} start with?`);
        }
      }, 950);
    } else {
      setStreak(0);
      setWrongPick(choice.letter);
      audio.playSfx('wrong');
      audio.speak(`Not quite! Listen again. Which letter does ${current.word} start with?`);
      window.setTimeout(() => setWrongPick(null), 500);
    }
  };

  if (done) {
    const stars = score >= 70 ? 3 : score >= 45 ? 2 : 1;
    const coins = Math.round(score / 2) + stars * 5;
    return (
      <div className="max-w-4xl mx-auto">
        <ConfettiBurst active />
        <GameHeader title="Find the Correct Letter" accentColor="#F59E0B" onBack={onBack} />
        <RoundCompleteCard
          title="Letter Detective!"
          subtitle="You found the starting letters like a pro!"
          starsEarned={stars}
          coinsEarned={coins}
          extraStats={[{ label: 'Score', value: `${score} pts` }]}
          onPlayAgain={() => startRound(difficulty)}
          onHome={onBack}
        />
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <GameHeader
        title="Find the Correct Letter"
        subtitle={`Question ${qIndex + 1} of ${TOTAL_QUESTIONS}`}
        accentColor="#F59E0B"
        onBack={onBack}
        rightSlot={
          <>
            <DifficultyPicker value={difficulty} onChange={setDifficulty} totalStars={totalStars} />
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-100 text-amber-800 font-display font-bold text-sm tabular-nums">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>{score} pts</span>
            </div>
          </>
        }
      />

      <div className="bg-white rounded-[2.25rem] p-6 sm:p-8 border-4 border-amber-200 toy-shadow text-center">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-800">
          Which letter does <span style={{ color: current.color }}>{current.word}</span> start with?
        </h2>

        <div className="my-5 flex flex-col items-center justify-center">
          <div className="p-5 rounded-[2rem] bg-amber-50 border-2 border-amber-200 animate-float-gentle">
            <AlphabetArt letter={current.letter} className="w-36 h-36 sm:w-44 sm:h-44" />
          </div>
          <div className="mt-4">
            <SpeakButton
              label="Ask Again"
              onClick={() => audio.speak(`Which letter does ${current.word} start with?`)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          {options.map((opt) => {
            const isCorrect = picked === opt.letter;
            const isWrong = wrongPick === opt.letter;
            const displayLabel =
              difficulty === 'beginner'
                ? opt.letter
                : difficulty === 'intermediate'
                ? `${opt.letter}${opt.lower}`
                : opt.lower;

            return (
              <button
                key={opt.letter}
                type="button"
                onClick={() => handleChoose(opt)}
                className={`toy-btn relative h-24 sm:h-28 rounded-3xl font-display font-bold text-5xl text-white flex items-center justify-center cursor-pointer ${
                  isCorrect
                    ? 'bg-emerald-500 scale-105 ring-4 ring-emerald-200'
                    : isWrong
                    ? 'animate-wiggle bg-rose-500'
                    : ''
                }`}
                style={
                  isCorrect
                    ? { boxShadow: '0 6px 0 #047857' }
                    : isWrong
                    ? { boxShadow: '0 6px 0 #BE123C' }
                    : { backgroundColor: opt.color, boxShadow: `0 6px 0 ${opt.shadowColor}` }
                }
              >
                {isCorrect && <CheckCircle2 className="w-7 h-7 absolute top-2 right-2 text-white" />}
                <span className="letter-3d-white">{displayLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
