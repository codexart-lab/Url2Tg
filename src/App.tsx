import React, { useState, useEffect } from 'react';
import {
  Upload,
  Send,
  Sparkles,
  ShieldCheck,
  Zap,
  Globe,
  ArrowRight,
  AlertCircle,
  FileCheck2,
  Lock,
} from 'lucide-react';
import { UploadType, UploadStatus, FileInfo, UploadRecord } from './types';
import { Navbar } from './components/Navbar';
import { MediaSelector } from './components/MediaSelector';
import { UrlInputCard } from './components/UrlInputCard';
import { FilePreviewCard } from './components/FilePreviewCard';
import { CaptionInput } from './components/CaptionInput';
import { ProgressCard } from './components/ProgressCard';
import { ResultCard } from './components/ResultCard';
import { RecentUploads } from './components/RecentUploads';
import { ApiDocsView } from './components/ApiDocsView';
import { AdminView } from './components/AdminView';
import { DeployGuideView } from './components/DeployGuideView';
import { SettingsModal } from './components/SettingsModal';
import { CustomLogo } from './components/CustomLogo';

export default function App() {
  // Theme State
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('url2tg_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('url2tg_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('url2tg_theme', 'light');
    }
  }, [isDark]);

  // Navigation View State
  const [currentView, setCurrentView] = useState<'uploader' | 'api-docs' | 'admin' | 'deploy'>('uploader');

  // Telegram Client Settings Override
  const [customBotToken, setCustomBotToken] = useState<string>(() => localStorage.getItem('url2tg_bot_token') || '');
  const [customChatId, setCustomChatId] = useState<string>(() => localStorage.getItem('url2tg_chat_id') || '');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Core Uploader Form State
  const [url, setUrl] = useState('');
  const [uploadType, setUploadType] = useState<UploadType>('media');
  const [caption, setCaption] = useState('');
  const [detectedFile, setDetectedFile] = useState<FileInfo | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectError, setDetectError] = useState<string | null>(null);

  // Active Upload State
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>('queued');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadResult, setUploadResult] = useState<{
    success: boolean;
    data?: Partial<UploadRecord>;
    error?: { code: string; message: string };
  } | null>(null);

  // History / Recent Uploads
  const [recentUploads, setRecentUploads] = useState<UploadRecord[]>([]);
  const [isLoadingUploads, setIsLoadingUploads] = useState(false);

  // Fetch recent uploads
  const fetchRecentUploads = async () => {
    setIsLoadingUploads(true);
    try {
      const res = await fetch('/api/uploads');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setRecentUploads(json.data);
      }
    } catch {} finally {
      setIsLoadingUploads(false);
    }
  };

  useEffect(() => {
    fetchRecentUploads();
  }, []);

  // Handle Save Custom Settings
  const handleSaveSettings = (token: string, chatId: string) => {
    setCustomBotToken(token);
    setCustomChatId(chatId);
    if (token) localStorage.setItem('url2tg_bot_token', token);
    else localStorage.removeItem('url2tg_bot_token');

    if (chatId) localStorage.setItem('url2tg_chat_id', chatId);
    else localStorage.removeItem('url2tg_chat_id');
  };

  // Detect Remote File Action
  const handleDetectFile = async () => {
    if (!url.trim()) return;
    setIsDetecting(true);
    setDetectError(null);
    try {
      const res = await fetch('/api/detect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() }),
      });
      const json = await res.json();

      if (!json.success || !json.data) {
        setDetectError(json.error?.message || 'Could not probe remote URL.');
        setDetectedFile(null);
      } else {
        setDetectedFile(json.data);
        // Auto-switch upload type if archive or document detected
        if (['document', 'archive'].includes(json.data.category)) {
          setUploadType('document');
        }
      }
    } catch (err: any) {
      setDetectError(err.message || 'Detection failed.');
      setDetectedFile(null);
    } finally {
      setIsDetecting(false);
    }
  };

  // Perform Upload to Telegram
  const handleUpload = async () => {
    if (!url.trim() || isUploading) return;

    setIsUploading(true);
    setUploadResult(null);
    setUploadStatus('validating');
    setUploadProgress(15);

    try {
      // Simulate progressive stages for genuine feel
      const progressTimer1 = setTimeout(() => {
        setUploadStatus('connecting');
        setUploadProgress(35);
      }, 300);

      const progressTimer2 = setTimeout(() => {
        setUploadStatus('downloading');
        setUploadProgress(60);
      }, 700);

      const progressTimer3 = setTimeout(() => {
        setUploadStatus('preparing_telegram');
        setUploadProgress(80);
      }, 1200);

      const progressTimer4 = setTimeout(() => {
        setUploadStatus('uploading');
        setUploadProgress(92);
      }, 1600);

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(customBotToken ? { 'X-Telegram-Token': customBotToken } : {}),
          ...(customChatId ? { 'X-Telegram-Chat-ID': customChatId } : {}),
        },
        body: JSON.stringify({
          url: url.trim(),
          type: uploadType,
          caption: caption.trim(),
          bot_token: customBotToken || undefined,
          chat_id: customChatId || undefined,
        }),
      });

      clearTimeout(progressTimer1);
      clearTimeout(progressTimer2);
      clearTimeout(progressTimer3);
      clearTimeout(progressTimer4);

      const json = await res.json();

      if (!json.success || !json.data) {
        setUploadStatus('failed');
        setUploadProgress(0);
        setUploadResult({
          success: false,
          error: json.error || { code: 'UPLOAD_FAILED', message: 'Telegram delivery encountered an error.' },
        });
      } else {
        setUploadStatus('completed');
        setUploadProgress(100);
        setUploadResult({
          success: true,
          data: {
            ...json.data,
            formattedSize: detectedFile?.formattedSize,
          },
        });
        // Refresh recent uploads
        fetchRecentUploads();
      }
    } catch (err: any) {
      setUploadStatus('failed');
      setUploadProgress(0);
      setUploadResult({
        success: false,
        error: { code: 'NETWORK_ERROR', message: err.message || 'Network request failed.' },
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Reset form to upload another
  const handleResetForm = () => {
    setUrl('');
    setCaption('');
    setDetectedFile(null);
    setUploadResult(null);
    setUploadStatus('queued');
    setUploadProgress(0);
    setDetectError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Top Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isTgConfigured={Boolean(customBotToken && customChatId)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8">
        {currentView === 'uploader' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Header Section */}
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-semibold border border-sky-500/20 shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Cloudflare Serverless & Telegram Bot Engine</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                URL to Telegram
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-medium">
                Send files directly from a URL to Telegram.
              </p>
            </div>

            {/* Main Interactive Uploader Dashboard Card */}
            <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-md rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
              {/* Step 1: URL Input */}
              <UrlInputCard
                url={url}
                onChange={(newUrl) => {
                  setUrl(newUrl);
                  setDetectError(null);
                  if (detectedFile) setDetectedFile(null);
                }}
                onDetect={handleDetectFile}
                onClear={() => {
                  setUrl('');
                  setDetectedFile(null);
                  setDetectError(null);
                }}
                isDetecting={isDetecting}
                disabled={isUploading}
              />

              {detectError && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl text-xs text-rose-600 dark:text-rose-400 flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{detectError}</span>
                </div>
              )}

              {/* Detected File Preview */}
              {detectedFile && (
                <FilePreviewCard
                  fileInfo={detectedFile}
                  onClear={() => setDetectedFile(null)}
                />
              )}

              {/* Step 2: Media / Document Selection */}
              <MediaSelector
                selectedType={uploadType}
                onChange={setUploadType}
                disabled={isUploading}
              />

              {/* Step 3: Optional Caption */}
              <CaptionInput
                caption={caption}
                onChange={setCaption}
                disabled={isUploading}
                maxLength={1024}
              />

              {/* Step 4: Primary Dynamic Upload Button */}
              {!uploadResult && (
                <div className="pt-2">
                  <button
                    type="button"
                    id="btn-main-upload"
                    onClick={handleUpload}
                    disabled={!url.trim() || isUploading}
                    className={`w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center space-x-2.5 transition-all shadow-md ${
                      !url.trim() || isUploading
                        ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed shadow-none'
                        : uploadType === 'media'
                        ? 'bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-sky-500/25 hover:shadow-lg hover:shadow-sky-500/30 scale-[1.005] active:scale-[0.99] cursor-pointer'
                        : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/30 scale-[1.005] active:scale-[0.99] cursor-pointer'
                    }`}
                  >
                    {isUploading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Uploading to Telegram...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 fill-current" />
                        <span>
                          {uploadType === 'media' ? 'Upload Media' : 'Upload Document'}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Active Progress State */}
              {isUploading && (
                <ProgressCard
                  status={uploadStatus}
                  progress={uploadProgress}
                  filename={detectedFile?.filename || url.split('/').pop()}
                  formattedSize={detectedFile?.formattedSize}
                />
              )}

              {/* Final Result Card (Success / Failure) */}
              {uploadResult && (
                <ResultCard
                  result={uploadResult}
                  onReset={handleResetForm}
                />
              )}
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="p-5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  SSRF Protected
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Automatic DNS lookup, loopback rejection, private IP filtering, and cloud metadata endpoint protection.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Direct Telegram Dispatch
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Smart routing via <code>sendPhoto</code>, <code>sendVideo</code>, <code>sendAudio</code>, and <code>sendDocument</code>.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Globe className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Public REST API v1
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Full OpenAPI 3.x specification, cURL, Python, Android/Kotlin, and Postman collection support.
                </p>
              </div>
            </div>

            {/* Recent Uploads Section */}
            <RecentUploads
              uploads={recentUploads}
              onRefresh={fetchRecentUploads}
              isLoading={isLoadingUploads}
            />
          </div>
        )}

        {/* REST API Documentation Portal */}
        {currentView === 'api-docs' && <ApiDocsView />}

        {/* Admin Telemetry Portal */}
        {currentView === 'admin' && <AdminView />}

        {/* Cloudflare & Telegram Deployment Guide */}
        {currentView === 'deploy' && <DeployGuideView />}
      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveSettings}
        initialToken={customBotToken}
        initialChatId={customChatId}
      />

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 dark:border-slate-800/80 py-8 px-4 text-center text-xs text-slate-500 dark:text-slate-400 bg-white/50 dark:bg-slate-950/50 mt-12">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2 font-medium">
            <CustomLogo size={20} />
            <span>URL2TG — URL to Telegram Platform</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentView('api-docs')}
              className="hover:text-sky-500 transition-colors"
            >
              REST API Docs
            </button>
            <span>•</span>
            <button
              onClick={() => setCurrentView('deploy')}
              className="hover:text-sky-500 transition-colors"
            >
              Deploy on Cloudflare
            </button>
            <span>•</span>
            <button
              onClick={() => setCurrentView('admin')}
              className="hover:text-sky-500 transition-colors"
            >
              Admin
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
