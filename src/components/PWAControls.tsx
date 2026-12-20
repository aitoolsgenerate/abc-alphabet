import React, { useState } from 'react';
import { Download, Share, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../utils/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'compact' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Never show install button once running as an installed standalone app
  if (isInstalled) return null;

  if (variant === 'card') {
    if (!isInstallable && !isIOS) {
      return (
        <div className="rounded-2xl p-4 bg-sky-50 border-2 border-sky-200 flex items-start gap-3">
          <Download className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" />
          <div>
            <div className="font-display font-bold text-sm text-slate-800">Install on Your Phone or Tablet</div>
            <p className="text-xs font-semibold text-slate-600 mt-0.5">
              In Chrome on Android, open the browser menu (three dots) and tap <strong>Install app</strong> or{' '}
              <strong>Add to Home screen</strong> to play fullscreen and offline.
            </p>
          </div>
        </div>
      );
    }

    return (
      <>
        <div className="rounded-2xl p-4 bg-sky-50 border-2 border-sky-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Download className="w-5 h-5 text-sky-600 mt-0.5 shrink-0" />
            <div>
              <div className="font-display font-bold text-sm text-slate-800">Install ABC Games App</div>
              <div className="text-xs font-semibold text-slate-600">
                Add to your home screen for fullscreen and offline play.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => (isInstallable ? install() : setShowIOSGuide(true))}
            className="toy-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500 text-white font-display font-bold text-sm cursor-pointer shrink-0 whitespace-nowrap"
            style={{ boxShadow: '0 3px 0 #0284C7' }}
          >
            <Download className="w-4 h-4" />
            <span>{isInstallable ? 'Install App' : 'How to Install'}</span>
          </button>
        </div>
        {showIOSGuide && <IOSInstallModal onClose={() => setShowIOSGuide(false)} />}
      </>
    );
  }

  // Compact header button (only appears when installable or on iOS Safari)
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        aria-label="Install ABC Games app"
        title="Install App"
        className="toy-btn inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-sky-500 text-white font-display font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer"
        style={{ boxShadow: '0 3px 0 #0284C7' }}
      >
        <Download className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Install</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label="Install ABC Games on iOS"
          title="Install on iPhone or iPad"
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 font-display font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Install</span>
        </button>
        {showIOSGuide && <IOSInstallModal onClose={() => setShowIOSGuide(false)} />}
      </>
    );
  }

  return null;
};

const IOSInstallModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
    <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border-2 border-sky-200 animate-pop-in">
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="text-xl font-display font-bold text-slate-800">Install on iPhone / iPad</h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close instructions"
          className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <ol className="space-y-2.5 text-sm font-semibold text-slate-600">
        <li className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-bold text-xs flex items-center justify-center shrink-0">
            1
          </span>
          <span>
            Tap the <Share className="inline w-4 h-4 text-sky-600" /> <strong>Share</strong> button in Safari.
          </span>
        </li>
        <li className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-bold text-xs flex items-center justify-center shrink-0">
            2
          </span>
          <span>
            Scroll down and choose <strong>Add to Home Screen</strong>.
          </span>
        </li>
        <li className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-sky-100 text-sky-700 font-bold text-xs flex items-center justify-center shrink-0">
            3
          </span>
          <span>
            Tap <strong>Add</strong> to play ABC Games fullscreen!
          </span>
        </li>
      </ol>
      <button
        type="button"
        onClick={onClose}
        className="toy-btn mt-5 w-full rounded-2xl bg-sky-500 py-2.5 text-sm font-display font-bold text-white cursor-pointer"
        style={{ boxShadow: '0 4px 0 #0284C7' }}
      >
        Got It
      </button>
    </div>
  </div>
);

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-50 inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-4 py-2.5 text-xs sm:text-sm font-display font-bold text-white shadow-lg border-2 border-white/60"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>Offline Mode — Playing saved game files</span>
    </div>
  );
};
