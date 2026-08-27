# URL2TG — Developer API & Telegram Bot Integration Guide

## 1. Overview
URL2TG is designed to bridge direct file URLs to Telegram chats and channels using high-performance HTTP streaming.

---

## 2. Telegram Bot API Methods Reference

URL2TG selects the optimal Telegram Bot API method dynamically based on the detected MIME type, file extension, and the selected delivery category:

### `sendPhoto`
- **When used**: Detected MIME type starts with `image/` (e.g. JPEG, PNG, WebP, GIF) and delivery type is `media`.
- **Telegram Parameter**: `photo` (file stream)
- **Max File Size**: 10 MB for photos on Telegram Bot API.
- **Caption Limit**: 1024 characters.

### `sendVideo`
- **When used**: Detected MIME type starts with `video/` (e.g. MP4, WEBM, MOV, MKV) and delivery type is `media`.
- **Telegram Parameter**: `video` (file stream)
- **Max File Size**: 50 MB standard bot limit (up to 2 GB with local bot API server).
- **Supports Streaming**: Yes, Telegram generates video player controls for streamable MP4 containers.

### `sendAudio`
- **When used**: Detected MIME type starts with `audio/` (e.g. MP3, WAV, OGG, M4A, FLAC) and delivery type is `media`.
- **Telegram Parameter**: `audio` (file stream)
- **Max File Size**: 50 MB standard bot limit.

### `sendDocument`
- **When used**: Any file when delivery type is `document` (PDF, ZIP, APK, TAR, ISO, DMG, etc.) or when a media stream fails format-specific Telegram validation.
- **Telegram Parameter**: `document` (file stream)
- **Behavior**: Preserves exact binary format and original filename without lossy Telegram compression.

---

## 3. Serverless Execution & SSRF Security

### Security Rules
Before URL2TG initiates any connection:
1. Validates scheme is strictly `http:` or `https:`.
2. Resolves DNS records to IP addresses.
3. Blocks private subnet ranges (RFC 1918: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16).
4. Blocks loopback (127.0.0.0/8) and broadcast addresses.
5. Blocks cloud metadata endpoints (169.254.169.254).
6. Revalidates IP addresses on each redirect hop up to 5 max redirects.

---

## 4. API Endpoints

- `POST /api/v1/detect`: Previews remote file metadata.
- `POST /api/v1/upload`: Streams file to Telegram.
- `GET /api/v1/upload/:id`: Fetches status of an upload job.
- `GET /api/v1/health`: System connectivity check.
- `GET /api/v1/info`: Public capabilities descriptor.
