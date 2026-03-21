import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const playlistId = "1UlhM56cEzZl6Rdb5uMW6p"; 

  const res = await fetch(
    `https://api.spotify.com/v1/playlists/${playlistId}`,
    {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
      },
    }
  );

  if (!res.ok) {
    const details = await res.text();
    return NextResponse.json(
      { error: "Spotify API error", status: res.status, details },
      { status: res.status }
    );
  }

  const data = await res.json();

  return NextResponse.json(data);
}