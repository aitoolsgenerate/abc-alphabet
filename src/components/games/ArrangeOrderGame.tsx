import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { ALPHABET_DATA, Difficulty, getLetterItem, shuffle } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { ConfettiBurst, DifficultyPicker, GameHeader, RoundCompleteCard, SpeakButton } from '../SharedUI';

interface ArrangeOrderGameProps {
  totalStars: number;
  onFinishRound: (gameId: string, stars: number, coins: number, score: number) => void;
  onBack: () => void;
}

const LEN_BY_DIFF: Record<Difficulty, number> = {
  beginner: 4,
  intermediate: 6,
  advanced: 8,
};

export const ArrangeOrderGame: React.FC<ArrangeOrderGameProps> = ({
  totalStars,
  onFinishRound,
  onBack,
}) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [targetOrder, setTargetOrder] = useState<string[]>([]);
  const [tiles, setTiles] = useState<string[]>([]);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [levelRound, setLevelRound] = useState(1);
  const [mistakes, setMistakes] = useState(0);
  const [wonRound, setWonRound] = useState(false);
  const [allDone, setAllDone] = useState(false);

  const TOTAL_ROUNDS = 3;

  const setupRound = useCallback((diff: Difficulty, roundNum = 1) => {
    const len = LEN_BY_DIFF[diff];
    const start =
      diff === 'beginner'
        ? Math.floor(Math.random() * 8)
        : Math.floor(Math.random() * (ALPHABET_DATA.length - len + 1));
    const ordered = ALPHABET_DATA.slice(start, start + len).map((a) => a.letter);
    let mixed = shuffle(ordered);
    // Guarantee it's not already solved
    if (mixed.every((ch, i) => ch === ordered[i])) {
      mixed = [...mixed].reverse();
    }
    setTargetOrder(ordered);
    setTiles(mixed);
    setDragIdx(null);
    setSelectedIdx(null);
    setWonRound(false);
    setLevelRound(roundNum);
  }, []);

  useEffect(() => {
    setMistakes(0);
    setAllDone(false);
    setupRound(difficulty, 1);
  }, [difficulty, setupRound]);

  const swapPositions = (a: number, b: number) => {
    if (a === b || wonRound) return;
    const copy = [...tiles];
    [copy[a], copy[b]] = [copy[b], copy[a]];
    setTiles(copy);
    setSelectedIdx(null);
    audio.playSfx('click');

    if (copy.every((ch, i) => ch === targetOrder[i])) {
      setWonRound(true);
      audio.playSfx('correct');
      audio.speak(`Hooray! ${copy.join(', ')}! That's in perfect order!`);
    }
  };

  const checkOrder = () => {
    if (tiles.every((ch, i) => ch === targetOrder[i])) {
      setWonRound(true);
      audio.playSfx('correct');
      audio.speak(`Great job! ${tiles.join(', ')}!`);
    } else {
      setMistakes((m) => m + 1);
      audio.playSfx('wrong');
      audio.speak(`Almost! Keep swapping the blocks until they go from ${targetOrder[0]} to ${targetOrder[targetOrder.length - 1]}.`);
    }
  };

  const handleNextRound = () => {
    if (levelRound >= TOTAL_ROUNDS) {
      const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      const coins = stars * 12 + LEN_BY_DIFF[difficulty] * 2;
      setAllDone(true);
      audio.playSfx('victory');
      onFinishRound('order', stars, coins, TOTAL_ROUNDS * 15);
    } else {
      setupRound(difficulty, levelRound + 1);
    }
  };

  if (allDone) {
    const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    return (
      <div className="max-w-4xl mx-auto">
        <ConfettiBurst active />
        <GameHeader title="Arrange ABC in Order" accentColor="#F97316" onBack={onBack} />
        <RoundCompleteCard
          title="Order Master!"
          subtitle="You put every alphabet sequence in perfect A to Z order!"
          starsEarned={stars}
          coinsEarned={stars * 12 + LEN_BY_DIFF[difficulty] * 2}
          onPlayAgain={() => {
            setMistakes(0);
            setAllDone(false);
            setupRound(difficulty, 1);
          }}
          onHome={onBack}
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <ConfettiBurst active={wonRound} />
      <GameHeader
        title="Arrange ABC in Order"
        subtitle={`Round ${levelRound} of ${TOTAL_ROUNDS} · Put from ${targetOrder[0]} to ${targetOrder[targetOrder.length - 1]}`}
        accentColor="#F97316"
        onBack={onBack}
        rightSlot={
          <>
            <DifficultyPicker value={difficulty} onChange={setDifficulty} totalStars={totalStars} />
            <SpeakButton
              size="sm"
              label="Hint"
              onClick={() =>
                audio.speak(`Arrange the letters from ${targetOrder[0]} to ${targetOrder[targetOrder.length - 1]}.`)
              }
            />
          </>
        }
      />

      <div className="bg-white rounded-[2.25rem] p-6 sm:p-8 border-4 border-orange-200 toy-shadow text-center">
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-800">
          {wonRound ? 'Perfect ABC Order!' : 'Drag or tap two blocks to swap them!'}
        </h2>
        <p className="text-sm font-bold text-slate-500 mt-1 mb-7">
          Arrange from{' '}
          <span className="text-orange-600">{targetOrder[0]}</span> to{' '}
          <span className="text-orange-600">{targetOrder[targetOrder.length - 1]}</span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8">
          {tiles.map((ch, idx) => {
            const item = getLetterItem(ch);
            const inRightSpot = ch === targetOrder[idx];
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={`${ch}-${idx}`}
                type="button"
                draggable={!wonRound}
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIdx !== null) swapPositions(dragIdx, idx);
                  setDragIdx(null);
                }}
                onClick={() => {
                  if (wonRound) return;
                  audio.speak(ch);
                  if (selectedIdx === null) {
                    setSelectedIdx(idx);
                    audio.playSfx('click');
                  } else if (selectedIdx === idx) {
                    setSelectedIdx(null);
                  } else {
                    swapPositions(selectedIdx, idx);
                  }
                }}
                className={`toy-btn relative w-18 h-22 sm:w-22 sm:h-26 rounded-3xl flex flex-col items-center justify-center font-display font-bold text-4xl sm:text-5xl text-white select-none cursor-grab active:cursor-grabbing ${
                  isSelected ? 'ring-4 ring-amber-300 scale-110 z-10' : ''
                } ${wonRound ? 'scale-105' : ''}`}
                style={{
                  backgroundColor: wonRound || inRightSpot ? '#16A34A' : item.color,
                  boxShadow: wonRound || inRightSpot ? '0 6px 0 #15803D' : `0 6px 0 ${item.shadowColor}`,
                }}
              >
                <span className="letter-3d-white">{ch}</span>
                {inRightSpot && (
                  <CheckCircle2 className="w-5 h-5 absolute top-1.5 right-1.5 text-white" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {wonRound ? (
            <button
              type="button"
              onClick={handleNextRound}
              className="toy-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 text-white font-display font-bold text-lg cursor-pointer"
              style={{ boxShadow: '0 5px 0 #047857' }}
            >
              <span>{levelRound >= TOTAL_ROUNDS ? 'See Rewards' : 'Next Round'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={checkOrder}
                className="toy-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-orange-500 text-white font-display font-bold text-base cursor-pointer"
                style={{ boxShadow: '0 5px 0 #C2410C' }}
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Check Order</span>
              </button>
              <button
                type="button"
                onClick={() => setupRound(difficulty, levelRound)}
                className="toy-btn inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl bg-slate-100 text-slate-700 font-display font-bold text-base cursor-pointer"
                style={{ boxShadow: '0 4px 0 #CBD5E1' }}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Shuffle</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
