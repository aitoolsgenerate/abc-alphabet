import React from 'react';
import { ArrowLeft, Coins, Lock, RotateCcw, Star, Volume2 } from 'lucide-react';
import { Difficulty, DIFFICULTY_INFO } from '../data/alphabet';
import { audio } from '../utils/audio';
import owlMascot from '../assets/images/mascot_buddy_owl_1797764460245.jpg';

interface LetterBlock3DProps {
  letter: string;
  color: string;
  shadowColor: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
  className?: string;
}

export const LetterBlock3D: React.FC<LetterBlock3DProps> = ({
  letter,
  color,
  shadowColor,
  size = 'md',
  onClick,
  className = '',
}) => {
  const sizeStyles = {
    sm: 'w-12 h-12 text-2xl rounded-2xl border-2',
    md: 'w-16 h-16 sm:w-20 sm:h-20 text-4xl sm:text-5xl rounded-3xl border-[3px]',
    lg: 'w-24 h-24 sm:w-28 sm:h-28 text-6xl sm:text-7xl rounded-[2rem] border-4',
    xl: 'w-32 h-32 sm:w-40 sm:h-40 text-7xl sm:text-8xl rounded-[2.25rem] border-4',
  }[size];

  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center font-display font-bold text-white border-white/40 select-none letter-3d-white ${
        onClick ? 'toy-btn cursor-pointer' : ''
      } ${sizeStyles} ${className}`}
      style={{
        backgroundColor: color,
        boxShadow: `0 6px 0 ${shadowColor}, 0 12px 22px rgba(15, 23, 42, 0.14)`,
      }}
    >
      <span className="pointer-events-none absolute top-1.5 left-2.5 right-2.5 h-1/3 rounded-full bg-white/25" />
      <span className="relative z-10">{letter}</span>
    </Tag>
  );
};

interface SpeakButtonProps {
  onClick: () => void;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  onClick,
  label = 'Listen',
  size = 'md',
  className = '',
}) => {
  const sizes = {
    sm: 'px-3 py-2 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-base gap-2',
    lg: 'px-6 py-3.5 text-lg gap-2.5',
  }[size];

  return (
    <button
      type="button"
      onClick={() => {
        audio.playSfx('click');
        onClick();
      }}
      className={`toy-btn inline-flex items-center justify-center rounded-2xl bg-sky-500 text-white font-display font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${sizes} ${className}`}
      style={{ boxShadow: '0 4px 0 #0284C7' }}
      aria-label={label}
    >
      <Volume2 className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />
      <span>{label}</span>
    </button>
  );
};

interface GameHeaderProps {
  title: string;
  subtitle?: string;
  accentColor: string;
  onBack: () => void;
  rightSlot?: React.ReactNode;
}

export const GameHeader: React.FC<GameHeaderProps> = ({
  title,
  subtitle,
  accentColor,
  onBack,
  rightSlot,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => {
            audio.playSfx('click');
            onBack();
          }}
          className="toy-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white text-slate-700 font-display font-semibold text-sm border border-slate-200 cursor-pointer shrink-0 whitespace-nowrap"
          style={{ boxShadow: '0 4px 0 #CBD5E1' }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </button>
        <div className="min-w-0">
          <h1
            className="text-xl sm:text-2xl md:text-3xl font-display font-bold truncate leading-tight"
            style={{ color: accentColor }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs sm:text-sm font-semibold text-slate-500 truncate">{subtitle}</p>
          )}
        </div>
      </div>
      {rightSlot && <div className="flex items-center gap-2 shrink-0 flex-wrap">{rightSlot}</div>}
    </div>
  );
};

interface DifficultyPickerProps {
  value: Difficulty;
  onChange: (diff: Difficulty) => void;
  totalStars: number;
}

export const DifficultyPicker: React.FC<DifficultyPickerProps> = ({
  value,
  onChange,
  totalStars,
}) => {
  const levels: Difficulty[] = ['beginner', 'intermediate', 'advanced'];
  return (
    <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white/90 border border-slate-200 shadow-sm">
      {levels.map((lvl) => {
        const info = DIFFICULTY_INFO[lvl];
        const unlocked = totalStars >= info.starsNeeded;
        const active = value === lvl;
        return (
          <button
            key={lvl}
            type="button"
            disabled={!unlocked}
            onClick={() => {
              audio.playSfx('click');
              onChange(lvl);
            }}
            title={
              unlocked
                ? `${info.label} level`
                : `Earn ${info.starsNeeded} stars to unlock ${info.label}`
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-display font-semibold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 ${
              active
                ? 'text-white shadow-sm'
                : unlocked
                ? 'text-slate-600 hover:bg-slate-100 cursor-pointer'
                : 'text-slate-400 cursor-not-allowed opacity-70'
            }`}
            style={active ? { backgroundColor: info.color } : undefined}
          >
            {!unlocked && <Lock className="w-3.5 h-3.5" />}
            <span>{info.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export const ConfettiBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  const pieces = Array.from({ length: 28 }, (_, i) => {
    const colors = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6', '#A855F7', '#EC4899', '#F97316'];
    const left = (i * 3.7) % 100;
    const delay = (i % 7) * 0.08;
    const dur = 1.8 + (i % 5) * 0.25;
    const color = colors[i % colors.length];
    return { i, left, delay, dur, color, isCircle: i % 3 === 0 };
  });

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.i}
          className={`absolute top-0 animate-confetti ${p.isCircle ? 'w-3 h-3 rounded-full' : 'w-3 h-4 rounded-sm'}`}
          style={
            {
              left: `${p.left}%`,
              backgroundColor: p.color,
              animationDelay: `${p.delay}s`,
              '--dur': `${p.dur}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

interface RoundCompleteProps {
  title: string;
  subtitle: string;
  starsEarned: number;
  coinsEarned: number;
  onPlayAgain: () => void;
  onHome: () => void;
  extraStats?: { label: string; value: string }[];
}

export const RoundCompleteCard: React.FC<RoundCompleteProps> = ({
  title,
  subtitle,
  starsEarned,
  coinsEarned,
  onPlayAgain,
  onHome,
  extraStats,
}) => {
  return (
    <div className="animate-pop-in max-w-lg mx-auto bg-white rounded-[2rem] p-6 sm:p-8 text-center border-2 border-amber-200 toy-shadow">
      <div className="w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden border-4 border-amber-300 bg-sky-100 shadow-md">
        <img
          src={owlMascot}
          alt="Happy owl mascot"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <h2 className="text-3xl font-display font-bold text-slate-800">{title}</h2>
      <p className="text-base font-semibold text-slate-500 mt-1">{subtitle}</p>

      <div className="flex items-center justify-center gap-2 my-5">
        {[1, 2, 3].map((idx) => (
          <Star
            key={idx}
            className={`w-11 h-11 transition-transform ${
              idx <= starsEarned
                ? 'fill-amber-400 text-amber-500 scale-110'
                : 'fill-slate-100 text-slate-300'
            }`}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 font-display font-bold text-amber-700">
          <Coins className="w-5 h-5 text-amber-500" />
          <span className="tabular-nums">+{coinsEarned} Coins</span>
        </div>
        {extraStats?.map((stat) => (
          <div
            key={stat.label}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-sky-50 border border-sky-200 font-display font-bold text-sky-700 text-sm"
          >
            <span>{stat.label}:</span>
            <span className="tabular-nums">{stat.value}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            audio.playSfx('click');
            onPlayAgain();
          }}
          className="toy-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 text-white font-display font-bold text-lg cursor-pointer"
          style={{ boxShadow: '0 5px 0 #047857' }}
        >
          <RotateCcw className="w-5 h-5" />
          <span>Play Again</span>
        </button>
        <button
          type="button"
          onClick={() => {
            audio.playSfx('click');
            onHome();
          }}
          className="toy-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-500 text-white font-display font-bold text-lg cursor-pointer"
          style={{ boxShadow: '0 5px 0 #0369A1' }}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>All Games</span>
        </button>
      </div>
    </div>
  );
};
