import React, { useCallback, useEffect, useState } from 'react';
import { Clock, RotateCcw, Star } from 'lucide-react';
import { ALPHABET_DATA, Difficulty, shuffle } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { AlphabetArt } from '../AlphabetArt';
import { ConfettiBurst, DifficultyPicker, GameHeader, RoundCompleteCard } from '../SharedUI';

interface MemoryGameProps {
  totalStars: number;
  onFinishRound: (gameId: string, stars: number, coins: number, score: number) => void;
  onBack: () => void;
}

type MemoryMode = 'cases' | 'pictures';

interface MemoryCard {
  uid: string;
  pairId: string;
  kind: 'upper' | 'lower' | 'picture';
  label: string;
  color: string;
  shadowColor: string;
}

const PAIRS_BY_DIFF: Record<Difficulty, number> = {
  beginner: 4,
  intermediate: 6,
  advanced: 8,
};

export const MemoryGame: React.FC<MemoryGameProps> = ({
  totalStars,
  onFinishRound,
  onBack,
}) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [mode, setMode] = useState<MemoryMode>('cases');
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [score, setScore] = useState(0);
  const [locked, setLocked] = useState(false);
  const [done, setDone] = useState(false);

  const setupBoard = useCallback((diff: Difficulty, gameMode: MemoryMode) => {
    const pairCount = PAIRS_BY_DIFF[diff];
    const chosen = shuffle(ALPHABET_DATA).slice(0, pairCount);
    const deck: MemoryCard[] = [];
    chosen.forEach((item) => {
      deck.push({
        uid: `${item.letter}-u`,
        pairId: item.letter,
        kind: 'upper',
        label: item.letter,
        color: item.color,
        shadowColor: item.shadowColor,
      });
      deck.push({
        uid: `${item.letter}-b`,
        pairId: item.letter,
        kind: gameMode === 'cases' ? 'lower' : 'picture',
        label: gameMode === 'cases' ? item.lower : item.word,
        color: gameMode === 'cases' ? item.accent : item.color,
        shadowColor: item.shadowColor,
      });
    });
    setCards(shuffle(deck));
    setFlippedIds([]);
    setMatchedPairs([]);
    setMoves(0);
    setSeconds(0);
    setScore(0);
    setLocked(false);
    setDone(false);
  }, []);

  useEffect(() => {
    setupBoard(difficulty, mode);
  }, [difficulty, mode, setupBoard]);

  useEffect(() => {
    if (done) return;
    const id = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [done]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const handleFlip = (card: MemoryCard) => {
    if (locked || done) return;
    if (flippedIds.includes(card.uid) || matchedPairs.includes(card.pairId)) return;

    audio.playSfx('flip');
    if (card.kind === 'picture') {
      audio.speak(card.label);
    } else {
      audio.speak(card.label);
    }

    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const first = cards.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pairId === card.pairId) {
        const nextMatched = [...matchedPairs, card.pairId];
        const nextScore = score + 20;
        window.setTimeout(() => {
          setMatchedPairs(nextMatched);
          setScore(nextScore);
          setFlippedIds([]);
          setLocked(false);
          audio.playSfx('correct');

          if (nextMatched.length === PAIRS_BY_DIFF[difficulty]) {
            const targetMoves = PAIRS_BY_DIFF[difficulty] + 4;
            const stars = moves + 1 <= targetMoves ? 3 : moves + 1 <= targetMoves + 4 ? 2 : 1;
            const coins = stars * 10 + PAIRS_BY_DIFF[difficulty] * 2;
            setDone(true);
            audio.playSfx('victory');
            onFinishRound('memory', stars, coins, nextScore);
          }
        }, 420);
      } else {
        window.setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
          audio.playSfx('wrong');
        }, 850);
      }
    }
  };

  if (done) {
    const targetMoves = PAIRS_BY_DIFF[difficulty] + 4;
    const stars = moves <= targetMoves ? 3 : moves <= targetMoves + 4 ? 2 : 1;
    const coins = stars * 10 + PAIRS_BY_DIFF[difficulty] * 2;
    return (
      <div className="max-w-4xl mx-auto">
        <ConfettiBurst active />
        <GameHeader title="Alphabet Memory Match" accentColor="#06B6D4" onBack={onBack} />
        <RoundCompleteCard
          title="Memory Champion!"
          subtitle={`You matched every pair in ${moves} moves!`}
          starsEarned={stars}
          coinsEarned={coins}
          extraStats={[
            { label: 'Time', value: formatTime(seconds) },
            { label: 'Moves', value: String(moves) },
          ]}
          onPlayAgain={() => setupBoard(difficulty, mode)}
          onHome={onBack}
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <GameHeader
        title="Alphabet Memory Match"
        subtitle="Flip cards to find matching pairs"
        accentColor="#06B6D4"
        onBack={onBack}
        rightSlot={
          <>
            <div className="inline-flex p-1 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <button
                type="button"
                onClick={() => {
                  audio.playSfx('click');
                  setMode('cases');
                }}
                className={`px-3 py-1.5 rounded-xl font-display font-bold text-xs sm:text-sm cursor-pointer ${
                  mode === 'cases' ? 'bg-cyan-500 text-white' : 'text-slate-600'
                }`}
              >
                A ↔ a
              </button>
              <button
                type="button"
                onClick={() => {
                  audio.playSfx('click');
                  setMode('pictures');
                }}
                className={`px-3 py-1.5 rounded-xl font-display font-bold text-xs sm:text-sm cursor-pointer ${
                  mode === 'pictures' ? 'bg-cyan-500 text-white' : 'text-slate-600'
                }`}
              >
                A ↔ Picture
              </button>
            </div>
            <DifficultyPicker value={difficulty} onChange={setDifficulty} totalStars={totalStars} />
          </>
        }
      />

      {/* Stats Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 bg-white rounded-2xl px-5 py-3 border border-cyan-200 shadow-sm">
        <div className="flex flex-wrap items-center gap-5 font-display font-bold text-slate-700 text-sm sm:text-base tabular-nums">
          <span>Moves: {moves}</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-cyan-500" />
            {formatTime(seconds)}
          </span>
          <span className="text-emerald-600">
            Pairs: {matchedPairs.length}/{PAIRS_BY_DIFF[difficulty]}
          </span>
          <span className="text-amber-600">Score: {score}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            audio.playSfx('click');
            setupBoard(difficulty, mode);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-cyan-600 hover:text-cyan-700 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Restart</span>
        </button>
      </div>

      {/* Card Grid */}
      <div
        className={`grid gap-3 sm:gap-4 ${
          difficulty === 'beginner'
            ? 'grid-cols-2 sm:grid-cols-4 max-w-3xl mx-auto'
            : 'grid-cols-3 sm:grid-cols-4 max-w-4xl mx-auto'
        }`}
      >
        {cards.map((card) => {
          const isFlipped = flippedIds.includes(card.uid) || matchedPairs.includes(card.pairId);
          const isMatched = matchedPairs.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              className="perspective-1000 h-28 sm:h-34 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-500 rounded-3xl"
              aria-label={isFlipped ? card.label : 'Hidden memory card'}
            >
              <div className={`relative w-full h-full preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                {/* Back Face */}
                <div
                  className="backface-hidden absolute inset-0 rounded-3xl flex items-center justify-center border-4 border-white/60 text-white"
                  style={{
                    background: 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
                    boxShadow: '0 6px 0 #0E7490',
                  }}
                >
                  <Star className="w-10 h-10 fill-yellow-300 text-yellow-200" />
                </div>

                {/* Front Face */}
                <div
                  className={`backface-hidden rotate-y-180 absolute inset-0 rounded-3xl flex flex-col items-center justify-center p-2 border-4 ${
                    isMatched ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-cyan-200'
                  }`}
                  style={{ boxShadow: '0 6px 0 rgba(15,23,42,0.12)' }}
                >
                  {card.kind === 'picture' ? (
                    <>
                      <AlphabetArt letter={card.pairId} className="w-16 h-16 sm:w-18 sm:h-18" />
                      <span className="text-xs font-display font-bold text-slate-700 mt-0.5 truncate max-w-full">
                        {card.label}
                      </span>
                    </>
                  ) : (
                    <span
                      className="text-5xl sm:text-6xl font-display font-bold letter-3d"
                      style={{ color: card.color }}
                    >
                      {card.label}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
