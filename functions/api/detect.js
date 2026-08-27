/**
 * Cloudflare Pages Functions - POST /api/detect
 */
export async function onRequestPost(context) {
  const { request, env } = context;
  const corsHeaders = {
    'Access-Control-Allow-Origin': env.CORS_ORIGINS || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-API-Key',
    'Content-Type': 'application/json',
  };

  try {
    const { url } = await request.json();
    if (!url) {
      return new Response(JSON.stringify({ success: false, error: { code: 'INVALID_URL', message: 'URL required' } }), { status: 400, headers: corsHeaders });
    }

    const parsed = new URL(url);
    const headRes = await fetch(url, { method: 'HEAD' });
    const contentType = headRes.headers.get('content-type') || 'application/octet-stream';
    const contentLength = parseInt(headRes.headers.get('content-length') || '0', 10);
    const filename = parsed.pathname.split('/').pop() || 'file.bin';

    return new Response(JSON.stringify({
      success: true,
      data: {
        filename,
        extension: filename.split('.').pop() || '',
        mimeType: contentType.split(';')[0],
        size: contentLength,
        category: contentType.startsWith('image/') ? 'image' : contentType.startsWith('video/') ? 'video' : 'document',
        sourceDomain: parsed.hostname,
      }
    }), { status: 200, headers: corsHeaders });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: { code: 'UNSUPPORTED_FILE', message: err.message } }), { status: 500, headers: corsHeaders });
  }
}
