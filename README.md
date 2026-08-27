# URL2TG — URL to Telegram File Uploader & REST API

> **URL to Telegram:** Send files directly from a URL to Telegram with SSRF security, smart media routing, and Cloudflare Pages / Workers compatibility.

---

## 🌟 Features

- 🚀 **Direct URL to Telegram Dispatch**: Streams files directly to private chats, channels, or supergroups.
- 🎨 **Media vs Document Modes**:
  - **Media**: Automatically routes images to `sendPhoto`, videos to `sendVideo`, audio to `sendAudio`, and fallback to `sendDocument`.
  - **Documents**: Preserves uncompressed binary format with `sendDocument`.
- 🛡️ **Robust SSRF Protection**: Comprehensive DNS checks, private subnet rejection (RFC 1918), carrier-grade NAT block (100.64.0.0/10), loopback protection, and cloud metadata defense (169.254.169.254).
- 🔍 **Intelligent File Detection**: Automatic inspection of `Content-Disposition`, URL pathname, and MIME types.
- ⚡ **Developer REST API v1**: Complete OpenAPI 3.0.3 specification, cURL, Python, Android (Kotlin), PHP, and Postman collection support.
- ☁️ **Cloudflare Serverless Native**: Ready for zero-config deployment on Cloudflare Pages Functions and Cloudflare Workers.
- 📊 **Telemetry & Admin Dashboard**: Monitor upload metrics, bandwidth consumption, and recent server logs.

---

## 🛠️ Quick Start

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy environment file
cp .env.example .env

# 3. Start development server (Port 3000)
npm run dev
```

Visit `http://localhost:3000` to interact with the URL2TG web dashboard.

---

## 📡 REST API Reference (`/api/v1`)

### 1. Detect File Metadata
```bash
curl -X POST "http://localhost:3000/api/v1/detect" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://images.unsplash.com/photo-1506744038136-46273834b3fb"}'
```

### 2. Upload to Telegram
```bash
curl -X POST "http://localhost:3000/api/v1/upload" \
  -H "Authorization: Bearer sec_demo_key_12345" \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example.com/sample.mp4",
    "type": "media",
    "caption": "Uploaded via URL2TG REST API"
  }'
```

---

## ☁️ Cloudflare Pages Deployment

1. Go to **Cloudflare Dashboard** &rarr; **Workers & Pages** &rarr; **Create application** &rarr; **Pages**.
2. Connect your Git repository.
3. Configure build settings:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Set Environment Variables:
   - `TELEGRAM_BOT_TOKEN`: Token from `@BotFather`
   - `TELEGRAM_CHAT_ID`: Destination Chat / Channel ID
   - `MAX_FILE_SIZE`: `52428800` (50 MB)

---

## 📄 License
Apache-2.0
