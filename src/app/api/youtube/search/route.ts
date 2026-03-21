import { google } from 'googleapis';
import { NextRequest, NextResponse } from 'next/server';

const youtube = google.youtube({
  version: 'v3',
  auth: process.env.YOUTUBE_API_KEY,
});

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;
const ALLOWED_ORIGIN = process.env.CORS_ORIGIN ?? '*';

type RateLimitEntry = {
  count: number;
  windowStart: number;
};

const requestStore = new Map<string, RateLimitEntry>();

function getCorsHeaders() {
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function jsonResponse(body: unknown, status = 200, extraHeaders?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: {
      ...getCorsHeaders(),
      ...(extraHeaders ?? {}),
    },
  });
}

function getClientIp(req: NextRequest) {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0]?.trim() || 'unknown';
  }

  return req.headers.get('x-real-ip') ?? 'unknown';
}

function checkRateLimit(clientKey: string) {
  const now = Date.now();
  const existing = requestStore.get(clientKey);

  if (!existing || now - existing.windowStart >= RATE_LIMIT_WINDOW_MS) {
    requestStore.set(clientKey, { count: 1, windowStart: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX_REQUESTS - 1, resetMs: RATE_LIMIT_WINDOW_MS };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      remaining: 0,
      resetMs: RATE_LIMIT_WINDOW_MS - (now - existing.windowStart),
    };
  }

  existing.count += 1;
  requestStore.set(clientKey, existing);

  return {
    allowed: true,
    remaining: RATE_LIMIT_MAX_REQUESTS - existing.count,
    resetMs: RATE_LIMIT_WINDOW_MS - (now - existing.windowStart),
  };
}

function cleanupRateLimitStore() {
  const now = Date.now();
  for (const [key, entry] of requestStore.entries()) {
    if (now - entry.windowStart >= RATE_LIMIT_WINDOW_MS * 2) {
      requestStore.delete(key);
    }
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(),
  });
}

export async function GET(req: NextRequest) {
  cleanupRateLimitStore();

  const rateKey = getClientIp(req);
  const rate = checkRateLimit(rateKey);
  const rateHeaders = {
    'X-RateLimit-Limit': RATE_LIMIT_MAX_REQUESTS.toString(),
    'X-RateLimit-Remaining': rate.remaining.toString(),
    'X-RateLimit-Reset': Math.ceil(rate.resetMs / 1000).toString(),
  };

  if (!rate.allowed) {
    return jsonResponse({ error: 'Too many requests. Please try again shortly.' }, 429, rateHeaders);
  }

  try {
    const query = req.nextUrl.searchParams.get('q')?.trim() ?? '';

    if (!query) {
      return jsonResponse({ error: 'Query is required.' }, 400, rateHeaders);
    }

    if (query.length > 120) {
      return jsonResponse({ error: 'Query is too long.' }, 400, rateHeaders);
    }

    const res = await youtube.search.list({
      part: ['snippet'],
      q: query,
      maxResults: 12,
      type: ['video'],
    });

    const videos = (res.data.items ?? [])
      .map((item) => ({
        id: item.id?.videoId,
        title: item.snippet?.title,
        thumbnail: item.snippet?.thumbnails?.medium?.url,
        channel: item.snippet?.channelTitle,
        publishedAt: item.snippet?.publishedAt,
      }))
      .filter((video) => video.id && video.title && video.thumbnail && video.channel);

    return jsonResponse(videos, 200, rateHeaders);
  } catch {
    return jsonResponse({ error: 'Failed to fetch videos' }, 500, rateHeaders);
  }
}