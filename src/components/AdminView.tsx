import React, { useState, useEffect } from 'react';
import {
  Shield,
  Activity,
  CheckCircle2,
  XCircle,
  HardDrive,
  KeyRound,
  RefreshCw,
  Trash2,
  Zap,
  Lock,
  Unlock,
  AlertTriangle,
} from 'lucide-react';
import { AdminStatsResponse, UploadRecord } from '../types';

export const AdminView: React.FC = () => {
  const [password, setPassword] = useState('admin_secure_pass');
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [stats, setStats] = useState<AdminStatsResponse['data'] | null>(null);
  const [logs, setLogs] = useState<UploadRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAdminData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!json.success) {
        setIsAuthenticated(false);
        setError(json.error?.message || 'Authentication required');
        return;
      }
      setIsAuthenticated(true);
      setStats(json.data);
      if (json.data.recent_logs) {
        setLogs(json.data.recent_logs);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to connect to server');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleClearLogs = async () => {
    if (!confirm('Are you sure you want to clear server upload logs?')) return;
    try {
      const res = await fetch('/api/admin/clear-logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (json.success) {
        setLogs([]);
        fetchAdminData();
      }
    } catch {}
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400 mx-auto flex items-center justify-center">
          <Lock className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Admin Authentication
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Enter administrator password to inspect server telemetry and logs
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchAdminData();
          }}
          className="space-y-4"
        >
          <div className="relative">
            <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password (default: admin_secure_pass)"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {error && <p className="text-xs text-rose-500 font-medium">{error}</p>}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold transition-colors hover:bg-slate-800 cursor-pointer"
          >
            {isLoading ? 'Verifying...' : 'Unlock Admin Portal'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              System Admin & Telemetry
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Live server performance, Telegram Bot gateway, and upload pipeline health
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={fetchAdminData}
            disabled={isLoading}
            className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleClearLogs}
            className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/60 hover:bg-rose-100 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Logs</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
            Total Uploads
          </span>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {stats?.total_uploads ?? 0}
          </p>
          <div className="flex items-center space-x-1 text-[11px] text-emerald-600">
            <CheckCircle2 className="w-3 h-3" />
            <span>{stats?.successful_uploads ?? 0} Successful</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
            Total Transferred
          </span>
          <p className="text-2xl font-extrabold text-sky-600 dark:text-sky-400">
            {stats?.total_transferred_formatted ?? '0 B'}
          </p>
          <div className="flex items-center space-x-1 text-[11px] text-slate-400">
            <HardDrive className="w-3 h-3" />
            <span>Bandwidth Streamed</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
            API Invocations
          </span>
          <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {stats?.api_requests_count ?? 0}
          </p>
          <div className="flex items-center space-x-1 text-[11px] text-slate-400">
            <Zap className="w-3 h-3" />
            <span>REST API v1 hits</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1">
          <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
            Telegram Bot Mode
          </span>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white capitalize">
            {stats?.telegram_status ?? 'Sandbox'}
          </p>
          <div className="flex items-center space-x-1 text-[11px] text-slate-400">
            <span>{stats?.telegram_chat_configured ? 'Chat ID bound' : 'Ready for token'}</span>
          </div>
        </div>
      </div>

      {/* Server Upload Logs Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Activity className="w-4 h-4 text-sky-500" />
          <span>Server Upload Stream Logs</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase">
                <th className="py-2.5 px-3">Upload ID</th>
                <th className="py-2.5 px-3">Filename</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Size</th>
                <th className="py-2.5 px-3">TG Msg ID</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-6 text-center text-slate-400 font-sans">
                    No server logs available.
                  </td>
                </tr>
              ) : (
                logs.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-2.5 px-3 text-slate-500">{item.id}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white truncate max-w-[200px]" title={item.filename}>
                      {item.filename}
                    </td>
                    <td className="py-2.5 px-3 uppercase text-slate-600 dark:text-slate-400">{item.upload_type}</td>
                    <td className="py-2.5 px-3">{item.formattedSize || `${item.size} B`}</td>
                    <td className="py-2.5 px-3 text-emerald-500 font-bold">#{item.telegram_message_id || '-'}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        item.status === 'completed'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : item.status === 'failed'
                          ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                          : 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-400">{item.created_at?.slice(0, 19).replace('T', ' ')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
