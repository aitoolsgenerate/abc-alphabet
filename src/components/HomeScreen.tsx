import React from 'react';
import {
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  Coins,
  HelpCircle,
  Layers,
  ListOrdered,
  MousePointerClick,
  PenTool,
  Play,
  Puzzle,
  Search,
  Settings,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ALPHABET_DATA, GameId, GAMES_META } from '../data/alphabet';
import { audio } from '../utils/audio';
import { getPlayerLevel, ProgressState } from '../utils/storage';
import { LetterBlock3D } from './SharedUI';
import heroMeadow from '../assets/images/hero_abc_meadow_1797764462591.jpg';
import owlMascot from '../assets/images/mascot_buddy_owl_1797764460245.jpg';
import friendsGroup from '../assets/images/mascot_friends_group_1797764462856.jpg';

interface HomeScreenProps {
  progress: ProgressState;
  soundOn: boolean;
  onToggleSound: () => void;
  onOpenGame: (game: GameId) => void;
  onClaimDaily: () => void;
}

const GAME_ICONS: Record<string, React.ReactNode> = {
  learn: <BookOpen className="w-7 h-7" />,
  tracing: <PenTool className="w-7 h-7" />,
  matching: <Puzzle className="w-7 h-7" />,
  find: <Search className="w-7 h-7" />,
  missing: <HelpCircle className="w-7 h-7" />,
  memory: <Brain className="w-7 h-7" />,
  quiz: <Award className="w-7 h-7" />,
  order: <ListOrdered className="w-7 h-7" />,
  cases: <Layers className="w-7 h-7" />,
  balloon: <MousePointerClick className="w-7 h-7" />,
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  progress,
  soundOn,
  onToggleSound,
  onOpenGame,
  onClaimDaily,
}) => {
  const levelInfo = getPlayerLevel(progress.stars);
  const heroLetters = [
    ALPHABET_DATA[0], // A
    ALPHABET_DATA[1], // B
    ALPHABET_DATA[2], // C
    ALPHABET_DATA[3], // D
    ALPHABET_DATA[4], // E
  ];

  const dc = progress.dailyChallenge;
  const dcReady = dc.progress >= dc.target && !dc.claimed;

  return (
    <div className="space-y-8 pb-8">
      {/* Hero Banner with sunny meadow 3D illustration */}
      <section className="relative rounded-[2.5rem] overflow-hidden border-4 border-white toy-shadow min-h-[380px] sm:min-h-[420px] flex items-center">
        <img
          src={heroMeadow}
          alt="Sunny rainbow storybook meadow"
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(14,165,233,0.72) 0%, rgba(14,165,233,0.42) 52%, rgba(255,255,255,0.18) 100%)',
          }}
        />

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-6 p-6 sm:p-10 items-center">
          <div className="text-center lg:text-left">
            {/* Clickable 3D ABC Blocks */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 mb-5">
              {heroLetters.map((item, idx) => (
                <div
                  key={item.letter}
                  className="animate-float-gentle"
                  style={{ animationDelay: `${idx * 0.22}s` }}
                >
                  <LetterBlock3D
                    letter={item.letter}
                    color={item.color}
                    shadowColor={item.shadowColor}
                    size="md"
                    onClick={() => {
                      audio.playSfx('star');
                      audio.speak(`${item.letter} is for ${item.word}!`);
                    }}
                  />
                </div>
              ))}
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-[3.4rem] font-display font-bold text-white leading-[1.08] letter-3d-white text-balance">
              ABC Alphabet Learning Games
            </h1>
            <p className="mt-3 text-lg sm:text-xl font-display font-semibold text-amber-100 drop-shadow-sm">
              Learn Letters, Play Games &amp; Have Fun!
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => {
                  audio.playSfx('star');
                  audio.speak('Welcome! Let us learn the alphabet together!');
                  onOpenGame('learn');
                }}
                className="toy-btn inline-flex items-center gap-2.5 px-8 py-4 rounded-3xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-display font-bold text-xl cursor-pointer"
                style={{ boxShadow: '0 6px 0 #B45309, 0 14px 26px rgba(15,23,42,0.22)' }}
              >
                <Play className="w-6 h-6 fill-slate-900" />
                <span>Start Learning</span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                className="toy-btn inline-flex items-center gap-2 px-5 py-3.5 rounded-3xl bg-white/95 text-slate-800 font-display font-bold text-base cursor-pointer"
                style={{ boxShadow: '0 5px 0 rgba(15,23,42,0.16)' }}
              >
                {soundOn ? (
                  <Volume2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <VolumeX className="w-5 h-5 text-rose-500" />
                )}
                <span>{soundOn ? 'Sound ON' : 'Sound OFF'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  audio.playSfx('click');
                  onOpenGame('settings');
                }}
                className="toy-btn inline-flex items-center gap-2 px-5 py-3.5 rounded-3xl bg-white/95 text-slate-800 font-display font-bold text-base cursor-pointer"
                style={{ boxShadow: '0 5px 0 rgba(15,23,42,0.16)' }}
              >
                <Settings className="w-5 h-5 text-violet-600" />
                <span>Parents</span>
              </button>
            </div>
          </div>

          {/* Cute Waving Owl Mascot */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-64 h-64 rounded-[2.5rem] overflow-hidden border-4 border-white/90 shadow-2xl bg-sky-200 animate-float-slow">
              <img
                src={owlMascot}
                alt="Cute baby owl mascot waving hello"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Progress & Daily Challenge Row */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-5">
        <div className="bg-white rounded-[2rem] p-5 sm:p-6 border-2 border-sky-200 toy-shadow">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xl font-display font-bold text-slate-800">
                Hi, {progress.settings.childName}!
              </h2>
              <p className="text-sm font-semibold text-slate-500">
                Level: <span className="text-sky-600 font-bold">{levelInfo.label}</span> ·{' '}
                {progress.learnedLetters.length}/26 letters explored
              </p>
            </div>
            <div className="flex items-center gap-3 font-display font-bold text-base tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-amber-600">
                <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                {progress.stars}
              </span>
              <span className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1.5 text-yellow-700">
                <Coins className="w-5 h-5 text-amber-500" />
                {progress.coins}
              </span>
            </div>
          </div>
          <div className="h-4 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400 transition-all duration-500"
              style={{ width: `${Math.max(6, levelInfo.progressPct)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-bold text-slate-400 mt-1.5">
            <span>{progress.stars} stars earned</span>
            <span>Next goal: {levelInfo.nextAt} stars</span>
          </div>
        </div>

        {/* Daily Learning Challenge */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-[2rem] p-5 sm:p-6 border-2 border-amber-200 toy-shadow flex flex-col justify-between gap-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-display font-bold text-amber-700">Daily Challenge</div>
              <h3 className="text-lg font-display font-bold text-slate-800 mt-0.5">{dc.title}</h3>
            </div>
            <div className="inline-flex items-center gap-1 font-display font-bold text-amber-700 text-sm shrink-0">
              <Coins className="w-4 h-4 text-amber-500" />
              <span>+{dc.rewardCoins}</span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 h-3 rounded-full bg-white border border-amber-200 overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, (dc.progress / dc.target) * 100)}%` }}
              />
            </div>
            {dc.claimed ? (
              <span className="inline-flex items-center gap-1 text-xs font-display font-bold text-emerald-700 shrink-0">
                <CheckCircle2 className="w-4 h-4" />
                Claimed!
              </span>
            ) : dcReady ? (
              <button
                type="button"
                onClick={() => {
                  audio.playSfx('victory');
                  onClaimDaily();
                }}
                className="toy-btn px-4 py-1.5 rounded-xl bg-emerald-500 text-white font-display font-bold text-xs cursor-pointer shrink-0"
                style={{ boxShadow: '0 3px 0 #047857' }}
              >
                Claim Coins
              </button>
            ) : (
              <span className="text-xs font-display font-bold text-slate-500 tabular-nums shrink-0">
                {dc.progress}/{dc.target}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* All 10 Interactive Games Grid */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-800">
              Choose a Game to Play
            </h2>
            <p className="text-sm sm:text-base font-semibold text-slate-500">
              10 fun alphabet games designed for ages 3 to 8
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {GAMES_META.map((game, idx) => {
            const gameStars = progress.gameStars[game.id] || 0;
            return (
              <button
                key={game.id}
                type="button"
                onClick={() => {
                  audio.playSfx('click');
                  onOpenGame(game.id);
                }}
                className="toy-btn group text-left rounded-[1.85rem] bg-white border-2 p-5 flex flex-col justify-between gap-4 cursor-pointer h-full"
                style={{
                  borderColor: `${game.color}40`,
                  boxShadow: `0 6px 0 ${game.color}2E, 0 12px 22px rgba(15,23,42,0.06)`,
                }}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div
                      className="w-13 h-13 rounded-2xl text-white flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3"
                      style={{
                        backgroundColor: game.color,
                        boxShadow: `0 4px 0 ${game.shadow}`,
                      }}
                    >
                      {GAME_ICONS[game.id]}
                    </div>
                    <span className="text-xs font-display font-bold text-slate-400 tabular-nums">
                      #{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-slate-800 leading-snug">
                    {game.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-1.5 leading-relaxed">
                    {game.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-xs font-bold text-slate-400">{game.ageHint}</span>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= gameStars
                            ? 'fill-amber-400 text-amber-500'
                            : 'fill-slate-100 text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Cute Animal Friends Showcase Banner */}
      <section className="rounded-[2.25rem] bg-white border-2 border-emerald-200 toy-shadow overflow-hidden grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] items-stretch">
        <div className="h-56 md:h-auto overflow-hidden bg-sky-100">
          <img
            src={friendsGroup}
            alt="Cute cartoon fox, elephant, bunny, and parrot friends waving"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="p-6 sm:p-8 flex flex-col justify-center gap-3">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-800">
            Learn With Your Animal Friends!
          </h2>
          <p className="text-sm sm:text-base font-semibold text-slate-600 leading-relaxed">
            Hear every letter spoken aloud, trace with rainbow crayons, pop sunny balloons, and earn
            golden stars and achievement badges right in your browser.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                audio.playSfx('click');
                onOpenGame('balloon');
              }}
              className="toy-btn px-5 py-2.5 rounded-2xl bg-fuchsia-500 text-white font-display font-bold text-sm cursor-pointer"
              style={{ boxShadow: '0 4px 0 #A21CAF' }}
            >
              Play Balloon Pop
            </button>
            <button
              type="button"
              onClick={() => {
                audio.playSfx('click');
                onOpenGame('tracing');
              }}
              className="toy-btn px-5 py-2.5 rounded-2xl bg-pink-500 text-white font-display font-bold text-sm cursor-pointer"
              style={{ boxShadow: '0 4px 0 #BE185D' }}
            >
              Try Letter Tracing
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
