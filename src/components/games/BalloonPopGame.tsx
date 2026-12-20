import React, { useCallback, useEffect, useState } from 'react';
import { Coins, Target, Volume2 } from 'lucide-react';
import { ALPHABET_DATA, Difficulty, shuffle } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { ConfettiBurst, DifficultyPicker, GameHeader, RoundCompleteCard } from '../SharedUI';
import skyBg from '../../assets/images/balloon_sky_bg_1797764462368.jpg';

interface BalloonPopGameProps {
  totalStars: number;
  onBalloonPop: () => void;
  onFinishRound: (gameId: string, stars: number, coins: number, score: number) => void;
  onBack: () => void;
}

interface BalloonItem {
  id: number;
  letter: string;
  color: string;
  shade: string;
  leftPct: number;
  topPct: number;
  driftDelay: number;
  popped: boolean;
}

const BALLOON_COLORS = [
  { color: '#EF4444', shade: '#B91C1C' },
  { color: '#3B82F6', shade: '#1D4ED8' },
  { color: '#FACC15', shade: '#CA8A04' },
  { color: '#22C55E', shade: '#15803D' },
  { color: '#A855F7', shade: '#7E22CE' },
  { color: '#EC4899', shade: '#BE185D' },
  { color: '#F97316', shade: '#C2410C' },
];

const TARGET_POPS = 8;

