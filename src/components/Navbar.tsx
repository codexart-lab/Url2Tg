import React from 'react';
import {
  Moon,
  Sun,
  Settings,
  Send,
  Code2,
  Shield,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { CustomLogo } from './CustomLogo';

interface NavbarProps {
  currentView: 'uploader' | 'api-docs' | 'admin' | 'deploy';
  onNavigate: (view: 'uploader' | 'api-docs' | 'admin' | 'deploy') => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
  isTgConfigured: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  isDark,
  onToggleTheme,
  onOpenSettings,
  isTgConfigured,
}) => {
  const navItems = [
    { id: 'uploader' as const, label: 'Uploader', icon: Send },
    { id: 'api-docs' as const, label: 'REST API Docs', icon: Code2 },
    { id: 'admin' as const, label: 'Admin', icon: Shield },
    { id: 'deploy' as const, label: 'Deploy Guide', icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div
          onClick={() => onNavigate('uploader')}
          className="flex items-center space-x-3 cursor-pointer group select-none"
        >
          <CustomLogo size={36} />
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight group-hover:text-sky-500 transition-colors">
                URL2TG
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-sky-500/15 text-sky-600 dark:text-sky-400 rounded-md">
                v1.0
              </span>
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 hidden sm:block font-medium">
              URL to Telegram Uploader & API
            </p>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center space-x-1 bg-slate-100/80 dark:bg-slate-900/80 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                id={`nav-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons */}
        <div className="flex items-center space-x-2">
          {/* Status Badge */}
          <div
            onClick={onOpenSettings}
            className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-sky-400"
            title="Click to configure Telegram Bot token or destination"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isTgConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span>{isTgConfigured ? 'Bot Active' : 'Sandbox Mode'}</span>
          </div>

          {/* Settings Trigger */}
          <button
            type="button"
            id="btn-open-settings"
            onClick={onOpenSettings}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Dark/Light Mode Toggle */}
          <button
            type="button"
            id="btn-toggle-theme"
            onClick={onToggleTheme}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
        </div>
      </div>

      {/* Mobile Sub Navigation Bar */}
      <div className="md:hidden flex items-center justify-around px-2 py-2 border-t border-slate-200/60 dark:border-slate-800/60 bg-white/95 dark:bg-slate-950/95 overflow-x-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                isActive
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
