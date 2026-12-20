import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Volume2 } from 'lucide-react';
import { ALPHABET_DATA, AlphabetItem, shuffle } from '../../data/alphabet';
import { audio } from '../../utils/audio';
import { AlphabetArt } from '../AlphabetArt';
import { ConfettiBurst, GameHeader, LetterBlock3D, RoundCompleteCard, SpeakButton } from '../SharedUI';

interface CapitalSmallGameProps {
  onFinishRound: (gameId: string, stars: number, coins: number, score: number) => void;
  onBack: () => void;
}

const TEST_LENGTH = 8;

export const CapitalSmallGame: React.FC<CapitalSmallGameProps> = ({
  onFinishRound,
  onBack,
}) => {
  const [mode, setMode] = useState<'practice' | 'test'>('practice');
  const [activePair, setActivePair] = useState<AlphabetItem>(ALPHABET_DATA[0]);

  // Test mode states
  const [questions, setQuestions] = useState<AlphabetItem[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [options, setOptions] = useState<AlphabetItem[]>([]);
  const [askLower, setAskLower] = useState(true);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [wrong, setWrong] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const startTest = useCallback(() => {
    const qs = shuffle(ALPHABET_DATA).slice(0, TEST_LENGTH);
    const first = qs[0];
    setQuestions(qs);
    setQIdx(0);
    setAskLower(true);
    setOptions(shuffle([first, ...shuffle(ALPHABET_DATA.filter((a) => a.letter !== first.letter)).slice(0, 3)]));
    setScore(0);
    setPicked(null);
    setWrong(null);
    setDone(false);
    audio.speak(`Find the small letter for capital ${first.letter}.`);
  }, []);

  useEffect(() => {
    if (mode === 'test') {
      startTest();
    }
  }, [mode, startTest]);

  const currentQ = questions[qIdx];

  const chooseOption = (opt: AlphabetItem) => {
    if (!currentQ || picked) return;
    if (opt.letter === currentQ.letter) {
      const nextScore = score + 10;
      setScore(nextScore);
      setPicked(opt.letter);
      setWrong(null);
      audio.playSfx('correct');
      audio.speak(`Yes! Capital ${currentQ.letter} matches small ${currentQ.lower}!`);

      window.setTimeout(() => {
        if (qIdx + 1 >= TEST_LENGTH) {
          const stars = nextScore >= 70 ? 3 : nextScore >= 50 ? 2 : 1;
          setDone(true);
          audio.playSfx('victory');
          onFinishRound('cases', stars, stars * 10 + 10, nextScore);
        } else {
          const nextIdx = qIdx + 1;
          const nextItem = questions[nextIdx];
          const nextAskLower = nextIdx % 2 === 0;
          setQIdx(nextIdx);
          setAskLower(nextAskLower);
          setOptions(
            shuffle([nextItem, ...shuffle(ALPHABET_DATA.filter((a) => a.letter !== nextItem.letter)).slice(0, 3)])
          );
          setPicked(null);
          audio.speak(
            nextAskLower
              ? `Find the small letter for capital ${nextItem.letter}.`
              : `Find the capital letter for small ${nextItem.lower}.`
          );
        }
      }, 900);
    } else {
      setWrong(opt.letter);
      audio.playSfx('wrong');
      audio.speak('Try again! Look closely at the letter shape.');
      window.setTimeout(() => setWrong(null), 480);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <ConfettiBurst active={done} />
      <GameHeader
        title="Capital & Small Letters"
        subtitle="Learn big A and small a letter pairs"
        accentColor="#10B981"
        onBack={onBack}
        rightSlot={
          <div className="inline-flex items-center p-1 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <button
              type="button"
              onClick={() => {
                audio.playSfx('click');
                setMode('practice');
              }}
              className={`px-4 py-2 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
                mode === 'practice' ? 'bg-emerald-500 text-white' : 'text-slate-600'
              }`}
            >
              Practice Mode
            </button>
            <button
              type="button"
              onClick={() => {
                audio.playSfx('click');
                setMode('test');
              }}
              className={`px-4 py-2 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
                mode === 'test' ? 'bg-emerald-500 text-white' : 'text-slate-600'
              }`}
            >
              Test Mode
            </button>
          </div>
        }
      />

      {mode === 'practice' ? (
        <div className="space-y-6">
          {/* Spotlight Pair Card */}
          <div className="bg-white rounded-[2.25rem] p-6 sm:p-8 border-4 border-emerald-200 toy-shadow">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-10">
              <div className="text-center">
                <div className="text-xs font-display font-bold text-slate-500 mb-2">Capital Letter</div>
                <LetterBlock3D
                  letter={activePair.letter}
                  color={activePair.color}
                  shadowColor={activePair.shadowColor}
                  size="xl"
                  onClick={() => audio.speak(`Capital ${activePair.letter}`)}
                />
              </div>
              <div className="text-4xl font-display font-bold text-emerald-500">↔</div>
              <div className="text-center">
                <div className="text-xs font-display font-bold text-slate-500 mb-2">Small Letter</div>
                <LetterBlock3D
                  letter={activePair.lower}
                  color={activePair.accent}
                  shadowColor={activePair.shadowColor}
                  size="xl"
                  onClick={() => audio.speak(`Small ${activePair.lower}`)}
                />
              </div>
              <div className="flex flex-col items-center">
                <AlphabetArt letter={activePair.letter} className="w-24 h-24 sm:w-28 sm:h-28" />
                <div className="font-display font-bold text-xl mt-1" style={{ color: activePair.color }}>
                  {activePair.word}
                </div>
                <div className="mt-2">
                  <SpeakButton
                    size="sm"
                    label="Hear Pair"
                    onClick={() =>
                      audio.speak(`Capital ${activePair.letter} and small ${activePair.lower}, for ${activePair.word}.`)
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* All 26 Pairs Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-2.5">
            {ALPHABET_DATA.map((item) => {
              const selected = activePair.letter === item.letter;
              return (
                <button
                  key={item.letter}
                  type="button"
                  onClick={() => {
                    setActivePair(item);
                    audio.playSfx('click');
                    audio.speak(`Capital ${item.letter}, small ${item.lower}.`);
                  }}
                  className={`toy-btn relative h-16 rounded-2xl font-display font-bold text-2xl flex items-center justify-center gap-0.5 cursor-pointer border-2 ${
                    selected
                      ? 'text-white border-white scale-105'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'
                  }`}
                  style={
                    selected
                      ? { backgroundColor: item.color, boxShadow: `0 4px 0 ${item.shadowColor}` }
                      : { boxShadow: '0 3px 0 #E2E8F0' }
                  }
                >
                  <span>{item.letter}</span>
                  <span className={selected ? 'text-white/90' : 'text-slate-400'}>{item.lower}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : done ? (
        <RoundCompleteCard
          title="Pair Pro!"
          subtitle="You know your capital and small letters!"
          starsEarned={score >= 70 ? 3 : score >= 50 ? 2 : 1}
          coinsEarned={(score >= 70 ? 3 : score >= 50 ? 2 : 1) * 10 + 10}
          extraStats={[{ label: 'Score', value: `${score} pts` }]}
          onPlayAgain={startTest}
          onHome={onBack}
        />
      ) : (
        currentQ && (
          <div className="bg-white rounded-[2.25rem] p-6 sm:p-8 border-4 border-emerald-200 toy-shadow text-center">
            <div className="text-sm font-display font-bold text-emerald-600 mb-2">
              Question {qIdx + 1} of {TEST_LENGTH} · Score: {score}
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-800 mb-5">
              {askLower
                ? `Pick the small letter for capital "${currentQ.letter}"`
                : `Pick the capital letter for small "${currentQ.lower}"`}
            </h2>

            <div className="flex flex-col items-center gap-3 mb-7">
              <LetterBlock3D
                letter={askLower ? currentQ.letter : currentQ.lower}
                color={currentQ.color}
                shadowColor={currentQ.shadowColor}
                size="xl"
                onClick={() => audio.speak(askLower ? currentQ.letter : currentQ.lower)}
              />
              <button
                type="button"
                onClick={() =>
                  audio.speak(
                    askLower
                      ? `Find the small letter for capital ${currentQ.letter}.`
                      : `Find the capital letter for small ${currentQ.lower}.`
                  )
                }
                className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-sky-600 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Repeat Voice</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {options.map((opt) => {
                const isCorrect = picked === opt.letter;
                const isWrong = wrong === opt.letter;
                return (
                  <button
                    key={opt.letter}
                    type="button"
                    onClick={() => chooseOption(opt)}
                    className={`toy-btn relative h-24 rounded-3xl font-display font-bold text-5xl text-white flex items-center justify-center cursor-pointer ${
                      isCorrect ? 'bg-emerald-500 scale-105' : isWrong ? 'bg-rose-500 animate-wiggle' : ''
                    }`}
                    style={
                      isCorrect
                        ? { boxShadow: '0 6px 0 #047857' }
                        : isWrong
                        ? { boxShadow: '0 6px 0 #BE123C' }
                        : { backgroundColor: opt.color, boxShadow: `0 6px 0 ${opt.shadowColor}` }
                    }
                  >
                    {isCorrect && <CheckCircle2 className="w-6 h-6 absolute top-2 right-2" />}
                    <span className="letter-3d-white">{askLower ? opt.lower : opt.letter}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )
      )}
    </div>
  );
};
