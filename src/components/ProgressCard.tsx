import React from 'react';
import { CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { UploadStatus } from '../types';

interface ProgressCardProps {
  status: UploadStatus;
  progress?: number;
  filename?: string;
  formattedSize?: string;
  errorMessage?: string;
}

export const ProgressCard: React.FC<ProgressCardProps> = ({
  status,
  progress = 0,
  filename,
  formattedSize,
  errorMessage,
}) => {
  const steps = [
    { key: 'validating', label: 'Validate URL & SSRF Check' },
    { key: 'connecting', label: 'Connect to Remote Server' },
    { key: 'downloading', label: 'Download File Stream' },
    { key: 'preparing_telegram', label: 'Package Telegram Payload' },
    { key: 'uploading', label: 'Upload to Telegram Bot API' },
  ];

  const getStepState = (stepKey: string): 'pending' | 'active' | 'completed' | 'failed' => {
    if (status === 'failed') {
      return 'failed';
    }
    if (status === 'completed') {
      return 'completed';
    }

    const order = ['queued', 'validating', 'connecting', 'detecting', 'downloading', 'preparing_telegram', 'uploading', 'completed'];
    const currentIdx = order.indexOf(status);
    const stepIdx = order.indexOf(stepKey);

    if (currentIdx > stepIdx) return 'completed';
    if (currentIdx === stepIdx) return 'active';
    return 'pending';
  };

  const getStatusDescription = () => {
    switch (status) {
      case 'validating':
        return 'Analyzing URL structure, checking DNS records & resolving SSRF guards...';
      case 'connecting':
        return 'Establishing secure TLS connection with the source server...';
      case 'downloading':
        return 'Streaming file chunks into buffer with size verification...';
      case 'preparing_telegram':
        return 'Selecting optimal Telegram method (sendPhoto/sendVideo/sendDocument)...';
      case 'uploading':
        return 'Pushing multipart form stream to Telegram Bot API servers...';
      case 'completed':
        return 'File successfully delivered to Telegram chat!';
      case 'failed':
        return errorMessage || 'Upload process failed. Review details below.';
      default:
        return 'Initializing upload pipeline...';
    }
  };

  return (
    <div className="w-full bg-white/95 dark:bg-slate-900/95 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
            {status === 'failed' ? (
              <AlertCircle className="w-5 h-5 text-rose-500" />
            ) : status === 'completed' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            ) : (
              <Loader2 className="w-5 h-5 animate-spin text-sky-500" />
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white capitalize">
              {status === 'completed' ? 'Upload Completed' : status === 'failed' ? 'Upload Failed' : `${status.replace('_', ' ')}...`}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {filename ? `${filename} ${formattedSize ? `(${formattedSize})` : ''}` : 'Processing request'}
            </p>
          </div>
        </div>

        {status !== 'completed' && status !== 'failed' && (
          <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {progress > 0 ? `${progress}%` : 'Streaming'}
          </span>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
        {status === 'failed' ? (
          <div className="bg-rose-500 h-full w-full" />
        ) : status === 'completed' ? (
          <div className="bg-emerald-500 h-full w-full transition-all duration-500" />
        ) : (
          <div
            className="bg-gradient-to-r from-sky-500 to-blue-600 h-full transition-all duration-300 rounded-full"
            style={{ width: `${Math.max(progress, 15)}%` }}
          />
        )}
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-300 italic">
        {getStatusDescription()}
      </p>

      {/* Step by Step Progression */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
        {steps.map((s) => {
          const stepState = getStepState(s.key);
          return (
            <div
              key={s.key}
              className={`flex items-center space-x-2 p-2 rounded-lg text-xs transition-colors ${
                stepState === 'completed'
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-medium'
                  : stepState === 'active'
                  ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 font-semibold border border-sky-500/30'
                  : stepState === 'failed'
                  ? 'text-rose-500 font-medium opacity-80'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              {stepState === 'completed' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
              {stepState === 'active' && <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500 shrink-0" />}
              {stepState === 'pending' && <div className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-700 shrink-0" />}
              {stepState === 'failed' && <AlertCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />}
              <span className="truncate">{s.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
