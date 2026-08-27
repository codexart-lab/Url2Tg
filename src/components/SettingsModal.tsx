import React, { useState, useEffect } from 'react';
import { Settings, Key, Send, ShieldCheck, Check, AlertCircle, RefreshCw } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (customToken: string, customChatId: string) => void;
  initialToken: string;
  initialChatId: string;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialToken,
  initialChatId,
}) => {
  const [botToken, setBotToken] = useState(initialToken);
  const [chatId, setChatId] = useState(initialChatId);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setBotToken(initialToken);
    setChatId(initialChatId);
  }, [initialToken, initialChatId]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(botToken.trim(), chatId.trim());
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  const handleReset = () => {
    setBotToken('');
    setChatId('');
    onSave('', '');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Telegram Bot Settings
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Configure live destination for interactive preview
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
              <Key className="w-3.5 h-3.5 text-sky-500" />
              <span>Telegram Bot Token</span>
            </label>
            <input
              type="password"
              value={botToken}
              onChange={(e) => setBotToken(e.target.value)}
              placeholder="e.g. 123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
            />
            <p className="text-[11px] text-slate-500">
              Obtained from @BotFather on Telegram. Stored in your client session only.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
              <Send className="w-3.5 h-3.5 text-sky-500" />
              <span>Telegram Chat / Channel ID</span>
            </label>
            <input
              type="text"
              value={chatId}
              onChange={(e) => setChatId(e.target.value)}
              placeholder="e.g. 987654321 or -1001234567890"
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
            />
            <p className="text-[11px] text-slate-500">
              Numeric Chat ID, Group ID, or Channel ID (with @bot added as Admin).
            </p>
          </div>

          <div className="p-3 bg-sky-50/50 dark:bg-slate-950/60 rounded-xl border border-sky-200/60 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
            <div className="font-semibold text-slate-900 dark:text-slate-200 flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Sandbox & Environment Mode:</span>
            </div>
            <p>
              If left blank, URL2TG operates in safe <strong>Sandbox Mode</strong> (simulates Telegram confirmation while performing 100% genuine remote URL fetching and SSRF checking).
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-medium text-slate-500 hover:text-rose-500 transition-colors"
            >
              Reset to Sandbox
            </button>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-750 transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center space-x-1.5 px-5 py-2 text-xs font-bold rounded-xl bg-sky-500 hover:bg-sky-600 text-white transition-colors shadow-sm cursor-pointer"
              >
                {saved ? <Check className="w-3.5 h-3.5" /> : null}
                <span>{saved ? 'Saved!' : 'Save Settings'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
