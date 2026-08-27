export type UploadType = 'media' | 'document';

export type UploadStatus =
  | 'queued'
  | 'validating'
  | 'connecting'
  | 'detecting'
  | 'downloading'
  | 'preparing_telegram'
  | 'uploading'
  | 'completed'
  | 'failed'
  | 'cancelled';

export type FileCategory =
  | 'image'
  | 'video'
  | 'audio'
  | 'document'
  | 'archive'
  | 'other';

export interface FileInfo {
  filename: string;
  extension: string;
  mimeType: string;
  size: number;
  formattedSize: string;
  category: FileCategory;
  sourceDomain: string;
  isDirectFile: boolean;
  contentDisposition?: string;
  headerContentType?: string;
}

export interface UploadRecord {
  id: string;
  url: string;
  filename: string;
  size: number;
  formattedSize: string;
  mime_type: string;
  upload_type: UploadType;
  category: FileCategory;
  status: UploadStatus;
  progress?: number;
  telegram_method?: 'sendPhoto' | 'sendVideo' | 'sendAudio' | 'sendDocument';
  telegram_message_id?: number;
  telegram_chat_id?: string;
  caption?: string;
  error_code?: string;
  error_message?: string;
  created_at: string;
  completed_at?: string;
  source_domain?: string;
  duration_ms?: number;
}

export interface DetectResponse {
  success: boolean;
  data?: FileInfo;
  error?: {
    code: string;
    message: string;
    details?: string;
  };
}

export interface UploadResponse {
  success: boolean;
  data?: {
    id: string;
    filename: string;
    size: number;
    mime_type: string;
    upload_type: UploadType;
    status: UploadStatus;
    telegram_message_id?: number;
    telegram_method?: string;
    caption?: string;
    created_at: string;
  };
  error?: {
    code: string;
    message: string;
    details?: string;
  };
}

export interface ApiInfoResponse {
  success: boolean;
  data: {
    name: string;
    version: string;
    api_version: string;
    status: string;
    supported_types: string[];
    supported_protocols: string[];
    max_file_size: number;
    max_file_size_formatted: string;
    features: {
      ssrf_protection: boolean;
      file_detection: boolean;
      streaming_upload: boolean;
      telegram_methods: string[];
      rate_limiting: boolean;
      cloudflare_ready: boolean;
    };
  };
}

export interface HealthResponse {
  success: boolean;
  data: {
    status: string;
    version: string;
    telegram: 'configured' | 'unconfigured' | 'sandbox';
    database: 'connected' | 'in-memory' | 'd1';
    uptime_seconds: number;
    timestamp: string;
  };
}

export interface AdminStatsResponse {
  success: boolean;
  data: {
    total_uploads: number;
    successful_uploads: number;
    failed_uploads: number;
    total_transferred_bytes: number;
    total_transferred_formatted: string;
    api_requests_count: number;
    api_failures_count: number;
    rate_limited_count: number;
    active_uploads_count: number;
    telegram_status: 'configured' | 'sandbox';
    telegram_chat_configured: boolean;
    server_time: string;
  };
}

export const ERROR_CODES = {
  INVALID_URL: 'The provided URL is invalid or malformed.',
  UNSUPPORTED_PROTOCOL: 'Only HTTP and HTTPS protocols are accepted.',
  SSRF_BLOCKED: 'The requested destination IP address or host is private or restricted for security.',
  DNS_ERROR: 'Could not resolve the host name for the provided URL.',
  PRIVATE_IP_BLOCKED: 'Direct connections to loopback, link-local, or private IP subnets are blocked.',
  REDIRECT_BLOCKED: 'The URL exceeded maximum redirect hops or attempted to redirect to an unsafe target.',
  SOURCE_NOT_FOUND: 'The remote file was not found (HTTP 404).',
  SOURCE_FORBIDDEN: 'Access to the remote file is forbidden (HTTP 403 / 401).',
  SOURCE_RATE_LIMITED: 'The remote server is rate-limiting requests (HTTP 429).',
  SOURCE_TIMEOUT: 'Connection or download from remote source timed out.',
  FILE_TOO_LARGE: 'File exceeds the maximum configured size limit for Telegram bot uploads (50 MB standard).',
  UNSUPPORTED_FILE: 'Could not detect or process the file stream from the remote server.',
  TELEGRAM_ERROR: 'Telegram Bot API rejected the upload request.',
  TELEGRAM_RATE_LIMIT: 'Telegram API returned a 429 rate limit (Flood control).',
  API_KEY_REQUIRED: 'API key is required in the Authorization header.',
  INVALID_API_KEY: 'The provided API key is invalid or unauthorized.',
  RATE_LIMITED: 'Too many requests. Please slow down and try again later.',
  INTERNAL_ERROR: 'An unexpected internal error occurred.',
  CLOUDFLARE_LIMITATION: 'Execution hit Cloudflare serverless wall-clock timeout or memory boundary.',
} as const;

export type ErrorCodeKey = keyof typeof ERROR_CODES;
