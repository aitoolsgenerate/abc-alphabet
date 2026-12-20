import React, { useCallback, useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Pause, Play, Volume2 } from 'lucide-react';
import { ALPHABET_DATA } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { AlphabetArt } from '../AlphabetArt';
import { GameHeader, LetterBlock3D, SpeakButton } from '../SharedUI';

interface LearnAbcGameProps {
  learnedLetters: string[];
  autoSpeak: boolean;
  onLearnLetter: (letter: string) => void;
  onBack: () => void;
}

export const LearnAbcGame: React.FC<LearnAbcGameProps> = ({
  learnedLetters,
  autoSpeak,
  onLearnLetter,
  onBack,
}) => {
  const [index, setIndex] = useState(0);
  const [isSlideshow, setIsSlideshow] = useState(false);
  const [speedMs, setSpeedMs] = useState(3600);
  const [bounceKey, setBounceKey] = useState(0);

  const item = ALPHABET_DATA[index];

  const speakCurrent = useCallback(
    (targetIdx: number) => {
      const target = ALPHABET_DATA[targetIdx];
      audio.speak(`${target.letter}. ${target.letter} is for ${target.word}.`, { rate: 0.86 });
    },
    []
  );

  useEffect(() => {
    onLearnLetter(item.letter);
    setBounceKey((k) => k + 1);
    if (autoSpeak) {
      speakCurrent(index);
    }
  }, [index, item.letter, autoSpeak, onLearnLetter, speakCurrent]);

  useEffect(() => {
    if (!isSlideshow) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ALPHABET_DATA.length);
    }, speedMs);
    return () => window.clearInterval(timer);
  }, [isSlideshow, speedMs]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setIndex((prev) => (prev + 1) % ALPHABET_DATA.length);
      } else if (e.key === 'ArrowLeft') {
        setIndex((prev) => (prev - 1 + ALPHABET_DATA.length) % ALPHABET_DATA.length);
      } else if (e.key === ' ') {
        e.preventDefault();
        speakCurrent(index);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, speakCurrent]);

  const goPrev = () => {
    audio.playSfx('click');
    setIndex((prev) => (prev - 1 + ALPHABET_DATA.length) % ALPHABET_DATA.length);
  };

  const goNext = () => {
    audio.playSfx('click');
    setIndex((prev) => (prev + 1) % ALPHABET_DATA.length);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <GameHeader
        title="Learn ABC A to Z"
        subtitle={`${learnedLetters.length} of 26 letters explored`}
        accentColor="#2563EB"
        onBack={() => {
          setIsSlideshow(false);
          onBack();
        }}
        rightSlot={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                audio.playSfx('click');
                setIsSlideshow((s) => !s);
              }}
              className={`toy-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl font-display font-semibold text-sm cursor-pointer whitespace-nowrap ${
                isSlideshow ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'
              }`}
              style={{ boxShadow: isSlideshow ? '0 4px 0 #BE123C' : '0 4px 0 #047857' }}
            >
              {isSlideshow ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isSlideshow ? 'Stop Show' : 'Slideshow'}</span>
            </button>
            <select
              value={speedMs}
              onChange={(e) => setSpeedMs(Number(e.target.value))}
              aria-label="Slideshow speed"
              className="px-3 py-2 rounded-2xl bg-white border border-slate-200 font-display font-semibold text-xs text-slate-700 cursor-pointer"
            >
              <option value={5000}>Slow</option>
              <option value={3600}>Normal</option>
              <option value={2200}>Fast</option>
            </select>
          </div>
        }
      />

      {/* Main 3D Showcase Card */}
      <div
        key={bounceKey}
        className="animate-pop-in rounded-[2.25rem] bg-white border-4 p-5 sm:p-8 toy-shadow"
        style={{ borderColor: item.borderColor, backgroundColor: item.bgLight }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Big 3D Uppercase & Lowercase */}
          <div className="flex flex-col items-center justify-center text-center gap-4">
            <div className="flex items-end justify-center gap-4">
              <LetterBlock3D
                letter={item.letter}
                color={item.color}
                shadowColor={item.shadowColor}
                size="xl"
                onClick={() => speakCurrent(index)}
              />
              <LetterBlock3D
                letter={item.lower}
                color={item.accent}
                shadowColor={item.shadowColor}
                size="lg"
                onClick={() => speakCurrent(index)}
              />
            </div>
            <div className="font-display font-bold text-slate-700 text-lg sm:text-xl">
              {item.soundHint}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <SpeakButton onClick={() => speakCurrent(index)} label="Hear Letter & Word" size="lg" />
              <button
                type="button"
                onClick={() => {
                  audio.playSfx('click');
                  audio.speak(item.word, { rate: 0.82 });
                }}
                className="toy-btn inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-white border-2 border-slate-200 font-display font-semibold text-slate-700 cursor-pointer"
                style={{ boxShadow: '0 4px 0 #CBD5E1' }}
              >
                <Volume2 className="w-4 h-4 text-sky-500" />
                <span>Say &ldquo;{item.word}&rdquo;</span>
              </button>
            </div>
          </div>

          {/* Big Cute Illustration */}
          <button
            type="button"
            onClick={() => {
              audio.playSfx('star');
              audio.speak(item.word, { rate: 0.84 });
            }}
            className="group relative flex flex-col items-center justify-center p-6 rounded-[2rem] bg-white border-2 cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
            style={{ borderColor: item.borderColor }}
          >
            <AlphabetArt
              letter={item.letter}
              className="w-40 h-40 sm:w-52 sm:h-52 animate-float-gentle drop-shadow-md"
            />
            <div className="mt-3 text-3xl sm:text-4xl font-display font-bold" style={{ color: item.color }}>
              {item.word}
            </div>
            <div className="text-xs font-bold text-slate-400 mt-1">Tap picture to hear!</div>
          </button>
        </div>

        {/* Previous / Progress / Next */}
        <div className="flex items-center justify-between gap-4 mt-7">
          <button
            type="button"
            onClick={goPrev}
            className="toy-btn inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl bg-white border-2 border-slate-200 font-display font-bold text-slate-700 text-base cursor-pointer"
            style={{ boxShadow: '0 4px 0 #CBD5E1' }}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <div className="flex-1 max-w-xs hidden sm:block">
            <div className="flex justify-between text-xs font-bold text-slate-500 mb-1">
              <span>Letter {index + 1} of 26</span>
              <span className="tabular-nums">{Math.round(((index + 1) / 26) * 100)}%</span>
            </div>
            <div className="h-3 rounded-full bg-white/80 border border-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${((index + 1) / 26) * 100}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            className="toy-btn inline-flex items-center gap-1.5 px-5 py-3 rounded-2xl text-white font-display font-bold text-base cursor-pointer"
            style={{
              backgroundColor: item.color,
              boxShadow: `0 4px 0 ${item.shadowColor}`,
            }}
          >
            <span>Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Interactive A–Z Ribbon */}
      <div className="mt-6 bg-white/90 rounded-[2rem] p-4 sm:p-5 border border-slate-200 shadow-sm">
        <div className="text-sm font-display font-bold text-slate-600 mb-3">
          Tap any letter A to Z:
        </div>
        <div className="grid grid-cols-6 sm:grid-cols-9 md:grid-cols-13 gap-2">
          {ALPHABET_DATA.map((entry, idx) => {
            const isSelected = idx === index;
            const isLearned = learnedLetters.includes(entry.letter);
            return (
              <button
                key={entry.letter}
                type="button"
                onClick={() => {
                  audio.playSfx('click');
                  setIndex(idx);
                }}
                className={`relative h-12 rounded-xl font-display font-bold text-lg transition-all cursor-pointer flex items-center justify-center ${
                  isSelected
                    ? 'text-white scale-110 z-10'
                    : isLearned
                    ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-200 hover:scale-105'
                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
                style={
                  isSelected
                    ? {
                        backgroundColor: entry.color,
                        boxShadow: `0 4px 0 ${entry.shadowColor}`,
                      }
                    : undefined
                }
              >
                {entry.letter}
                {isLearned && !isSelected && (
                  <Check className="w-3 h-3 text-emerald-500 absolute top-0.5 right-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
