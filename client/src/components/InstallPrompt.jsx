import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const DISMISS_KEY = "quotarc-install-dismissed";

// Shows a small "Install Quotarc app" banner on the landing page and
// dashboard when the browser offers installation (Android/Chrome).
// Hidden when already installed, dismissed before, or on other pages.
// iOS Safari has no install prompt, so nothing is shown there.
export default function InstallPrompt() {
  const { pathname } = useLocation();
  const [promptEvent, setPromptEvent] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (event) => {
      event.preventDefault();
      setPromptEvent(event);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  }, []);

  useEffect(() => {
    if (!promptEvent) return;
    const installed =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      dismissed = false;
    }
    setVisible(!installed && !dismissed);
  }, [promptEvent]);

  if (!visible || (pathname !== "/" && pathname !== "/dashboard")) return null;

  const install = async () => {
    if (!promptEvent) return;
    promptEvent.prompt();
    try {
      await promptEvent.userChoice;
    } catch {
      // Ignore — banner hides either way.
    }
    setPromptEvent(null);
    setVisible(false);
  };

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors.
    }
    setVisible(false);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 print:hidden">
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
        <img src="/icons/icon-192.png" alt="" className="h-11 w-11 rounded-xl" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900">Install Quotarc app</p>
          <p className="text-xs text-slate-500">
            Add it to your home screen for one-tap quotations.
          </p>
        </div>
        <button
          onClick={install}
          className="shrink-0 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Install
        </button>
        <button
          onClick={dismiss}
          aria-label="Dismiss install banner"
          className="shrink-0 rounded-lg px-2 py-2 text-slate-400 hover:text-slate-600"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
