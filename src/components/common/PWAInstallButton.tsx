import * as React from 'react';
import { createPortal } from 'react-dom';
import { Download, Smartphone, Share, PlusSquare, Monitor, X, CheckCircle2 } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'navbar' | 'compact' | 'full';
  darkMode?: boolean;
  onActionComplete?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'navbar',
  darkMode,
  onActionComplete,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = React.useState(false);

  // Suppress button when already running as an installed standalone app
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted && onActionComplete) {
        onActionComplete();
      }
      return;
    }

    setShowGuide(true);
  };

  const buttonClasses = (() => {
    if (variant === 'full') {
      return 'w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors cursor-pointer';
    }
    if (variant === 'compact') {
      return 'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-xs font-bold transition-colors cursor-pointer';
    }
    return darkMode
      ? 'flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-700/70 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-900/60 text-xs sm:text-sm font-bold transition-colors cursor-pointer'
      : 'flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs sm:text-sm font-bold transition-colors cursor-pointer';
  })();

  const label = isIOS ? 'Install on iOS' : 'Install App';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={buttonClasses}
        aria-label="Install SmartProcure App"
        title="Install SmartProcure App on your device"
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span className={variant === 'compact' ? 'hidden sm:inline' : ''}>{label}</span>
      </button>

      {showGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
            onClick={() => setShowGuide(false)}
          >
            <div
              className="w-full max-w-md rounded-2xl bg-white dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="px-5 py-4 bg-emerald-600 text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                    <Smartphone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold tracking-tight">
                      Install SmartProcure App
                    </h3>
                    <p className="text-xs text-emerald-100">
                      Fast home-screen access & offline support
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
                  aria-label="Close install instructions"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 space-y-4 text-sm text-slate-700 dark:text-neutral-300">
                {isIOS ? (
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      iPhone & iPad (Safari)
                    </p>
                    <ol className="space-y-2.5 text-sm">
                      <li className="flex items-start gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          1
                        </span>
                        <span>
                          Tap the <strong className="inline-flex items-center gap-1 text-slate-900 dark:text-white"><Share className="h-3.5 w-3.5 text-emerald-600" /> Share</strong> button in the Safari toolbar.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          2
                        </span>
                        <span>
                          Scroll down and tap <strong className="inline-flex items-center gap-1 text-slate-900 dark:text-white"><PlusSquare className="h-3.5 w-3.5 text-emerald-600" /> Add to Home Screen</strong>.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          3
                        </span>
                        <span>
                          Tap <strong className="text-slate-900 dark:text-white">Add</strong> to launch SmartProcure like a native app.
                        </span>
                      </li>
                    </ol>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                        <Smartphone className="h-4 w-4 text-emerald-600" />
                        <span>Android (Chrome / Edge)</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                        Open SmartProcure directly in Chrome, tap the menu (<strong className="text-slate-800 dark:text-neutral-200">⋮</strong>) in the top right, and select <strong className="text-slate-800 dark:text-neutral-200">Install app</strong> or <strong className="text-slate-800 dark:text-neutral-200">Add to Home screen</strong>.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                        <Monitor className="h-4 w-4 text-emerald-600" />
                        <span>Desktop (Chrome / Edge)</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                        Open the app in its own browser tab and click the <strong className="text-slate-800 dark:text-neutral-200">Install SmartProcure</strong> icon in the address bar.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                        <Share className="h-4 w-4 text-emerald-600" />
                        <span>iPhone / iPad (Safari)</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                        Tap <strong className="text-slate-800 dark:text-neutral-200">Share</strong> in Safari and choose <strong className="text-slate-800 dark:text-neutral-200">Add to Home Screen</strong>.
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-3 py-2 rounded-xl">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Works in standalone full-screen mode with offline caching.</span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-slate-800 dark:text-neutral-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
