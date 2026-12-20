/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Coins, Menu, Music, Star, Volume2, VolumeX, X } from 'lucide-react';
import { GameId, GAMES_META } from './data/alphabet';
import { audio } from './utils/audio';
import {
  AppSettings,
  createInitialProgress,
  evaluateBadges,
  loadProgress,
  ProgressState,
  saveProgress,
} from './utils/storage';
import { HomeScreen } from './components/HomeScreen';
import { SettingsView } from './components/SettingsView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import { LearnAbcGame } from './components/games/LearnAbcGame';
import { TracingGame } from './components/games/TracingGame';
import { MatchPicturesGame } from './components/games/MatchPicturesGame';
import { FindLetterGame } from './components/games/FindLetterGame';
import { MissingAlphabetGame } from './components/games/MissingAlphabetGame';
import { MemoryGame } from './components/games/MemoryGame';
import { QuizGame } from './components/games/QuizGame';
import { ArrangeOrderGame } from './components/games/ArrangeOrderGame';
import { CapitalSmallGame } from './components/games/CapitalSmallGame';
import { BalloonPopGame } from './components/games/BalloonPopGame';

const NAV_ITEMS: { id: GameId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'learn', label: 'Learn ABC' },
  { id: 'tracing', label: 'Tracing' },
  { id: 'matching', label: 'Matching' },
  { id: 'find', label: 'Find Letters' },
  { id: 'memory', label: 'Memory Game' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'order', label: 'ABC Order' },
  { id: 'balloon', label: 'Balloon Pop' },
  { id: 'settings', label: 'Settings' },
];

