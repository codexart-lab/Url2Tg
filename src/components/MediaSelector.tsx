import React from 'react';
import { Check } from 'lucide-react';
import { UploadType } from '../types';

interface MediaSelectorProps {
  selectedType: UploadType;
  onChange: (type: UploadType) => void;
  disabled?: boolean;
}

export const MediaSelector: React.FC<MediaSelectorProps> = ({
  selectedType,
  onChange,
  disabled = false,
}) => {
  const isMedia = selectedType === 'media';
  const isDocument = selectedType === 'document';

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">
        <span>Delivery Category</span>
        <span>{isMedia ? 'Auto-routes to sendPhoto / sendVideo / sendAudio' : 'Always routes to sendDocument'}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* MEDIA CARD */}
        <button
          type="button"
          id="btn-select-media"
          onClick={() => !disabled && onChange('media')}
          onKeyDown={(e) => {
            if (!disabled && (e.key === ' ' || e.key === 'Enter')) {
              e.preventDefault();
              onChange('media');
            }
          }}
          disabled={disabled}
          role="radio"
          aria-checked={isMedia}
          aria-label="Select Media format: Photos, Videos, Audio"
          tabIndex={0}
          className={`relative group overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
            isMedia
              ? 'bg-gradient-to-br from-sky-50 to-blue-50/80 dark:from-sky-950/40 dark:to-blue-900/30 border-2 border-sky-500 shadow-md shadow-sky-500/10 scale-[1.01]'
              : 'bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/60 dark:hover:bg-slate-800/40'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          {/* Active Check Indicator */}
          <div
            className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 ${
              isMedia
                ? 'bg-sky-500 text-white scale-100 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-transparent scale-90 border border-slate-300 dark:border-slate-700'
            }`}
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>

          {/* Custom SVG Illustration for Media */}
          <div className="flex items-center space-x-4">
            <div
              className={`w-16 h-16 rounded-xl flex items-center justify-center p-2.5 transition-colors duration-200 ${
                isMedia
                  ? 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-sky-500'
              }`}
            >
              <svg
                viewBox="0 0 56 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                {/* Photo frame card */}
                <rect
                  x="6"
                  y="10"
                  width="30"
                  height="24"
                  rx="4"
                  className={isMedia ? 'fill-sky-500/20 stroke-sky-500' : 'fill-slate-200 dark:fill-slate-700 stroke-slate-400 dark:stroke-slate-500'}
                  strokeWidth="2"
                />
                <circle
                  cx="15"
                  cy="17"
                  r="3"
                  className={isMedia ? 'fill-sky-500' : 'fill-slate-400 dark:fill-slate-500'}
                />
                <path
                  d="M10 30L19 22L26 27L33 20L36 24"
                  className={isMedia ? 'stroke-sky-600 dark:stroke-sky-400' : 'stroke-slate-400 dark:stroke-slate-500'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Video Play badge overlay */}
                <rect
                  x="22"
                  y="24"
                  width="26"
                  height="20"
                  rx="5"
                  className={isMedia ? 'fill-blue-600 text-white' : 'fill-slate-800 text-slate-300 dark:fill-slate-700'}
                />
                <polygon points="32,29 40,34 32,39" fill="currentColor" />

                {/* Audio Waveform lines */}
                <path
                  d="M10 42C12 40 14 44 16 42C18 40 20 44 22 42"
                  className={isMedia ? 'stroke-sky-500' : 'stroke-slate-400'}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="flex-1 min-w-0 pr-6">
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  Media
                </h3>
                {isMedia && (
                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-sky-500/15 text-sky-600 dark:text-sky-400 rounded-full">
                    Default
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                Photos • Videos • Audio
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Optimized visual streaming in Telegram
              </p>
            </div>
          </div>
        </button>

        {/* DOCUMENTS CARD */}
        <button
          type="button"
          id="btn-select-documents"
          onClick={() => !disabled && onChange('document')}
          onKeyDown={(e) => {
            if (!disabled && (e.key === ' ' || e.key === 'Enter')) {
              e.preventDefault();
              onChange('document');
            }
          }}
          disabled={disabled}
          role="radio"
          aria-checked={isDocument}
          aria-label="Select Document format: PDF, ZIP, APK, Files"
          tabIndex={0}
          className={`relative group overflow-hidden rounded-2xl p-5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            isDocument
              ? 'bg-gradient-to-br from-indigo-50 to-purple-50/80 dark:from-indigo-950/40 dark:to-purple-900/30 border-2 border-indigo-500 shadow-md shadow-indigo-500/10 scale-[1.01]'
              : 'bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/60 dark:hover:bg-slate-800/40'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          {/* Active Check Indicator */}
          <div
            className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-200 ${
              isDocument
                ? 'bg-indigo-500 text-white scale-100 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-transparent scale-90 border border-slate-300 dark:border-slate-700'
            }`}
          >
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>

          {/* Custom SVG Illustration for Documents */}
          <div className="flex items-center space-x-4">
            <div
              className={`w-16 h-16 rounded-xl flex items-center justify-center p-2.5 transition-colors duration-200 ${
                isDocument
                  ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover:text-indigo-500'
              }`}
            >
              <svg
                viewBox="0 0 56 56"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                {/* Back document sheet */}
                <path
                  d="M16 8H34L44 18V44C44 46.2091 42.2091 48 40 48H16C13.7909 48 12 46.2091 12 44V12C12 9.79086 13.7909 8 16 8Z"
                  className={isDocument ? 'fill-indigo-500/20 stroke-indigo-500' : 'fill-slate-200 dark:fill-slate-700 stroke-slate-400 dark:stroke-slate-500'}
                  strokeWidth="2"
                />
                {/* Folded corner */}
                <path
                  d="M34 8V18H44"
                  className={isDocument ? 'stroke-indigo-500 fill-indigo-500/30' : 'stroke-slate-400 dark:stroke-slate-500 fill-slate-300 dark:fill-slate-600'}
                  strokeWidth="2"
                />
                {/* Text lines */}
                <line
                  x1="18"
                  y1="24"
                  x2="30"
                  y2="24"
                  className={isDocument ? 'stroke-indigo-600 dark:stroke-indigo-400' : 'stroke-slate-400'}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <line
                  x1="18"
                  y1="30"
                  x2="38"
                  y2="30"
                  className={isDocument ? 'stroke-indigo-600 dark:stroke-indigo-400' : 'stroke-slate-400'}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* ZIP / APK Badge */}
                <rect
                  x="18"
                  y="36"
                  width="22"
                  height="7"
                  rx="2"
                  className={isDocument ? 'fill-indigo-600 text-white' : 'fill-slate-700 text-slate-200'}
                />
                <text
                  x="29"
                  y="41.5"
                  fill="currentColor"
                  fontSize="5.5"
                  fontWeight="bold"
                  textAnchor="middle"
                  fontFamily="sans-serif"
                >
                  ZIP • PDF • APK
                </text>
              </svg>
            </div>

            <div className="flex-1 min-w-0 pr-6">
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  Documents
                </h3>
              </div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                PDF • ZIP • APK • Files
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Sent as raw uncompressed file attachment
              </p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};
