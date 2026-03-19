"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
    FiFastForward,
    FiPause,
    FiPlay,
    FiRewind,
    FiSkipBack,
    FiSkipForward,
    FiVolume2,
    FiVolumeX,
} from 'react-icons/fi';

declare global {
    interface Window {
        YT?: {
            Player: new (
                elementId: string,
                config: {
                    events?: {
                        onReady?: () => void;
                        onStateChange?: (event: { data: number }) => void;
                    };
                }
            ) => {
                getCurrentTime: () => number;
                getDuration: () => number;
                playVideo: () => void;
                pauseVideo: () => void;
                mute: () => void;
                unMute: () => void;
                seekTo: (seconds: number, allowSeekAhead: boolean) => void;
                destroy: () => void;
            };
        };
        onYouTubeIframeAPIReady?: () => void;
    }
}

type Video = {
    id: string;
    title: string;
    thumbnail: string;
    channel: string;
};

type PlayerProps = {
    videos: Video[];
    activeVideoId: string | null;
    onSelectVideo: (videoId: string) => void;
};

export default function Player({ videos, activeVideoId, onSelectVideo }: PlayerProps) {
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [isSeeking] = useState(false);
    const playerRef = useRef<InstanceType<NonNullable<Window['YT']>['Player']> | null>(null);

    const activeIndex = useMemo(() => {
        if (!activeVideoId) return -1;
        return videos.findIndex((video) => video.id === activeVideoId);
    }, [activeVideoId, videos]);

    const activeVideo = activeIndex >= 0 ? videos[activeIndex] : null;

    const goNext = useCallback(() => {
        if (videos.length === 0) return;
        const nextIndex = activeIndex < 0 || activeIndex >= videos.length - 1 ? 0 : activeIndex + 1;
        onSelectVideo(videos[nextIndex].id);
        setIsPlaying(true);
    }, [activeIndex, onSelectVideo, videos]);

    const postToAllYoutubeIframes = (func: string, args: unknown[] = []) => {
        const iframes = document.querySelectorAll<HTMLIFrameElement>('iframe[data-youtube-player="true"]');
        iframes.forEach((iframe) => {
            iframe.contentWindow?.postMessage(
                JSON.stringify({ event: 'command', func, args }),
                'https://www.youtube.com'
            );
        });
    };

    const syncPlayerMetrics = useCallback(() => {
        const player = playerRef.current;
        if (!player || isSeeking) return;

        const nextDuration = Number(player.getDuration?.() ?? 0);
        const nextTime = Number(player.getCurrentTime?.() ?? 0);

        if (!Number.isNaN(nextDuration) && nextDuration >= 0) setDuration(nextDuration);
        if (!Number.isNaN(nextTime) && nextTime >= 0) setCurrentTime(nextTime);
    }, [isSeeking]);

    useEffect(() => {
        const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
        if (existingScript || window.YT?.Player) return;

        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.body.appendChild(script);
    }, []);

    useEffect(() => {
        const bindPlayer = () => {
            if (!window.YT?.Player) return;
            const iframeElement = document.getElementById('selected-youtube-player');
            if (!iframeElement) return;

            try { playerRef.current?.destroy?.(); } catch { }

            playerRef.current = new window.YT.Player('selected-youtube-player', {
                events: {
                    onReady: () => syncPlayerMetrics(),
                    onStateChange: (event) => {
                        setIsPlaying(event.data === 1);

                        // Automatically continue playback with the next related item.
                        if (event.data === 0) {
                            goNext();
                        }
                    },
                },
            });
        };

        if (window.YT?.Player) {
            const timer = window.setTimeout(bindPlayer, 150);
            return () => window.clearTimeout(timer);
        }

        const previousReadyHandler = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
            previousReadyHandler?.();
            bindPlayer();
        };

        return () => { window.onYouTubeIframeAPIReady = previousReadyHandler; };
    }, [activeVideoId, goNext, syncPlayerMetrics]);

    useEffect(() => {
        const intervalId = window.setInterval(syncPlayerMetrics, 500);
        return () => window.clearInterval(intervalId);
    }, [syncPlayerMetrics]);

    useEffect(() => {
        return () => { try { playerRef.current?.destroy?.(); } catch { } };
    }, []);

    const seekTo = (seconds: number) => {
        const bounded = Math.max(0, Math.min(seconds, duration || seconds));
        playerRef.current?.seekTo?.(bounded, true);
        postToAllYoutubeIframes('seekTo', [bounded, true]);
        setCurrentTime(bounded);
    };

    const play = () => {
        playerRef.current?.playVideo?.();
        postToAllYoutubeIframes('playVideo');
        setIsPlaying(true);
    };

    const pause = () => {
        playerRef.current?.pauseVideo?.();
        postToAllYoutubeIframes('pauseVideo');
        setIsPlaying(false);
    };

    const toggleMute = () => {
        if (isMuted) {
            playerRef.current?.unMute?.();
            postToAllYoutubeIframes('unMute');
            setIsMuted(false);
            return;
        }
        playerRef.current?.mute?.();
        postToAllYoutubeIframes('mute');
        setIsMuted(true);
    };


  
    const jumpBy = (delta: number) => seekTo(currentTime + delta);


    const goPrev = () => {
        if (videos.length === 0) return;
        const nextIndex = activeIndex <= 0 ? videos.length - 1 : activeIndex - 1;
        onSelectVideo(videos[nextIndex].id);
        setIsPlaying(true);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-4 w-full rounded-2xl border border-emerald-900/55 bg-black/45 px-4 py-3 shadow-[0_22px_52px_rgba(0,0,0,0.45)] backdrop-blur-md"
        >

            {/* Controls row */}
            <div className="flex flex-wrap items-center gap-4">
                {/* Now playing info */}
                <div className="min-w-0 flex-1">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-zinc-500">Now Playing</p>
                    <p className="truncate text-sm font-medium text-zinc-100">{activeVideo?.title ?? 'Select a video to play'}</p>
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-2">
                    <button type="button" onClick={goPrev} disabled={videos.length === 0}
                        className="h-10 w-10 rounded-full border border-zinc-700 bg-zinc-900/90 text-white transition hover:border-emerald-600/55 hover:bg-zinc-800 disabled:opacity-50"
                        aria-label="Previous video">
                        <FiSkipBack className="mx-auto h-5 w-5" />
                    </button>

                    <button type="button" onClick={() => jumpBy(-10)} disabled={videos.length === 0}
                        className="h-10 w-10 rounded-full border border-zinc-700 bg-zinc-900/90 text-white transition hover:border-emerald-600/55 hover:bg-zinc-800 disabled:opacity-50"
                        aria-label="Rewind 10 seconds">
                        <FiRewind className="mx-auto h-5 w-5" />
                    </button>

                    {isPlaying ? (
                        <motion.button type="button" onClick={pause}
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ y: -1 }}
                            className="h-11 w-11 rounded-full border border-emerald-300/80 bg-emerald-400 text-black transition hover:bg-emerald-300"
                            aria-label="Pause">
                            <FiPause className="mx-auto h-5 w-5" />
                        </motion.button>
                    ) : (
                        <motion.button type="button" onClick={play}
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ y: -1 }}
                            className="h-11 w-11 rounded-full border border-emerald-300/80 bg-emerald-400 text-black transition hover:bg-emerald-300"
                            aria-label="Play">
                            <FiPlay className="mx-auto h-5 w-5" />
                        </motion.button>
                    )}

                    <button type="button" onClick={() => jumpBy(10)} disabled={videos.length === 0}
                        className="h-10 w-10 rounded-full border border-zinc-700 bg-zinc-900/90 text-white transition hover:border-emerald-600/55 hover:bg-zinc-800 disabled:opacity-50"
                        aria-label="Forward 10 seconds">
                        <FiFastForward className="mx-auto h-5 w-5" />
                    </button>

                    <button type="button" onClick={goNext} disabled={videos.length === 0}
                        className="h-10 w-10 rounded-full border border-zinc-700 bg-zinc-900/90 text-white transition hover:border-emerald-600/55 hover:bg-zinc-800 disabled:opacity-50"
                        aria-label="Next video">
                        <FiSkipForward className="mx-auto h-5 w-5" />
                    </button>

                    <button type="button" onClick={toggleMute}
                        className="h-10 w-10 rounded-full border border-zinc-700 bg-zinc-900/90 text-white transition hover:border-emerald-600/55 hover:bg-zinc-800"
                        aria-label={isMuted ? 'Unmute' : 'Mute'}>
                        {isMuted
                            ? <FiVolumeX className="mx-auto h-5 w-5" />
                            : <FiVolume2 className="mx-auto h-5 w-5" />}
                    </button>
                </div>
            </div>
        </motion.div>
    );
}