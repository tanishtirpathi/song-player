"use client";
import Image from "next/image";
import { motion } from 'framer-motion';
import { VideoCardProps } from "@/types/Video";

export default function VideoCard({ video, isActive, onSelect }: VideoCardProps) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ x: 4 }}
      transition={{ duration: 0.25 }}
      onClick={() => onSelect(video.id)}
      className={`w-full cursor-pointer overflow-hidden border-b bg-transparent text-left transition ${
        isActive
          ? 'border-emerald-400/80 bg-white/30'
          : 'border-zinc-800 hover:border-zinc-700 '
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
            <p className={`line-clamp-2 text-[10px] ${isActive ? 'text-emerald-100' : 'text-zinc-300'}`}>{video.title}</p>
            <p className="mt-1 line-clamp-1 text-xs text-zinc-500">{video.channel}</p>
          </div>
      </div>
    </motion.button>
  );
}