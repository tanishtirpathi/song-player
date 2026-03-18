import { google } from 'googleapis';
import { NextRequest, NextResponse } from 'next/server';

const youtube = google.youtube({
  version: 'v3',
  auth: process.env.YOUTUBE_API_KEY,
});

export async function GET(req: NextRequest) {
try {
    const query = req.nextUrl.searchParams.get('q');

  if (!query) return NextResponse.json({ error: 'No query' }, { status: 400 });

  const res = await youtube.search.list({
    part: ['snippet'],
    q: query,
    maxResults: 12,
    type: ['video'],
  });
  console.log(res.data);
  const videos = res.data.items?.map((item) => ({
    id: item.id?.videoId,
    title: item.snippet?.title,
    thumbnail: item.snippet?.thumbnails?.medium?.url,
    channel: item.snippet?.channelTitle,
    publishedAt: item.snippet?.publishedAt,
  }));
  console.log(videos);
  return NextResponse.json(videos);
} catch (error) {
  return NextResponse.json({ error: 'Failed to fetch videos' }, { status: 500 });
}
}