import React from 'react';
import {
  FileText,
  FileImage,
  FileVideo,
  FileAudio,
  FileArchive,
  HardDrive,
  Globe,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { FileInfo } from '../types';

interface FilePreviewCardProps {
  fileInfo: FileInfo;
  onClear: () => void;
}

export const FilePreviewCard: React.FC<FilePreviewCardProps> = ({
  fileInfo,
}) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'image':
        return <FileImage className="w-5 h-5 text-emerald-500" />;
      case 'video':
        return <FileVideo className="w-5 h-5 text-sky-500" />;
      case 'audio':
        return <FileAudio className="w-5 h-5 text-amber-500" />;
      case 'archive':
        return <FileArchive className="w-5 h-5 text-purple-500" />;
      default:
        return <FileText className="w-5 h-5 text-indigo-500" />;
    }
  };

  const isOverTelegramStandard = fileInfo.size > 52428800; // 50MB

  return (
    <div className="w-full bg-slate-50/90 dark:bg-slate-900/60 rounded-2xl border border-slate-200 dark:border-slate-800/80 p-4 transition-all animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start space-x-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center shrink-0">
            {getCategoryIcon(fileInfo.category)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center space-x-2">
              <h4 className="font-mono text-sm font-bold text-slate-900 dark:text-white truncate" title={fileInfo.filename}>
                {fileInfo.filename}
              </h4>
              <span className="shrink-0 px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {fileInfo.extension || 'FILE'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center space-x-1">
                <HardDrive className="w-3.5 h-3.5 text-slate-400" />
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {fileInfo.formattedSize}
                </span>
              </span>

              <span>•</span>

              <span className="font-mono text-[11px] truncate max-w-[180px]" title={fileInfo.mimeType}>
                {fileInfo.mimeType}
              </span>

              <span>•</span>

              <span className="flex items-center space-x-1 text-slate-600 dark:text-slate-300 truncate">
                <Globe className="w-3 h-3 text-slate-400" />
                <span>{fileInfo.sourceDomain}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Verification Status */}
        <div className="shrink-0">
          {isOverTelegramStandard ? (
            <span className="inline-flex items-center space-x-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-800/60">
              <AlertTriangle className="w-3 h-3" />
              <span>&gt;50MB Warning</span>
            </span>
          ) : (
            <span className="inline-flex items-center space-x-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800/60">
              <CheckCircle2 className="w-3 h-3" />
              <span>Ready for TG</span>
            </span>
          )}
        </div>
      </div>

      {fileInfo.contentDisposition && (
        <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-800/60 text-[11px] text-slate-400 font-mono flex items-center space-x-1">
          <span className="text-slate-500 font-medium">Header match:</span>
          <span className="truncate">{fileInfo.contentDisposition}</span>
        </div>
      )}
    </div>
  );
};
