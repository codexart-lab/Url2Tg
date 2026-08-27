import React, { useState } from 'react';
import { Link2, Clipboard, X, Search, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';

interface UrlInputCardProps {
  url: string;
  onChange: (url: string) => void;
  onDetect: () => void;
  onClear: () => void;
  isDetecting: boolean;
  disabled?: boolean;
}

export const UrlInputCard: React.FC<UrlInputCardProps> = ({
  url,
  onChange,
  onDetect,
  onClear,
  isDetecting,
  disabled = false,
}) => {
  const [pasteError, setPasteError] = useState<string | null>(null);

  // Protocol validation helper
  const getValidationState = (inputUrl: string): { status: 'empty' | 'valid' | 'invalid'; message?: string } => {
    if (!inputUrl.trim()) return { status: 'empty' };

    const trimmed = inputUrl.trim();
    if (
      trimmed.startsWith('file://') ||
      trimmed.startsWith('ftp://') ||
      trimmed.startsWith('data:') ||
      trimmed.startsWith('javascript:') ||
      trimmed.startsWith('blob:')
    ) {
      return { status: 'invalid', message: 'Rejected protocol. Only http:// and https:// URLs are allowed.' };
    }

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return { status: 'invalid', message: 'Only HTTP and HTTPS links are accepted.' };
      }
      return { status: 'valid' };
    } catch {
      return { status: 'invalid', message: 'Malformed URL format.' };
    }
  };

  const validation = getValidationState(url);

  // Handle Clipboard Paste
  const handlePaste = async () => {
    setPasteError(null);
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          onChange(text.trim());
        }
      } else {
        setPasteError('Clipboard access not permitted in this browser.');
      }
    } catch {
      setPasteError('Could not read from clipboard.');
    }
  };

  // Preset quick samples for instant demonstration
  const samplePresets = [
    {
      label: 'Sample Video (MP4)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    },
    {
      label: 'HD Nature Photo (JPG)',
      url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    },
    {
      label: 'Sample PDF Document',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    },
    {
      label: 'Demo ZIP Archive',
      url: 'https://github.com/octocat/Hello-World/archive/refs/heads/master.zip',
    },
  ];

  return (
    <div className="w-full bg-white/90 dark:bg-slate-900/90 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm space-y-3.5 transition-all">
      <div className="flex items-center justify-between">
        <label
          htmlFor="input-url"
          className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5"
        >
          <Link2 className="w-3.5 h-3.5 text-sky-500" />
          <span>Source File Direct URL</span>
        </label>

        {/* Validation Pill */}
        {validation.status === 'valid' && (
          <span className="inline-flex items-center space-x-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/60">
            <CheckCircle2 className="w-3 h-3" />
            <span>Valid Protocol</span>
          </span>
        )}
        {validation.status === 'invalid' && (
          <span className="inline-flex items-center space-x-1 text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-800/60">
            <AlertCircle className="w-3 h-3" />
            <span>Invalid URL</span>
          </span>
        )}
      </div>

      {/* Main URL Input Row */}
      <div className="relative flex items-center">
        <div className="absolute left-3.5 pointer-events-none text-slate-400">
          <Link2 className="w-5 h-5" />
        </div>

        <input
          id="input-url"
          type="url"
          value={url}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && validation.status === 'valid' && !isDetecting && !disabled) {
              e.preventDefault();
              onDetect();
            }
          }}
          disabled={disabled}
          placeholder="Paste direct file URL here... (e.g. https://example.com/video.mp4)"
          className="w-full pl-11 pr-28 py-3.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all font-mono"
        />

        {/* Action Controls Inside Input */}
        <div className="absolute right-2 flex items-center space-x-1.5">
          {url ? (
            <button
              type="button"
              id="btn-clear-url"
              onClick={onClear}
              disabled={disabled}
              aria-label="Clear URL"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              id="btn-paste-url"
              onClick={handlePaste}
              disabled={disabled}
              aria-label="Paste from clipboard"
              className="flex items-center space-x-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-900/60 border border-sky-200 dark:border-sky-800/80 transition-colors"
            >
              <Clipboard className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Paste</span>
            </button>
          )}

          {/* Detect Button */}
          <button
            type="button"
            id="btn-detect-file"
            onClick={onDetect}
            disabled={disabled || isDetecting || validation.status !== 'valid'}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {isDetecting ? (
              <>
                <div className="w-3 h-3 border-2 border-white/20 dark:border-slate-900/20 border-t-white dark:border-t-slate-900 rounded-full animate-spin" />
                <span>Detecting</span>
              </>
            ) : (
              <>
                <Search className="w-3.5 h-3.5" />
                <span>Detect File</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Validation or Paste Error Message */}
      {validation.message && (
        <p className="text-xs text-rose-500 dark:text-rose-400 pl-1 flex items-center space-x-1">
          <span>{validation.message}</span>
        </p>
      )}
      {pasteError && (
        <p className="text-xs text-amber-500 dark:text-amber-400 pl-1">
          {pasteError}
        </p>
      )}

      {/* Quick Sample Chips */}
      <div className="pt-1 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500 mr-1 flex items-center space-x-1">
          <Sparkles className="w-3 h-3 text-amber-500" />
          <span>Try sample:</span>
        </span>
        {samplePresets.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              onChange(preset.url);
            }}
            disabled={disabled}
            className="text-[11px] px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-sky-50 hover:text-sky-600 dark:hover:bg-slate-700 dark:hover:text-sky-300 transition-colors border border-slate-200/60 dark:border-slate-700/60 font-medium"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
};
