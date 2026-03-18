"use client";
import Image from "next/image";
import { VideoCardProps } from "@/types/Video";

export default function VideoCard({ video, isActive, onSelect }: VideoCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(video.id)}
      className={`w-full cursor-pointer overflow-hidden rounded-xl border text-left transition ${
        isActive
          ? 'border-red-400/70 bg-zinc-800/70 shadow-[0_0_0_1px_rgba(248,113,113,0.22)]'
          : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-800/50'
      }`}
    >
      <div className="flex items-center gap-3 p-2.5">
          <div className="relative h-[36px] w-[52px] shrink-0 overflow-hidden rounded-md">
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className={`line-clamp-2 text-[10px] ${isActive ? 'text-zinc-100' : 'text-zinc-300'}`}>{video.title}</p>
            <p className="mt-1 line-clamp-1 text-xs text-zinc-500">{video.channel}</p>
          </div>
      </div>
    </button>
  );
}