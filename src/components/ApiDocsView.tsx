import React, { useState } from 'react';
import {
  Code2,
  Terminal,
  KeyRound,
  FileCode,
  Download,
  Copy,
  Check,
  Play,
  Layers,
  ShieldCheck,
  AlertTriangle,
  Server,
  Send,
  Zap,
  BookOpen,
} from 'lucide-react';
import { ERROR_CODES } from '../types';

export const ApiDocsView: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'curl' | 'js' | 'python' | 'kotlin' | 'php'>('curl');
  
  // Interactive Tester State
  const [testEndpoint, setTestEndpoint] = useState<string>('/api/v1/detect');
  const [testMethod, setTestMethod] = useState<string>('POST');
  const [testPayload, setTestPayload] = useState<string>(
    JSON.stringify({ url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb' }, null, 2)
  );
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const runApiTest = async () => {
    setIsTesting(true);
    setTestResponse(null);
    try {
      const options: RequestInit = {
        method: testMethod,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer sec_demo_key_12345',
        },
      };

      if (testMethod === 'POST') {
        options.body = testPayload;
      }

      const res = await fetch(testEndpoint, options);
      const data = await res.json();
      setTestResponse(JSON.stringify({ status: res.status, statusText: res.statusText, body: data }, null, 2));
    } catch (err: any) {
      setTestResponse(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setIsTesting(false);
    }
  };

  const codeSnippets = {
    curl: `curl -X POST "https://url2tg.app/api/v1/upload" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com/movie_trailer.mp4",
    "type": "media",
    "caption": "Uploaded via URL2TG CLI #cinema"
  }'`,

    js: `// Modern JavaScript / TypeScript (Node.js / Browser)
const response = await fetch("https://url2tg.app/api/v1/upload", {
  method: "POST",
  headers: {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    url: "https://example.com/document.pdf",
    type: "document",
    caption: "Official Financial Report Q3"
  })
});

const data = await response.json();
console.log("Uploaded! Message ID:", data.data.telegram_message_id);`,

    python: `# Python 3.9+ with requests
import requests

url = "https://url2tg.app/api/v1/upload"
headers = {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
}
payload = {
    "url": "https://example.com/podcast_ep42.mp3",
    "type": "media",
    "caption": "Podcast Episode 42: Tech Horizon"
}

response = requests.post(url, json=payload, headers=headers)
result = response.json()

if result.get("success"):
    print(f"Telegram Message ID: {result['data']['telegram_message_id']}")
else:
    print(f"Upload failed: {result['error']['message']}")`,

    kotlin: `// Android / Kotlin with OkHttp 4.x
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONObject

val client = OkHttpClient()
val jsonBody = JSONObject().apply {
    put("url", "https://example.com/app_release.apk")
    put("type", "document")
    put("caption", "v2.4.0 Build 104")
}

val mediaType = "application/json; charset=utf-8".toMediaType()
val request = Request.Builder()
    .url("https://url2tg.app/api/v1/upload")
    .addHeader("Authorization", "Bearer YOUR_API_KEY")
    .post(jsonBody.toString().toRequestBody(mediaType))
    .build()

client.newCall(request).execute().use { response ->
    val responseBody = response.body?.string()
    println("Response: $responseBody")
}`,

    php: `<?php
// PHP 8+ cURL Example
$ch = curl_init('https://url2tg.app/api/v1/upload');
$data = json_encode([
    'url' => 'https://example.com/invoice.pdf',
    'type' => 'document',
    'caption' => 'Invoice #9821'
]);

curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer YOUR_API_KEY'
]);

$response = curl_exec($ch);
curl_close($ch);

$result = json_decode($response, true);
print_r($result);
?>`,
  };

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-mono font-bold border border-sky-500/30">
            <Zap className="w-3.5 h-3.5" />
            <span>REST API v1.0 • OpenAPI 3.0.3</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            URL2TG Developer API Portal
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Programmatically trigger SSRF-protected file detections and direct Telegram Bot API uploads from scripts, Android/iOS apps, GitHub Actions, serverless functions, or webhooks.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <a
              href="/openapi.json"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download openapi.json</span>
            </a>
            <a
              href="/docs/openapi.yaml"
              download="openapi.yaml"
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Download openapi.yaml</span>
            </a>
            <a
              href="/docs/URL2TG.postman_collection.json"
              download="URL2TG.postman_collection.json"
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-indigo-500/30 hover:bg-indigo-500/40 text-indigo-200 border border-indigo-500/40 transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Postman Collection</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Documentation Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Endpoints & Interactive Playground */}
        <div className="lg:col-span-2 space-y-6">
          {/* Interactive API Sandbox */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-sky-500" />
                <span>Live Interactive API Sandbox</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono">Test live endpoint</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <select
                value={testMethod}
                onChange={(e) => setTestMethod(e.target.value)}
                className="px-3 py-2 text-xs font-bold font-mono rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              >
                <option value="POST">POST</option>
                <option value="GET">GET</option>
              </select>

              <select
                value={testEndpoint}
                onChange={(e) => {
                  setTestEndpoint(e.target.value);
                  if (e.target.value === '/api/v1/detect') {
                    setTestMethod('POST');
                    setTestPayload(JSON.stringify({ url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb' }, null, 2));
                  } else if (e.target.value === '/api/v1/upload') {
                    setTestMethod('POST');
                    setTestPayload(JSON.stringify({ url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb', type: 'media', caption: 'Interactive Sandbox Upload' }, null, 2));
                  } else {
                    setTestMethod('GET');
                    setTestPayload('{}');
                  }
                }}
                className="sm:col-span-3 px-3 py-2 text-xs font-mono rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
              >
                <option value="/api/v1/detect">POST /api/v1/detect (Probe Metadata)</option>
                <option value="/api/v1/upload">POST /api/v1/upload (Upload to Telegram)</option>
                <option value="/api/v1/health">GET /api/v1/health (System Health)</option>
                <option value="/api/v1/info">GET /api/v1/info (API Limits & Specs)</option>
                <option value="/api/v1/upload/upl_demo_101">GET /api/v1/upload/:id (Status Check)</option>
              </select>
            </div>

            {testMethod === 'POST' && (
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                  JSON Body:
                </label>
                <textarea
                  rows={4}
                  value={testPayload}
                  onChange={(e) => setTestPayload(e.target.value)}
                  className="w-full p-3 font-mono text-xs bg-slate-950 text-slate-100 rounded-xl border border-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>
            )}

            <button
              type="button"
              id="btn-run-api-sandbox"
              onClick={runApiTest}
              disabled={isTesting}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer shadow-sm"
            >
              {isTesting ? (
                <span>Executing Request...</span>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Send API Request</span>
                </>
              )}
            </button>

            {testResponse && (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Response:</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(testResponse, 'resp')}
                    className="flex items-center space-x-1 text-sky-500 hover:underline"
                  >
                    {copiedKey === 'resp' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>Copy JSON</span>
                  </button>
                </div>
                <pre className="p-3.5 bg-slate-950 text-emerald-400 font-mono text-xs rounded-xl overflow-x-auto border border-slate-800 max-h-60">
                  {testResponse}
                </pre>
              </div>
            )}
          </div>

          {/* Code Snippets Section */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                <Code2 className="w-4 h-4 text-indigo-500" />
                <span>Multi-Language Integration Snippets</span>
              </h3>

              <div className="flex items-center space-x-1">
                {(['curl', 'js', 'python', 'kotlin', 'php'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setActiveTab(lang)}
                    className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-lg uppercase transition-colors ${
                      activeTab === lang
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => handleCopy(codeSnippets[activeTab], activeTab)}
                className="absolute top-3 right-3 flex items-center space-x-1 px-2.5 py-1 text-xs rounded-lg bg-slate-800/90 text-slate-200 hover:bg-slate-700 transition-colors border border-slate-700"
              >
                {copiedKey === activeTab ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <pre className="p-4 bg-slate-950 text-slate-100 font-mono text-xs rounded-xl overflow-x-auto border border-slate-800 leading-relaxed">
                {codeSnippets[activeTab]}
              </pre>
            </div>
          </div>

          {/* Endpoints Reference Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Server className="w-4 h-4 text-sky-500" />
              <span>Core REST Endpoints</span>
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              <div className="py-3 space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 font-mono font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 rounded">POST</span>
                  <code className="font-mono font-bold text-slate-900 dark:text-white">/api/v1/detect</code>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  Inspects remote URL with SSRF guards. Returns filename, Content-Disposition, MIME type, size, and category.
                </p>
              </div>

              <div className="py-3 space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 font-mono font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 rounded">POST</span>
                  <code className="font-mono font-bold text-slate-900 dark:text-white">/api/v1/upload</code>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  Downloads file stream and uploads to Telegram Bot API. Accepts <code>url</code>, <code>type</code> ('media' | 'document'), and <code>caption</code>.
                </p>
              </div>

              <div className="py-3 space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 font-mono font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 rounded">GET</span>
                  <code className="font-mono font-bold text-slate-900 dark:text-white">/api/v1/upload/:id</code>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  Retrieves the upload status, Telegram message ID, and transfer metadata.
                </p>
              </div>

              <div className="py-3 space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 font-mono font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 rounded">GET</span>
                  <code className="font-mono font-bold text-slate-900 dark:text-white">/api/v1/health</code>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  Returns API operational status, Telegram Bot connectivity status, and uptime.
                </p>
              </div>

              <div className="py-3 space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 font-mono font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 rounded">GET</span>
                  <code className="font-mono font-bold text-slate-900 dark:text-white">/api/v1/info</code>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  Returns public information about maximum file size, supported protocols, and features.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Auth, Telegram Routing & Error Codes */}
        <div className="space-y-6">
          {/* Authentication Guide */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <KeyRound className="w-4 h-4 text-amber-500" />
              <span>API Authentication</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Pass your API key in the standard <code>Authorization</code> header:
            </p>
            <pre className="p-2.5 bg-slate-950 text-amber-300 font-mono text-xs rounded-xl border border-slate-800">
              Authorization: Bearer YOUR_API_KEY
            </pre>
            <p className="text-[11px] text-slate-500">
              Or pass as an alternative header: <code>X-API-Key: YOUR_API_KEY</code>
            </p>
          </div>

          {/* Telegram Bot Methods Guide */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Send className="w-4 h-4 text-sky-500" />
              <span>Telegram Bot API Routing</span>
            </h3>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 space-y-1">
                <span className="font-mono font-bold text-sky-600 dark:text-sky-400">sendPhoto</span>
                <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                  JPEG, PNG, WEBP, GIF (type="media")
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 space-y-1">
                <span className="font-mono font-bold text-sky-600 dark:text-sky-400">sendVideo</span>
                <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                  MP4, WEBM, MOV, MKV (type="media")
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 space-y-1">
                <span className="font-mono font-bold text-sky-600 dark:text-sky-400">sendAudio</span>
                <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                  MP3, WAV, OGG, M4A, FLAC (type="media")
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 space-y-1">
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">sendDocument</span>
                <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                  PDF, ZIP, APK, Docs & any type="document"
                </p>
              </div>
            </div>
          </div>

          {/* Error Codes Catalog */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-rose-500" />
              <span>Standardized Error Codes</span>
            </h3>
            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 text-xs pr-1">
              {Object.entries(ERROR_CODES).map(([code, desc]) => (
                <div key={code} className="py-2 space-y-0.5">
                  <span className="font-mono font-bold text-rose-600 dark:text-rose-400 text-[11px]">
                    {code}
                  </span>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px]">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
