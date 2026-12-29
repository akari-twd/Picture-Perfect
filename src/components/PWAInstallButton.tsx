import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'hero';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'compact' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Automatically suppress once running as an installed standalone app
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  const buttonClasses =
    variant === 'hero'
      ? 'inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#0D6E6E] hover:bg-[#0A5757] text-white font-display font-bold text-[15px] border-[3px] border-[#231F20] shadow-[0_4px_0_#231F20] active:translate-y-0.5 transition-all whitespace-nowrap'
      : 'inline-flex items-center gap-1.5 h-10 px-3 rounded-2xl bg-[#0D6E6E] hover:bg-[#0A5757] text-white font-display font-semibold text-[13.5px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all whitespace-nowrap';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Install Picture Perfect app"
        title="Install app for offline play & automatic updates"
        className={buttonClasses}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{variant === 'hero' ? 'Install App (Auto-Updates)' : 'Install'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 bg-[#1B2630]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Install Picture Perfect"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] rounded-3xl bg-white border-[3px] border-[#231F20] shadow-[0_10px_0_rgba(0,0,0,0.22)] p-6 text-left animate-pop-in"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#E6F7F4] border-2 border-[#0D6E6E] flex items-center justify-center text-[#0D6E6E]">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-[20px] text-[#2B2524]">
                  Install Picture Perfect
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install guide"
                className="w-8 h-8 rounded-xl bg-[#EEF5F9] hover:bg-[#DCEAF2] flex items-center justify-center text-[#2B2524]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="space-y-2.5 text-[14px] font-bold text-[#425563] leading-relaxed">
                <p>Install directly onto your iPhone or iPad home screen with automatic updates:</p>
                <p>
                  <strong className="text-[#231F20]">1.</strong> Open this link in{' '}
                  <strong>Safari</strong> and tap the <strong>Share</strong> icon.
                </p>
                <p>
                  <strong className="text-[#231F20]">2.</strong> Tap{' '}
                  <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 text-[14px] font-bold text-[#425563] leading-relaxed">
                <p>
                  Install Picture Perfect on Android or Desktop so all game assets cache offline and{' '}
                  <strong className="text-[#0D6E6E]">
                    update automatically without ever uninstalling
                  </strong>
                  :
                </p>
                <p>
                  <strong className="text-[#231F20]">1.</strong> Open the app URL directly in{' '}
                  <strong>Chrome</strong>.
                </p>
                <p>
                  <strong className="text-[#231F20]">2.</strong> Tap the browser menu (
                  <strong>⋮</strong>) and choose <strong>Install app</strong> (or{' '}
                  <strong>Add to Home screen</strong>).
                </p>
                <p className="text-[12.5px] text-[#5D7282]">
                  Once installed, every new level or update loads automatically the next time you
                  open the app—no APK reinstall needed.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full mt-5 py-2.5 rounded-2xl bg-[#0D6E6E] hover:bg-[#095959] text-white font-display font-bold text-[15px] border-2 border-[#231F20] shadow-[0_3px_0_#231F20] active:translate-y-0.5 transition-all"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-[#B45309] border-2 border-[#231F20] px-3 py-1.5 text-[12px] font-extrabold text-white shadow-[0_3px_0_#231F20]">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline Mode — Playing from cached assets</span>
    </div>
  );
};
