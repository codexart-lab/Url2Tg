import React, { useState } from 'react';
import {
  Cloud,
  Send,
  Terminal,
  Database,
  Shield,
  Copy,
  Check,
  ExternalLink,
  Cpu,
} from 'lucide-react';

export const DeployGuideView: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs font-semibold">
          <Cloud className="w-3.5 h-3.5" />
          <span>Cloudflare Edge & Telegram Integration</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Cloudflare Deployment & Telegram Bot Setup
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
          Follow this complete guide to deploy URL2TG to Cloudflare Pages Functions, configure your Telegram Bot API secrets, and provision optional Cloudflare D1 persistence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Step 1: Telegram Bot Setup */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Create Your Telegram Bot
              </h3>
              <p className="text-xs text-slate-500">
                Get bot token from official @BotFather
              </p>
            </div>
          </div>

          <ol className="list-decimal list-inside space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-1">
            <li>Open Telegram and message <span className="font-mono font-bold text-sky-600 dark:text-sky-400">@BotFather</span>.</li>
            <li>Send the command <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">/newbot</code> and follow prompts to name your bot.</li>
            <li>Copy the generated HTTP API token (e.g. <code className="font-mono text-[11px] bg-slate-100 dark:bg-slate-800 px-1 rounded">123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ</code>).</li>
            <li>Add your bot as an administrator to your target Telegram Channel or Group, or start a direct chat.</li>
            <li>Retrieve your Chat ID by forwarding a message to <span className="font-mono text-sky-600">@userinfobot</span> or via <code>https://api.telegram.org/bot&lt;TOKEN&gt;/getUpdates</code>.</li>
          </ol>
        </div>

        {/* Step 2: Cloudflare Dashboard Deployment */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Deploy to Cloudflare Pages
              </h3>
              <p className="text-xs text-slate-500">
                Turnkey git push with Cloudflare Pages
              </p>
            </div>
          </div>

          <ol className="list-decimal list-inside space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-1">
            <li>Log in to the <strong>Cloudflare Dashboard</strong> and go to <strong>Workers & Pages</strong>.</li>
            <li>Click <strong>Create Application</strong> &rarr; <strong>Pages</strong> &rarr; <strong>Connect to Git</strong>.</li>
            <li>Select your URL2TG repository and configure:
              <ul className="list-disc list-inside pl-4 pt-1 space-y-1 text-slate-500">
                <li>Framework preset: <strong>Vite</strong></li>
                <li>Build command: <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded">npm run build</code></li>
                <li>Build output directory: <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded">dist</code></li>
              </ul>
            </li>
            <li>Under <strong>Environment variables</strong>, add <code>TELEGRAM_BOT_TOKEN</code> and <code>TELEGRAM_CHAT_ID</code>.</li>
          </ol>
        </div>
      </div>

      {/* Wrangler CLI Instructions */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-emerald-500" />
            <span>Wrangler CLI Commands Reference</span>
          </h3>

          <button
            type="button"
            onClick={() => handleCopy(`npm install -g wrangler\nnpx wrangler pages project create url2tg\nnpx wrangler pages secret put TELEGRAM_BOT_TOKEN\nnpx wrangler pages secret put TELEGRAM_CHAT_ID\nnpx wrangler pages deploy dist`, 'wrangler')}
            className="flex items-center space-x-1 text-xs text-sky-500 hover:underline"
          >
            {copiedKey === 'wrangler' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Copy CLI Script</span>
          </button>
        </div>

        <pre className="p-4 bg-slate-950 text-emerald-400 font-mono text-xs rounded-xl overflow-x-auto border border-slate-800 leading-relaxed">
{`# 1. Login to Cloudflare CLI
npx wrangler login

# 2. Add Telegram Bot API Secrets
npx wrangler pages secret put TELEGRAM_BOT_TOKEN
npx wrangler pages secret put TELEGRAM_CHAT_ID
npx wrangler pages secret put ADMIN_PASSWORD

# 3. Optional: Create Cloudflare D1 Database
npx wrangler d1 create url2tg-db
npx wrangler d1 execute url2tg-db --file=./migrations/001_initial.sql

# 4. Build and Deploy
npm run build
npx wrangler pages deploy dist`}
        </pre>
      </div>

      {/* Cloudflare Runtime Notes */}
      <div className="bg-sky-50/50 dark:bg-slate-900/60 rounded-2xl border border-sky-200 dark:border-slate-800 p-5 space-y-3">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
          <Cpu className="w-4 h-4 text-sky-500" />
          <span>Cloudflare Serverless Runtime & Telegram Bot API Capabilities</span>
        </h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          Standard Telegram Bot API limits individual file uploads to <strong>50 MB</strong>. In Cloudflare serverless environments (Workers / Pages Functions), files are streamed chunk-by-chunk directly into standard multipart payloads, guaranteeing zero disk dependency and instant transmission. If using a local Telegram Bot API Server instance, limits can be configured up to <strong>2000 MB (2 GB)</strong> by setting <code>MAX_FILE_SIZE</code> accordingly.
        </p>
      </div>
    </div>
  );
};
