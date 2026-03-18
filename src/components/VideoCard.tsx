// src/components/VideoCard.tsx
"use client";
import Image from "next/image";

type Video = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};

type VideoCardProps = {
  video: Video;
  isActive: boolean;
  onSelect: (videoId: string) => void;
};

export default function VideoCard({ video, isActive, onSelect }: VideoCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(video.id)}
      className={`w-full text-left cursor-pointer rounded-xl overflow-hidden shadow hover:shadow-lg transition border ${
        isActive ? 'border-red-500' : 'border-transparent'
      }`}
    >
      <div className="flex items-center gap-3 p-2">
          <div className="relative w-[60px] h-[50px] shrink-0">
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              className="object-cover rounded"
            />
          </div>
          <div>
            <p className="font-light text-sm ">{video.title}</p>
          </div>
      </div>
    </button>
  );
}