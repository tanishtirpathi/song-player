"use client";

import VideoCard from "./VideoCard";
import { motion } from 'framer-motion';
import {  RelatedVideosProps } from "@/types/Video";
export default function RelatedVideos({
  videos,
  selectedVideoId,
  onSelectVideo,
}: RelatedVideosProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="w-full rounded-2xl bg-black/45 p-3 text-white shadow-[0_22px_52px_rgba(0,0,0,0.4)] backdrop-blur-md"
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold tracking-[0.16em] text-zinc-400">Related Songs</p>
      </div>

      <div className="grid max-h-[70vh] w-full grid-cols-1 gap-1 overflow-y-auto pr-1">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            isActive={video.id === selectedVideoId}
            onSelect={onSelectVideo}
          />
        ))}

        {videos.length === 0 && (
          <p className="rounded-lg border border-dashed border-zinc-700 bg-zinc-900/60 px-3 py-6 text-center text-sm text-zinc-400">
            Search results will appear here.
          </p>
        )}
      </div>
    </motion.div>
  );
}