export const BalloonPopGame: React.FC<BalloonPopGameProps> = ({
  totalStars,
  onBalloonPop,
  onFinishRound,
  onBack,
}) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);
  const [targetLetter, setTargetLetter] = useState('A');
  const [pops, setPops] = useState(0);
  const [coinsRun, setCoinsRun] = useState(0);
  const [burstPos, setBurstPos] = useState<{ x: number; y: number; color: string; key: number } | null>(null);
  const [wrongId, setWrongId] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const countByDiff: Record<Difficulty, number> = {
    beginner: 5,
    intermediate: 7,
    advanced: 9,
  };

  const spawnWave = useCallback(
    (diff: Difficulty, speakNow = true) => {
      const count = countByDiff[diff];
      const useMixed = diff === 'advanced';
      const chosen = shuffle(ALPHABET_DATA).slice(0, count);
      const targetItem = chosen[0];
      const targetChar = useMixed && Math.random() > 0.5 ? targetItem.lower : targetItem.letter;

      const slots = shuffle([
        { left: 10, top: 20 },
        { left: 32, top: 14 },
        { left: 56, top: 22 },
        { left: 78, top: 16 },
        { left: 18, top: 52 },
        { left: 44, top: 50 },
        { left: 70, top: 54 },
        { left: 8, top: 68 },
        { left: 84, top: 50 },
      ]);

      const nextBalloons: BalloonItem[] = shuffle(chosen).map((item, idx) => {
        const palette = BALLOON_COLORS[idx % BALLOON_COLORS.length];
        const letter =
          item.letter === targetItem.letter
            ? targetChar
            : useMixed && Math.random() > 0.5
            ? item.lower
            : item.letter;
        return {
          id: Date.now() + idx,
          letter,
          color: palette.color,
          shade: palette.shade,
          leftPct: Math.max(4, Math.min(82, slots[idx].left + (Math.random() * 6 - 3))),
          topPct: Math.max(8, Math.min(68, slots[idx].top + (Math.random() * 8 - 4))),
          driftDelay: idx * 0.45,
          popped: false,
        };
      });

      setBalloons(nextBalloons);
      setTargetLetter(targetChar);
      if (speakNow) {
        audio.speak(`Pop the balloon with the letter ${targetChar}!`);
      }
    },
    []
  );

  const restartGame = useCallback(
    (diff: Difficulty) => {
      setPops(0);
      setCoinsRun(0);
      setDone(false);
      setWrongId(null);
      spawnWave(diff, true);
    },
    [spawnWave]
  );

  useEffect(() => {
    restartGame(difficulty);
  }, [difficulty, restartGame]);

  const handlePop = (b: BalloonItem) => {
    if (b.popped || done) return;
    if (b.letter === targetLetter) {
      audio.playSfx('pop');
      audio.playSfx('star');
      onBalloonPop();
      setBurstPos({ x: b.leftPct + 7, y: b.topPct + 12, color: b.color, key: Date.now() });
      setBalloons((prev) => prev.map((x) => (x.id === b.id ? { ...x, popped: true } : x)));
      const nextPops = pops + 1;
      const nextCoins = coinsRun + 5;
      setPops(nextPops);
      setCoinsRun(nextCoins);

      if (nextPops >= TARGET_POPS) {
        const stars = 3;
        window.setTimeout(() => {
          setDone(true);
          audio.playSfx('victory');
          onFinishRound('balloon', stars, nextCoins + 10, nextPops * 10);
        }, 650);
      } else {
        audio.speak(`Pop! Great job finding ${b.letter}!`);
        window.setTimeout(() => spawnWave(difficulty, true), 780);
      }
    } else {
      setWrongId(b.id);
      audio.playSfx('wrong');
      audio.speak(`That is ${b.letter}. Find the letter ${targetLetter}!`);
      window.setTimeout(() => setWrongId(null), 450);
    }
  };

  if (done) {
    return (
      <div className="max-w-4xl mx-auto">
        <ConfettiBurst active />
        <GameHeader title="Alphabet Balloon Pop" accentColor="#D946EF" onBack={onBack} />
        <RoundCompleteCard
          title="Balloon Pop Hero!"
          subtitle={`You popped all ${TARGET_POPS} alphabet balloons!`}
          starsEarned={3}
          coinsEarned={coinsRun + 10}
          extraStats={[{ label: 'Popped', value: `${pops}/${TARGET_POPS}` }]}
          onPlayAgain={() => restartGame(difficulty)}
          onHome={onBack}
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <GameHeader
        title="Alphabet Balloon Pop"
        subtitle={`Popped ${pops} of ${TARGET_POPS} balloons`}
        accentColor="#D946EF"
        onBack={onBack}
        rightSlot={<DifficultyPicker value={difficulty} onChange={setDifficulty} totalStars={totalStars} />}
      />

      {/* Instruction Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-white rounded-2xl px-5 py-3 border-2 border-fuchsia-200 shadow-sm">
        <div className="flex items-center gap-3">
          <Target className="w-6 h-6 text-fuchsia-500 shrink-0" />
          <span className="font-display font-bold text-lg sm:text-xl text-slate-800">
            Find the letter{' '}
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-fuchsia-500 text-white text-2xl align-middle ml-1">
              {targetLetter}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 font-display font-bold text-amber-600 tabular-nums">
            <Coins className="w-5 h-5 text-amber-500" />
            <span>{coinsRun}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              audio.playSfx('click');
              audio.speak(`Find the letter ${targetLetter}!`);
            }}
            className="toy-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 text-white font-display font-bold text-sm cursor-pointer"
            style={{ boxShadow: '0 3px 0 #0284C7' }}
          >
            <Volume2 className="w-4 h-4" />
            <span>Repeat</span>
          </button>
        </div>
      </div>

      {/* Sky Arena */}
      <div className="relative w-full h-[460px] sm:h-[520px] rounded-[2.25rem] overflow-hidden border-4 border-white toy-shadow bg-sky-300">
        <img
          src={skyBg}
          alt="Bright sunny sky background"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />

        {/* Burst particles when popping */}
        {burstPos && (
          <div
            key={burstPos.key}
            className="pointer-events-none absolute z-30"
            style={{ left: `${burstPos.x}%`, top: `${burstPos.y}%` }}
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const tx = Math.cos(rad) * 58;
              const ty = Math.sin(rad) * 58;
              return (
                <span
                  key={deg}
                  className="absolute w-3.5 h-3.5 rounded-full animate-burst"
                  style={
                    {
                      backgroundColor: deg % 90 === 0 ? burstPos.color : '#FACC15',
                      '--tx': `${tx}px`,
                      '--ty': `${ty}px`,
                    } as React.CSSProperties
                  }
                />
              );
            })}
          </div>
        )}

        {/* Interactive Floating Balloons */}
        {balloons.map((b) =>
          b.popped ? null : (
            <button
              key={b.id}
              type="button"
              onClick={() => handlePop(b)}
              className={`absolute z-20 cursor-pointer transition-transform hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-white rounded-full ${
                wrongId === b.id ? 'animate-wiggle' : 'animate-float-slow'
              }`}
              style={{
                left: `${b.leftPct}%`,
                top: `${b.topPct}%`,
                animationDelay: `${b.driftDelay}s`,
              }}
              aria-label={`Balloon with letter ${b.letter}`}
            >
              <svg viewBox="0 0 100 135" className="w-22 h-30 sm:w-26 sm:h-34 drop-shadow-lg">
                {/* String */}
                <path
                  d="M50 96 Q42 110 54 122 T48 134"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  fill="none"
                  opacity="0.85"
                />
                {/* Knot */}
                <polygon points="44,90 56,90 50,99" fill={b.shade} />
                {/* Balloon Body */}
                <ellipse cx="50" cy="48" rx="40" ry="44" fill={b.color} stroke={b.shade} strokeWidth="2.5" />
                {/* Specular highlight */}
                <ellipse cx="32" cy="30" rx="9" ry="15" transform="rotate(24 32 30)" fill="#FFFFFF" opacity="0.35" />
                {/* Letter */}
                <text
                  x="50"
                  y="51"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily="Fredoka, ui-rounded, sans-serif"
                  fontWeight="700"
                  fontSize="44"
                  fill="#FFFFFF"
                  stroke="rgba(15,23,42,0.22)"
                  strokeWidth="2"
                >
                  {b.letter}
                </text>
              </svg>
            </button>
          )
        )}
      </div>
    </div>
  );
};
