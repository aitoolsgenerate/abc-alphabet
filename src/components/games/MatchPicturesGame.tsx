import React, { useCallback, useEffect, useState } from 'react';
import { Check, Lightbulb, RotateCcw } from 'lucide-react';
import { ALPHABET_DATA, AlphabetItem, Difficulty, shuffle } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { AlphabetArt } from '../AlphabetArt';
import { ConfettiBurst, DifficultyPicker, GameHeader, RoundCompleteCard, SpeakButton } from '../SharedUI';

interface MatchPicturesGameProps {
  totalStars: number;
  onFinishRound: (gameId: string, stars: number, coins: number, score: number) => void;
  onBack: () => void;
}

const PAIRS_BY_DIFF: Record<Difficulty, number> = {
  beginner: 4,
  intermediate: 6,
  advanced: 8,
};

export const MatchPicturesGame: React.FC<MatchPicturesGameProps> = ({
  totalStars,
  onFinishRound,
  onBack,
}) => {
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [items, setItems] = useState<AlphabetItem[]>([]);
  const [pictureOrder, setPictureOrder] = useState<AlphabetItem[]>([]);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [draggedLetter, setDraggedLetter] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<string | null>(null);
  const [hintText, setHintText] = useState('Tap or drag a letter to its matching picture!');
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);

  const setupRound = useCallback((diff: Difficulty) => {
    const count = PAIRS_BY_DIFF[diff];
    const pool = diff === 'beginner' ? ALPHABET_DATA.slice(0, 12) : ALPHABET_DATA;
    const chosen = shuffle(pool).slice(0, count);
    setItems(chosen);
    setPictureOrder(shuffle(chosen));
    setSelectedLetter(null);
    setDraggedLetter(null);
    setMatched([]);
    setWrongPair(null);
    setMistakes(0);
    setDone(false);
    setHintText('Tap or drag a letter to its matching picture!');
  }, []);

  useEffect(() => {
    setupRound(difficulty);
  }, [difficulty, setupRound]);

  const attemptMatch = (letter: string, target: AlphabetItem) => {
    if (matched.includes(letter) || matched.includes(target.letter)) return;
    if (letter === target.letter) {
      const nextMatched = [...matched, letter];
      setMatched(nextMatched);
      setSelectedLetter(null);
      setWrongPair(null);
      setHintText(`Yes! ${target.letter} is for ${target.word}!`);
      audio.playSfx('correct');
      audio.speak(`${target.letter} is for ${target.word}! Great match!`);

      if (nextMatched.length === items.length) {
        const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
        const coins = stars * 10 + items.length * 2;
        window.setTimeout(() => {
          setDone(true);
          audio.playSfx('victory');
          onFinishRound('matching', stars, coins, nextMatched.length * 10);
        }, 650);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongPair(target.letter);
      setHintText(`Try again! ${target.word} starts with a different letter.`);
      audio.playSfx('wrong');
      audio.speak(`Oops! ${target.word} starts with the letter ${target.letter}. Try again!`);
      window.setTimeout(() => setWrongPair(null), 500);
    }
  };

  if (done) {
    const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    const coins = stars * 10 + items.length * 2;
    return (
      <div className="max-w-4xl mx-auto">
        <ConfettiBurst active />
        <GameHeader title="Match Letters & Pictures" accentColor="#16A34A" onBack={onBack} />
        <RoundCompleteCard
          title="Super Matcher!"
          subtitle={`You matched all ${items.length} letters and pictures!`}
          starsEarned={stars}
          coinsEarned={coins}
          extraStats={[{ label: 'Mistakes', value: String(mistakes) }]}
          onPlayAgain={() => setupRound(difficulty)}
          onHome={onBack}
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <GameHeader
        title="Match Letters & Pictures"
        subtitle={`Matched ${matched.length} of ${items.length}`}
        accentColor="#16A34A"
        onBack={onBack}
        rightSlot={
          <>
            <DifficultyPicker value={difficulty} onChange={setDifficulty} totalStars={totalStars} />
            <SpeakButton
              size="sm"
              label="Instructions"
              onClick={() => audio.speak('Match each alphabet letter with the picture that starts with that letter.')}
            />
          </>
        }
      />

      {/* Friendly hint banner */}
      <div className="mb-5 flex items-center justify-between gap-3 px-5 py-3 rounded-2xl bg-white border-2 border-emerald-200 shadow-sm">
        <div className="flex items-center gap-2 font-display font-bold text-slate-700 text-sm sm:text-base">
          <Lightbulb className="w-5 h-5 text-amber-500 shrink-0" />
          <span>{hintText}</span>
        </div>
        <button
          type="button"
          onClick={() => {
            audio.playSfx('click');
            setupRound(difficulty);
          }}
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-emerald-600 cursor-pointer shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Shuffle</span>
        </button>
      </div>

      {/* Two columns: Letters | Pictures */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/90 rounded-[2rem] p-4 sm:p-5 border-2 border-slate-200 toy-shadow">
          <h2 className="font-display font-bold text-lg text-slate-700 mb-3 text-center">
            1. Letters
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {items.map((item) => {
              const isDone = matched.includes(item.letter);
              const isSelected = selectedLetter === item.letter;
              return (
                <button
                  key={item.letter}
                  type="button"
                  draggable={!isDone}
                  onDragStart={() => {
                    setDraggedLetter(item.letter);
                    setSelectedLetter(item.letter);
                  }}
                  onDragEnd={() => setDraggedLetter(null)}
                  disabled={isDone}
                  onClick={() => {
                    audio.playSfx('click');
                    audio.speak(item.letter);
                    setSelectedLetter(item.letter);
                    setHintText(`Now tap or drop "${item.letter}" on the picture that starts with ${item.letter}!`);
                  }}
                  className={`relative h-24 rounded-3xl font-display font-bold text-5xl flex items-center justify-center transition-all select-none ${
                    isDone
                      ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300 opacity-75 cursor-default'
                      : isSelected
                      ? 'text-white scale-105 ring-4 ring-amber-300 cursor-pointer'
                      : 'text-white hover:scale-[1.03] cursor-grab active:cursor-grabbing'
                  }`}
                  style={
                    isDone
                      ? undefined
                      : {
                          backgroundColor: item.color,
                          boxShadow: `0 5px 0 ${item.shadowColor}`,
                        }
                  }
                >
                  {isDone && (
                    <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                  <span className={isDone ? '' : 'letter-3d-white'}>
                    {difficulty === 'advanced' ? `${item.letter}${item.lower}` : item.letter}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white/90 rounded-[2rem] p-4 sm:p-5 border-2 border-slate-200 toy-shadow">
          <h2 className="font-display font-bold text-lg text-slate-700 mb-3 text-center">
            2. Pictures
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {pictureOrder.map((target) => {
              const isDone = matched.includes(target.letter);
              const isWrong = wrongPair === target.letter;
              return (
                <button
                  key={target.letter}
                  type="button"
                  disabled={isDone}
                  onDragOver={(e) => {
                    if (!isDone) e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const active = draggedLetter || selectedLetter;
                    if (active) attemptMatch(active, target);
                  }}
                  onClick={() => {
                    if (selectedLetter) {
                      attemptMatch(selectedLetter, target);
                    } else {
                      audio.playSfx('click');
                      audio.speak(target.word);
                      setHintText(`First pick a letter for ${target.word}!`);
                    }
                  }}
                  className={`relative h-24 rounded-3xl p-2 flex flex-col items-center justify-center transition-all border-2 ${
                    isDone
                      ? 'bg-emerald-50 border-emerald-300 opacity-85 cursor-default'
                      : isWrong
                      ? 'bg-rose-50 border-rose-400 animate-wiggle cursor-pointer'
                      : selectedLetter
                      ? 'bg-sky-50 border-sky-300 border-dashed hover:scale-[1.03] cursor-pointer'
                      : 'bg-slate-50 border-slate-200 hover:bg-amber-50 cursor-pointer'
                  }`}
                >
                  {isDone && (
                    <span className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                  <AlphabetArt letter={target.letter} className="w-14 h-14" />
                  <span className="text-xs font-display font-bold text-slate-700 mt-0.5 truncate max-w-full">
                    {isDone ? `${target.letter} · ${target.word}` : target.word}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
