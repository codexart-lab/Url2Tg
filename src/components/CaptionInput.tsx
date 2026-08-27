import React from 'react';
import { MessageSquareText } from 'lucide-react';

interface CaptionInputProps {
  caption: string;
  onChange: (caption: string) => void;
  disabled?: boolean;
  maxLength?: number;
}

export const CaptionInput: React.FC<CaptionInputProps> = ({
  caption,
  onChange,
  disabled = false,
  maxLength = 1024,
}) => {
  const currentLength = caption.length;
  const isNearLimit = currentLength > maxLength * 0.9;
  const isOverLimit = currentLength > maxLength;

  return (
    <div className="w-full bg-white/90 dark:bg-slate-900/90 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-4 shadow-sm space-y-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor="input-caption"
          className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5"
        >
          <MessageSquareText className="w-3.5 h-3.5 text-indigo-500" />
          <span>Telegram Message Caption</span>
          <span className="text-[11px] font-normal text-slate-400 lowercase">(optional)</span>
        </label>

        {/* Character Counter */}
        <span
          className={`text-xs font-mono font-medium ${
            isOverLimit
              ? 'text-rose-500 font-bold'
              : isNearLimit
              ? 'text-amber-500'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          {currentLength} / {maxLength}
        </span>
      </div>

      <div className="relative">
        <textarea
          id="input-caption"
          rows={2}
          value={caption}
          onChange={(e) => {
            if (e.target.value.length <= maxLength) {
              onChange(e.target.value);
            }
          }}
          disabled={disabled}
          placeholder="Add a caption (optional)... (e.g. My holiday vlog #travel 4K)"
          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none font-sans"
        />
      </div>
    </div>
  );
};
