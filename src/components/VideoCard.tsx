"use client";
import Image from "next/image";
import { VideoCardProps } from "@/types/Video";

export default function VideoCard({ video, isActive, onSelect }: VideoCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(video.id)}
      className={`w-full text-left cursor-pointer rounded-xl overflow-hidden shadow hover:shadow-lg transition  border${
        isActive ? 'border-white/40' : 'border-transparent'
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
            <p className= {`font-light text-sm font-serif ${isActive ? 'text-white' : 'text-white/70'}`}>{video.title}</p>
          </div>
      </div>
    </button>
  );
}