import React, { useState } from 'react';
import { Award, CheckCircle2, Music, RotateCcw, Timer, Volume2, VolumeX } from 'lucide-react';
import { BADGES_META } from '../data/alphabet';
import { audio } from '../utils/audio';
import { AppSettings, ProgressState } from '../utils/storage';
import { GameHeader } from './SharedUI';
import { PWAInstallButton } from './PWAControls';

interface SettingsViewProps {
  progress: ProgressState;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onResetProgress: () => void;
  onBack: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  progress,
  onUpdateSettings,
  onResetProgress,
  onBack,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const s = progress.settings;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-8">
      <GameHeader
        title="Parent Settings & Badges"
        subtitle="Customize voice, music, timers, and check learning progress"
        accentColor="#7C3AED"
        onBack={onBack}
      />

      {/* Audio & Voice Controls */}
      <div className="bg-white rounded-[2rem] p-6 border-2 border-slate-200 toy-shadow space-y-5">
        <h2 className="text-xl font-display font-bold text-slate-800">Child Profile &amp; Audio</h2>

        <div>
          <label htmlFor="child-name" className="block text-sm font-display font-bold text-slate-700 mb-1.5">
            Child&apos;s First Name
          </label>
          <input
            id="child-name"
            type="text"
            maxLength={24}
            value={s.childName}
            onChange={(e) => onUpdateSettings({ childName: e.target.value || 'Little Learner' })}
            className="w-full max-w-xs px-4 py-2.5 rounded-2xl border-2 border-slate-200 font-display font-semibold text-slate-800 focus:border-violet-400 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ToggleCard
            icon={s.voiceEnabled ? <Volume2 className="w-5 h-5 text-sky-600" /> : <VolumeX className="w-5 h-5 text-rose-500" />}
            title="Voice Pronunciation"
            description="Read letters, words, and game prompts aloud"
            enabled={s.voiceEnabled}
            onToggle={() => onUpdateSettings({ voiceEnabled: !s.voiceEnabled })}
          />
          <ToggleCard
            icon={<Volume2 className="w-5 h-5 text-emerald-600" />}
            title="Sound Effects"
            description="Cheerful chimes for correct answers & pops"
            enabled={s.sfxEnabled}
            onToggle={() => onUpdateSettings({ sfxEnabled: !s.sfxEnabled })}
          />
          <ToggleCard
            icon={<Music className="w-5 h-5 text-fuchsia-600" />}
            title="Background Music"
            description="Soft gentle music-box melody while playing"
            enabled={s.musicEnabled}
            onToggle={() => onUpdateSettings({ musicEnabled: !s.musicEnabled })}
          />
          <ToggleCard
            icon={<Timer className="w-5 h-5 text-amber-600" />}
            title="Quiz Countdown Timer"
            description="Add an optional timer to each quiz question"
            enabled={s.quizTimerEnabled}
            onToggle={() => onUpdateSettings({ quizTimerEnabled: !s.quizTimerEnabled })}
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <div className="flex-1 min-w-[220px]">
            <div className="flex justify-between text-sm font-display font-bold text-slate-700 mb-1">
              <span>Voice Speed</span>
              <span className="tabular-nums">{s.speechRate.toFixed(2)}x</span>
            </div>
            <input
              type="range"
              min="0.65"
              max="1.15"
              step="0.05"
              value={s.speechRate}
              onChange={(e) => onUpdateSettings({ speechRate: Number(e.target.value) })}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>
          <button
            type="button"
            onClick={() => audio.speak('A is for Apple! B is for Ball! Let us play together!', { rate: s.speechRate })}
            className="toy-btn px-5 py-2.5 rounded-2xl bg-sky-500 text-white font-display font-bold text-sm cursor-pointer"
            style={{ boxShadow: '0 4px 0 #0284C7' }}
          >
            Test Voice
          </button>
        </div>

        {s.quizTimerEnabled && (
          <div className="pt-1">
            <label htmlFor="timer-sec" className="text-sm font-display font-bold text-slate-700 mr-3">
              Seconds per quiz question:
            </label>
            <select
              id="timer-sec"
              value={s.quizTimerSeconds}
              onChange={(e) => onUpdateSettings({ quizTimerSeconds: Number(e.target.value) })}
              className="px-3 py-1.5 rounded-xl border-2 border-slate-200 font-display font-semibold text-slate-700"
            >
              <option value={10}>10 seconds</option>
              <option value={15}>15 seconds</option>
              <option value={20}>20 seconds</option>
              <option value={30}>30 seconds</option>
            </select>
          </div>
        )}
      </div>

      {/* App Install Card */}
      <PWAInstallButton variant="card" />

      {/* Achievement Badges */}
      <div className="bg-white rounded-[2rem] p-6 border-2 border-amber-200 toy-shadow">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-xl font-display font-bold text-slate-800 inline-flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-500" />
            Achievement Badges ({progress.badges.length}/{BADGES_META.length})
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BADGES_META.map((b) => {
            const earned = progress.badges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-2xl p-4 text-center border-2 transition-all ${
                  earned ? 'bg-amber-50 border-amber-300' : 'bg-slate-50 border-slate-200 opacity-60'
                }`}
              >
                <div
                  className="w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: earned ? b.color : '#94A3B8' }}
                >
                  {earned ? <CheckCircle2 className="w-6 h-6" /> : <Award className="w-6 h-6" />}
                </div>
                <div className="font-display font-bold text-sm text-slate-800">{b.title}</div>
                <div className="text-xs font-semibold text-slate-500 mt-0.5">{b.description}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safe Progress Reset */}
      <div className="bg-white rounded-[2rem] p-6 border-2 border-rose-200 toy-shadow flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg text-slate-800">Reset Saved Progress</h3>
          <p className="text-sm font-semibold text-slate-500">
            Clears stars, coins, traced letters, and badges from this device.
          </p>
        </div>
        {confirmReset ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
                audio.playSfx('click');
              }}
              className="toy-btn px-4 py-2 rounded-xl bg-rose-500 text-white font-display font-bold text-sm cursor-pointer"
              style={{ boxShadow: '0 3px 0 #BE123C' }}
            >
              Yes, Reset All
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-display font-bold text-sm cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 font-display font-bold text-sm hover:bg-rose-100 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Progress</span>
          </button>
        )}
      </div>
    </div>
  );
};

interface ToggleCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}

const ToggleCard: React.FC<ToggleCardProps> = ({ icon, title, description, enabled, onToggle }) => (
  <button
    type="button"
    onClick={() => {
      audio.playSfx('click');
      onToggle();
    }}
    className={`text-left rounded-2xl p-4 border-2 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
      enabled ? 'bg-violet-50/70 border-violet-300' : 'bg-slate-50 border-slate-200'
    }`}
  >
    <div className="flex items-start gap-3">
      <div className="mt-0.5 shrink-0">{icon}</div>
      <div>
        <div className="font-display font-bold text-sm text-slate-800">{title}</div>
        <div className="text-xs font-semibold text-slate-500">{description}</div>
      </div>
    </div>
    <div
      className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
        enabled ? 'bg-emerald-500' : 'bg-slate-300'
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </div>
  </button>
);
