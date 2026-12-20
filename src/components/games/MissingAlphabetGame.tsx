import React, { useCallback, useEffect, useState } from 'react';
import { Check, HelpCircle } from 'lucide-react';
import { ALPHABET_DATA, Difficulty, shuffle } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { ConfettiBurst, DifficultyPicker, GameHeader, RoundCompleteCard, SpeakButton } from '../SharedUI';

interface MissingAlphabetGameProps {
  totalStars: number;
  onFinishRound: (gameId: string, stars: number, coins: number, score: number) => void;
  onBack: () => void;
}

interface SequenceRound {
  sequence: string[];
  missingIndices: number[];
  choices: string[];
}

const TOTAL_ROUNDS = 6;

export const MissingAlphabetGame: React.FC<MissingAlphabetGameProps> = ({
  totalStars,
  onFinishRound,
  onBack,
}) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [roundIdx, setRoundIdx] = useState(0);
  const [round, setRound] = useState<SequenceRound | null>(null);
  const [filled, setFilled] = useState<Record<number, string>>({});
  const [wrongChoice, setWrongChoice] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);

  const buildRound = useCallback((diff: Difficulty): SequenceRound => {
    const len = diff === 'beginner' ? 5 : diff === 'intermediate' ? 6 : 7;
    const maxStart = ALPHABET_DATA.length - len;
    const start = diff === 'beginner' ? Math.floor(Math.random() * 10) : Math.floor(Math.random() * (maxStart + 1));
    const useLower = diff === 'advanced' && Math.random() > 0.4;
    const sequence = ALPHABET_DATA.slice(start, start + len).map((a) => (useLower ? a.lower : a.letter));

    const missingCount = diff === 'beginner' ? 1 : 2;
    const candidateIdx = shuffle(Array.from({ length: len }, (_, i) => i)).slice(0, missingCount).sort((a, b) => a - b);
    const needed = candidateIdx.map((i) => sequence[i]);
    const distractorPool = ALPHABET_DATA.map((a) => (useLower ? a.lower : a.letter)).filter((l) => !needed.includes(l));
    const choices = shuffle([...needed, ...shuffle(distractorPool).slice(0, 4 - needed.length + 2)]);

    return { sequence, missingIndices: candidateIdx, choices };
  }, []);

  const resetGame = useCallback(
    (diff: Difficulty) => {
      const first = buildRound(diff);
      setRoundIdx(0);
      setRound(first);
      setFilled({});
      setWrongChoice(null);
      setMistakes(0);
      setDone(false);
      audio.speak('Fill in the missing letter to complete the alphabet train!');
    },
    [buildRound]
  );

  useEffect(() => {
    resetGame(difficulty);
  }, [difficulty, resetGame]);

  const activeMissingSlot = round?.missingIndices.find((idx) => !filled[idx]);

  const handlePickLetter = (letter: string) => {
    if (!round || activeMissingSlot === undefined) return;
    const expected = round.sequence[activeMissingSlot];
    if (letter === expected) {
      const nextFilled = { ...filled, [activeMissingSlot]: letter };
      setFilled(nextFilled);
      setWrongChoice(null);
      audio.playSfx('correct');
      audio.speak(letter);

      const allDone = round.missingIndices.every((idx) => Boolean(nextFilled[idx]));
      if (allDone) {
        window.setTimeout(() => {
          audio.speak(round.sequence.join(', '), { rate: 0.95 });
        }, 250);
        window.setTimeout(() => {
          if (roundIdx + 1 >= TOTAL_ROUNDS) {
            const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
            const coins = stars * 10 + 10;
            setDone(true);
            audio.playSfx('victory');
            onFinishRound('missing', stars, coins, TOTAL_ROUNDS * 10);
          } else {
            setRoundIdx((r) => r + 1);
            setRound(buildRound(difficulty));
            setFilled({});
          }
        }, 1200);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongChoice(letter);
      audio.playSfx('wrong');
      audio.speak(`Try again! Look at the letters next to the blank space.`);
      window.setTimeout(() => setWrongChoice(null), 480);
    }
  };

  if (done) {
    const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    return (
      <div className="max-w-4xl mx-auto">
        <ConfettiBurst active />
        <GameHeader title="Missing Alphabet Game" accentColor="#8B5CF6" onBack={onBack} />
        <RoundCompleteCard
          title="Alphabet Train Complete!"
          subtitle="Every missing letter is right back in place!"
          starsEarned={stars}
          coinsEarned={stars * 10 + 10}
          extraStats={[{ label: 'Mistakes', value: String(mistakes) }]}
          onPlayAgain={() => resetGame(difficulty)}
          onHome={onBack}
        />
      </div>
    );
  }

  if (!round) return null;

  return (
    <div className="max-w-5xl mx-auto">
      <GameHeader
        title="Missing Alphabet Game"
        subtitle={`Train ${roundIdx + 1} of ${TOTAL_ROUNDS}`}
        accentColor="#8B5CF6"
        onBack={onBack}
        rightSlot={
          <>
            <DifficultyPicker value={difficulty} onChange={setDifficulty} totalStars={totalStars} />
            <SpeakButton
              size="sm"
              label="Read Row"
              onClick={() => {
                const spoken = round.sequence
                  .map((l, idx) => (round.missingIndices.includes(idx) && !filled[idx] ? 'blank' : l))
                  .join(', ');
                audio.speak(spoken, { rate: 0.85 });
              }}
            />
          </>
        }
      />

      <div className="bg-white rounded-[2.25rem] p-6 sm:p-8 border-4 border-violet-200 toy-shadow">
        <h2 className="text-center font-display font-bold text-2xl sm:text-3xl text-slate-800 mb-6">
          Which letter goes in the empty box?
        </h2>

        {/* Alphabet Train Cars */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8">
          {round.sequence.map((ch, idx) => {
            const isMissing = round.missingIndices.includes(idx);
            const value = filled[idx];
            const isCurrentTarget = idx === activeMissingSlot;
            const info = ALPHABET_DATA.find((a) => a.letter === ch.toUpperCase()) || ALPHABET_DATA[0];

            return (
              <div
                key={idx}
                className={`relative w-16 h-20 sm:w-22 sm:h-24 rounded-3xl flex items-center justify-center font-display font-bold text-4xl sm:text-5xl transition-all ${
                  isMissing && !value
                    ? isCurrentTarget
                      ? 'bg-amber-50 border-4 border-dashed border-amber-500 text-amber-500 scale-105'
                      : 'bg-slate-50 border-4 border-dashed border-slate-300 text-slate-300'
                    : isMissing && value
                    ? 'bg-emerald-500 text-white animate-pop-in'
                    : 'text-white'
                }`}
                style={
                  isMissing && !value
                    ? undefined
                    : isMissing && value
                    ? { boxShadow: '0 6px 0 #047857' }
                    : { backgroundColor: info.color, boxShadow: `0 6px 0 ${info.shadowColor}` }
                }
              >
                {isMissing && !value ? (
                  <HelpCircle className="w-8 h-8 sm:w-10 sm:h-10" />
                ) : (
                  <>
                    <span className="letter-3d-white">{value || ch}</span>
                    {isMissing && value && (
                      <Check className="w-5 h-5 absolute top-1.5 right-1.5 text-white" />
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Answer Choices */}
        <div className="text-center text-sm font-display font-bold text-slate-500 mb-3">
          Tap the missing letter:
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {round.choices.map((ch) => {
            const isWrong = wrongChoice === ch;
            return (
              <button
                key={ch}
                type="button"
                onClick={() => handlePickLetter(ch)}
                className={`toy-btn w-18 h-18 sm:w-20 sm:h-20 rounded-3xl font-display font-bold text-4xl cursor-pointer transition-all ${
                  isWrong
                    ? 'bg-rose-500 text-white animate-wiggle'
                    : 'bg-violet-500 text-white hover:bg-violet-600'
                }`}
                style={{ boxShadow: isWrong ? '0 5px 0 #BE123C' : '0 5px 0 #6D28D9' }}
              >
                {ch}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
