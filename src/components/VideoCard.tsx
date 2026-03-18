"use client";
import Image from 'next/image';
type Video = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};

export default function VideoCard({ video }: { video: Video }) {
  return (
    <div className="rounded-xl overflow-hidden shadow hover:shadow-lg transition">
      <a href={`https://youtube.com/watch?v=${video.id}`} target="_blank">
        <div className="flex items-center justify-center gap-1">
          <div className="relative w-30 h-30">
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              className="object-contain"
            />
          </div>
          <h5 className="font-semibold text-sm line-clamp-2">{video.title}</h5>
        </div>
      </a>
    </div>
  );
}