export default function App() {
  const [activeView, setActiveView] = useState<GameId>('home');
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [menuOpen, setMenuOpen] = useState(false);

  // Sync audio preferences whenever settings change
  useEffect(() => {
    audio.syncSettings({
      voiceEnabled: progress.settings.voiceEnabled,
      sfxEnabled: progress.settings.sfxEnabled,
      musicEnabled: progress.settings.musicEnabled,
      speechRate: progress.settings.speechRate,
    });
  }, [progress.settings]);

  // Persist to localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const navigate = useCallback((id: GameId) => {
    audio.stopSpeech();
    setActiveView(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  }, []);

  const toggleMasterSound = () => {
    const anyOn = progress.settings.voiceEnabled || progress.settings.sfxEnabled;
    if (anyOn) {
      audio.stopSpeech();
      updateSettings({ voiceEnabled: false, sfxEnabled: false, musicEnabled: false });
    } else {
      updateSettings({ voiceEnabled: true, sfxEnabled: true });
      audio.playSfx('click');
    }
  };

  const handleLearnLetter = useCallback((letter: string) => {
    setProgress((prev) => {
      if (prev.learnedLetters.includes(letter)) return prev;
      const updated: ProgressState = {
        ...prev,
        learnedLetters: [...prev.learnedLetters, letter],
        coins: prev.coins + 2,
      };
      updated.badges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const handleCompleteTrace = useCallback((letter: string, starsEarned: number, coinsEarned: number) => {
    setProgress((prev) => {
      const traced = prev.tracedLetters.includes(letter)
        ? prev.tracedLetters
        : [...prev.tracedLetters, letter];
      const updated: ProgressState = {
        ...prev,
        tracedLetters: traced,
        stars: prev.stars + starsEarned,
        coins: prev.coins + coinsEarned,
        gameStars: {
          ...prev.gameStars,
          tracing: Math.max(prev.gameStars.tracing || 0, starsEarned),
        },
        dailyChallenge: {
          ...prev.dailyChallenge,
          progress: Math.min(prev.dailyChallenge.target, prev.dailyChallenge.progress + 1),
        },
      };
      updated.badges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const handleBalloonPop = useCallback(() => {
    setProgress((prev) => {
      const updated: ProgressState = {
        ...prev,
        balloonPops: prev.balloonPops + 1,
      };
      updated.badges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const handleFinishRound = useCallback(
    (gameId: string, starsEarned: number, coinsEarned: number, score: number) => {
      setProgress((prev) => {
        const updated: ProgressState = {
          ...prev,
          stars: prev.stars + starsEarned,
          coins: prev.coins + coinsEarned,
          totalGamesPlayed: prev.totalGamesPlayed + 1,
          memoryWins: gameId === 'memory' ? prev.memoryWins + 1 : prev.memoryWins,
          bestQuizScore: gameId === 'quiz' ? Math.max(prev.bestQuizScore, score) : prev.bestQuizScore,
          gameHighScores: {
            ...prev.gameHighScores,
            [gameId]: Math.max(prev.gameHighScores[gameId] || 0, score),
          },
          gameStars: {
            ...prev.gameStars,
            [gameId]: Math.max(prev.gameStars[gameId] || 0, starsEarned),
          },
          dailyChallenge: {
            ...prev.dailyChallenge,
            progress: Math.min(prev.dailyChallenge.target, prev.dailyChallenge.progress + 1),
          },
        };
        updated.badges = evaluateBadges(updated);
        return updated;
      });
    },
    []
  );

  const handleClaimDaily = useCallback(() => {
    setProgress((prev) => {
      if (prev.dailyChallenge.claimed || prev.dailyChallenge.progress < prev.dailyChallenge.target) {
        return prev;
      }
      const updated: ProgressState = {
        ...prev,
        coins: prev.coins + prev.dailyChallenge.rewardCoins,
        dailyChallenge: { ...prev.dailyChallenge, claimed: true },
      };
      updated.badges = evaluateBadges(updated);
      return updated;
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    const fresh = createInitialProgress();
    setProgress(fresh);
    saveProgress(fresh);
  }, []);

  const soundOn = progress.settings.voiceEnabled || progress.settings.sfxEnabled;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Playful Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-sky-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display font-bold text-xl sm:text-2xl text-sky-600 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-amber-400 text-white font-bold shadow-[0_3px_0_#B45309]">
              A
            </span>
            <span>ABC Games</span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`px-2.5 py-1.5 rounded-xl font-display font-semibold text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Stars, Coins, Install, Audio, Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton variant="compact" />
            <div className="hidden sm:inline-flex items-center gap-2.5 text-sm font-display font-bold tabular-nums mr-1">
              <span className="inline-flex items-center gap-1 text-amber-600">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                {progress.stars}
              </span>
              <span className="inline-flex items-center gap-1 text-yellow-700">
                <Coins className="w-4 h-4 text-amber-500" />
                {progress.coins}
              </span>
            </div>

            <button
              type="button"
              onClick={() => updateSettings({ musicEnabled: !progress.settings.musicEnabled })}
              aria-label={progress.settings.musicEnabled ? 'Turn music off' : 'Turn music on'}
              title={progress.settings.musicEnabled ? 'Music ON' : 'Music OFF'}
              className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${
                progress.settings.musicEnabled
                  ? 'bg-fuchsia-100 text-fuchsia-700'
                  : 'bg-slate-100 text-slate-400 hover:text-slate-600'
              }`}
            >
              <Music className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleMasterSound}
              aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
              title={soundOn ? 'Sound ON' : 'Sound OFF'}
              className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${
                soundOn ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-600'
              }`}
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle games menu"
              className="xl:hidden w-9 h-9 rounded-xl bg-sky-500 text-white flex items-center justify-center cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Tablet / Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="xl:hidden border-t border-sky-100 bg-white px-4 py-4 shadow-lg">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-2xl mx-auto">
              <button
                type="button"
                onClick={() => navigate('home')}
                className={`px-3 py-2.5 rounded-xl font-display font-bold text-sm text-left cursor-pointer ${
                  activeView === 'home' ? 'bg-sky-500 text-white' : 'bg-slate-50 text-slate-700'
                }`}
              >
                Home
              </button>
              {GAMES_META.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => navigate(g.id)}
                  className={`px-3 py-2.5 rounded-xl font-display font-bold text-sm text-left cursor-pointer ${
                    activeView === g.id ? 'bg-sky-500 text-white' : 'bg-slate-50 text-slate-700'
                  }`}
                >
                  {g.shortTitle}
                </button>
              ))}
              <button
                type="button"
                onClick={() => navigate('settings')}
                className={`px-3 py-2.5 rounded-xl font-display font-bold text-sm text-left cursor-pointer ${
                  activeView === 'settings' ? 'bg-violet-500 text-white' : 'bg-slate-50 text-slate-700'
                }`}
              >
                Settings
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10">
        {activeView === 'home' && (
          <HomeScreen
            progress={progress}
            soundOn={soundOn}
            onToggleSound={toggleMasterSound}
            onOpenGame={navigate}
            onClaimDaily={handleClaimDaily}
          />
        )}

        {activeView === 'learn' && (
          <LearnAbcGame
            learnedLetters={progress.learnedLetters}
            autoSpeak={progress.settings.autoSpeak}
            onLearnLetter={handleLearnLetter}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'tracing' && (
          <TracingGame
            tracedLetters={progress.tracedLetters}
            onCompleteTrace={handleCompleteTrace}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'matching' && (
          <MatchPicturesGame
            totalStars={progress.stars}
            onFinishRound={handleFinishRound}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'find' && (
          <FindLetterGame
            totalStars={progress.stars}
            onFinishRound={handleFinishRound}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'missing' && (
          <MissingAlphabetGame
            totalStars={progress.stars}
            onFinishRound={handleFinishRound}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'memory' && (
          <MemoryGame
            totalStars={progress.stars}
            onFinishRound={handleFinishRound}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'quiz' && (
          <QuizGame
            quizTimerEnabled={progress.settings.quizTimerEnabled}
            quizTimerSeconds={progress.settings.quizTimerSeconds}
            onFinishRound={handleFinishRound}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'order' && (
          <ArrangeOrderGame
            totalStars={progress.stars}
            onFinishRound={handleFinishRound}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'cases' && (
          <CapitalSmallGame
            onFinishRound={handleFinishRound}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'balloon' && (
          <BalloonPopGame
            totalStars={progress.stars}
            onBalloonPop={handleBalloonPop}
            onFinishRound={handleFinishRound}
            onBack={() => navigate('home')}
          />
        )}

        {activeView === 'settings' && (
          <SettingsView
            progress={progress}
            onUpdateSettings={updateSettings}
            onResetProgress={handleResetProgress}
            onBack={() => navigate('home')}
          />
        )}
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-sky-100 bg-white/70 py-5 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-bold text-slate-500">
          <span>ABC Alphabet Learning Games · Ages 3–8</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="hover:text-sky-600 cursor-pointer"
            >
              All 10 Games
            </button>
            <button
              type="button"
              onClick={() => navigate('settings')}
              className="hover:text-violet-600 cursor-pointer"
            >
              Parent Settings
            </button>
          </div>
        </div>
      </footer>
      {/* Offline status indicator shown only when device loses connectivity */}
      <OfflineIndicator />
    </div>
  );
}
