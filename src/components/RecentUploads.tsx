import React, { useState } from 'react';
import {
  History,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  FileImage,
  FileVideo,
  FileAudio,
  FileText,
  FileArchive,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { UploadRecord } from '../types';

interface RecentUploadsProps {
  uploads: UploadRecord[];
  onRefresh: () => void;
  isLoading: boolean;
  onSelectUpload?: (upload: UploadRecord) => void;
}

export const RecentUploads: React.FC<RecentUploadsProps> = ({
  uploads,
  onRefresh,
  isLoading,
  onSelectUpload,
}) => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'media' | 'document'>('all');
  const [selectedItem, setSelectedItem] = useState<UploadRecord | null>(null);

  const filtered = uploads.filter((item) => {
    const matchesSearch =
      item.filename.toLowerCase().includes(search.toLowerCase()) ||
      (item.source_domain && item.source_domain.toLowerCase().includes(search.toLowerCase())) ||
      (item.telegram_message_id && String(item.telegram_message_id).includes(search));
    const matchesType = filterType === 'all' || item.upload_type === filterType;
    return matchesSearch && matchesType;
  });

  const getIcon = (category: string) => {
    switch (category) {
      case 'image':
        return <FileImage className="w-4 h-4 text-emerald-500" />;
      case 'video':
        return <FileVideo className="w-4 h-4 text-sky-500" />;
      case 'audio':
        return <FileAudio className="w-4 h-4 text-amber-500" />;
      case 'archive':
        return <FileArchive className="w-4 h-4 text-purple-500" />;
      default:
        return <FileText className="w-4 h-4 text-indigo-500" />;
    }
  };

  const formatTimeAgo = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const diffSecs = Math.floor((Date.now() - date.getTime()) / 1000);
      if (diffSecs < 60) return `${diffSecs}s ago`;
      const diffMins = Math.floor(diffSecs / 60);
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      return date.toLocaleDateString();
    } catch {
      return isoString;
    }
  };

  return (
    <div className="w-full bg-white/90 dark:bg-slate-900/90 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
            <History className="w-4 h-4 text-sky-500" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Recent Activity
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Latest URL to Telegram transfers
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors disabled:opacity-50"
            title="Refresh upload list"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search recent files or domains..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500"
          />
        </div>

        <div className="flex items-center space-x-1 shrink-0">
          {(['all', 'media', 'document'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-colors ${
                filterType === type
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Uploads List */}
      {filtered.length === 0 ? (
        <div className="py-8 text-center text-slate-400 dark:text-slate-500 text-xs">
          No matching upload records found.
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setSelectedItem(item);
                if (onSelectUpload) onSelectUpload(item);
              }}
              className="py-3 px-2 flex items-center justify-between gap-3 hover:bg-slate-50/80 dark:hover:bg-slate-800/50 rounded-xl transition-colors cursor-pointer group"
            >
              <div className="flex items-center space-x-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  {getIcon(item.category)}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className="font-mono text-xs font-semibold text-slate-900 dark:text-white truncate max-w-[180px] sm:max-w-xs md:max-w-md" title={item.filename}>
                      {item.filename}
                    </p>
                    <span className="shrink-0 px-1.5 py-0.5 text-[9px] font-bold uppercase rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {item.upload_type}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2 text-[11px] text-slate-400 dark:text-slate-500 mt-0.5">
                    <span>{item.formattedSize || (item.size ? `${(item.size / 1024 / 1024).toFixed(1)} MB` : 'Stream')}</span>
                    {item.source_domain && (
                      <>
                        <span>•</span>
                        <span className="truncate max-w-[120px]">{item.source_domain}</span>
                      </>
                    )}
                    <span>•</span>
                    <span className="flex items-center space-x-0.5">
                      <Clock className="w-2.5 h-2.5" />
                      <span>{formatTimeAgo(item.created_at)}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Status and Action */}
              <div className="flex items-center space-x-2 shrink-0">
                {item.status === 'completed' ? (
                  <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
                    <CheckCircle2 className="w-3 h-3" />
                    <span className="hidden sm:inline">#{item.telegram_message_id || 'Sent'}</span>
                  </span>
                ) : item.status === 'failed' ? (
                  <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/60">
                    <XCircle className="w-3 h-3" />
                    <span>Failed</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 animate-pulse">
                    <span>{item.status}</span>
                  </span>
                )}

                <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-500 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Selected Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                {getIcon(selectedItem.category)}
                <span>Upload Details</span>
              </h4>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 text-xs font-mono bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
              <div><span className="text-slate-400">ID:</span> <span className="text-slate-800 dark:text-slate-200">{selectedItem.id}</span></div>
              <div><span className="text-slate-400">Filename:</span> <span className="text-slate-800 dark:text-slate-200 font-bold">{selectedItem.filename}</span></div>
              <div><span className="text-slate-400">Size:</span> <span className="text-slate-800 dark:text-slate-200">{selectedItem.formattedSize}</span></div>
              <div><span className="text-slate-400">MIME:</span> <span className="text-slate-800 dark:text-slate-200">{selectedItem.mime_type}</span></div>
              <div><span className="text-slate-400">Type:</span> <span className="text-slate-800 dark:text-slate-200">{selectedItem.upload_type}</span></div>
              <div><span className="text-slate-400">TG Method:</span> <span className="text-sky-500 font-semibold">{selectedItem.telegram_method || 'sendDocument'}</span></div>
              <div><span className="text-slate-400">TG Msg ID:</span> <span className="text-emerald-500 font-bold">#{selectedItem.telegram_message_id || 'N/A'}</span></div>
              {selectedItem.caption && (
                <div><span className="text-slate-400">Caption:</span> <span className="text-slate-800 dark:text-slate-200 italic">"{selectedItem.caption}"</span></div>
              )}
              {selectedItem.error_message && (
                <div className="text-rose-500"><span className="text-slate-400">Error:</span> {selectedItem.error_message}</div>
              )}
              <div><span className="text-slate-400">Created:</span> <span className="text-slate-800 dark:text-slate-200">{selectedItem.created_at}</span></div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
