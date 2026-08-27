import React, { useState } from 'react';
import { CheckCircle2, XCircle, Copy, Check, RotateCcw, Send, ExternalLink, ShieldAlert } from 'lucide-react';
import { UploadRecord } from '../types';

interface ResultCardProps {
  result: {
    success: boolean;
    data?: Partial<UploadRecord>;
    error?: {
      code: string;
      message: string;
    };
  };
  onReset: () => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onReset }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyDetails = () => {
    if (!result.data) return;
    const summary = `URL2TG Upload Success:
File: ${result.data.filename}
Size: ${result.data.formattedSize || result.data.size + ' B'}
Type: ${result.data.upload_type}
Telegram Message ID: ${result.data.telegram_message_id}
Method: ${result.data.telegram_method || 'sendDocument'}
Date: ${result.data.created_at}`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (result.success && result.data) {
    return (
      <div className="w-full bg-emerald-500/5 dark:bg-emerald-950/20 border-2 border-emerald-500/60 rounded-2xl p-6 shadow-sm space-y-5 animate-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
              <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Upload Complete
              </h3>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                Directly delivered to Telegram
              </p>
            </div>
          </div>

          <button
            type="button"
            id="btn-copy-upload-details"
            onClick={handleCopyDetails}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors shadow-xs"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Summary</span>
              </>
            )}
          </button>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-emerald-500/20">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Filename
            </span>
            <span className="font-mono text-xs font-bold text-slate-900 dark:text-white truncate block mt-0.5" title={result.data.filename}>
              {result.data.filename}
            </span>
          </div>

          <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-emerald-500/20">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Size
            </span>
            <span className="text-xs font-bold text-slate-900 dark:text-white block mt-0.5">
              {result.data.formattedSize || (result.data.size ? `${(result.data.size / 1024 / 1024).toFixed(1)} MB` : 'Detected')}
            </span>
          </div>

          <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-emerald-500/20">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Upload Method
            </span>
            <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400 block mt-0.5">
              {result.data.telegram_method || 'sendDocument'}
            </span>
          </div>

          <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-emerald-500/20">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              TG Message ID
            </span>
            <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 block mt-0.5">
              #{result.data.telegram_message_id}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            ID: <code className="font-mono text-[11px] bg-white/80 dark:bg-slate-900 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800">{result.data.id}</code>
          </span>

          <button
            type="button"
            id="btn-upload-another"
            onClick={onReset}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Upload Another File</span>
          </button>
        </div>
      </div>
    );
  }

  // FAILURE DISPLAY
  return (
    <div className="w-full bg-rose-500/5 dark:bg-rose-950/20 border-2 border-rose-500/60 rounded-2xl p-6 shadow-sm space-y-4 animate-in zoom-in-95 duration-300">
      <div className="flex items-start space-x-3.5">
        <div className="w-12 h-12 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-md shadow-rose-500/20 shrink-0">
          <XCircle className="w-6 h-6 stroke-[2.5]" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Upload Failed
            </h3>
            {result.error?.code && (
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded-md bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                {result.error.code}
              </span>
            )}
          </div>
          <p className="text-sm text-rose-700 dark:text-rose-300 mt-1 font-medium">
            {result.error?.message || 'Unable to upload this file to Telegram.'}
          </p>
        </div>
      </div>

      <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-rose-500/20 text-xs text-slate-600 dark:text-slate-300 space-y-1">
        <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center space-x-1.5">
          <ShieldAlert className="w-4 h-4 text-amber-500" />
          <span>Troubleshooting Suggestions:</span>
        </div>
        <ul className="list-disc list-inside space-y-0.5 pl-1 text-slate-500 dark:text-slate-400">
          <li>Verify the URL is publicly reachable without authentication or CAPTCHAs.</li>
          <li>Ensure file size does not exceed the Telegram Bot API 50 MB limit.</li>
          <li>Check that the host does not resolve to private/localhost IP ranges (SSRF blocked).</li>
          <li>Ensure Telegram bot token and target chat ID are correctly configured.</li>
        </ul>
      </div>

      <div className="flex items-center justify-end space-x-3 pt-1">
        <button
          type="button"
          id="btn-try-again"
          onClick={onReset}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-sm cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      </div>
    </div>
  );
};
