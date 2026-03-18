"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
    const [pendingSeekPercent, setPendingSeekPercent] = useState(0);
    const [isSeeking, setIsSeeking] = useState(false);
    const playerRef = useRef<InstanceType<NonNullable<Window['YT']>['Player']> | null>(null);

    const activeIndex = useMemo(() => {
        if (!activeVideoId) return -1;
        return videos.findIndex((video) => video.id === activeVideoId);
    }, [activeVideoId, videos]);

    const activeVideo = activeIndex >= 0 ? videos[activeIndex] : null;
    const percent = duration > 0 ? (currentTime / duration) * 100 : 0;

    const postToAllYoutubeIframes = (func: string, args: unknown[] = []) => {
        const iframes = document.querySelectorAll<HTMLIFrameElement>('iframe[data-youtube-player="true"]');

        iframes.forEach((iframe) => {
            iframe.contentWindow?.postMessage(
                JSON.stringify({
                    event: 'command',
                    func,
                    args,
                }),
                'https://www.youtube.com'
            );
        });
    };

    const syncPlayerMetrics = useCallback(() => {
        const player = playerRef.current;
        if (!player || isSeeking) return;

        const nextDuration = Number(player.getDuration?.() ?? 0);
        const nextTime = Number(player.getCurrentTime?.() ?? 0);

        if (!Number.isNaN(nextDuration) && nextDuration >= 0) {
            setDuration(nextDuration);
        }

        if (!Number.isNaN(nextTime) && nextTime >= 0) {
            setCurrentTime(nextTime);
        }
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

            try {
                playerRef.current?.destroy?.();
            } catch {
                // Ignore cleanup errors while rebinding the iframe player.
            }

            playerRef.current = new window.YT.Player('selected-youtube-player', {
                events: {
                    onReady: () => {
                        syncPlayerMetrics();
                    },
                    onStateChange: (event) => {
                        setIsPlaying(event.data === 1);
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

        return () => {
            window.onYouTubeIframeAPIReady = previousReadyHandler;
        };
    }, [activeVideoId, syncPlayerMetrics]);

    useEffect(() => {
        const intervalId = window.setInterval(syncPlayerMetrics, 500);
        return () => window.clearInterval(intervalId);
    }, [syncPlayerMetrics]);

    useEffect(() => {
        return () => {
            try {
                playerRef.current?.destroy?.();
            } catch {
                // Ignore cleanup errors on unmount.
            }
        };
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

    const handleSeekChange = (value: number) => {
        setIsSeeking(true);
        setPendingSeekPercent(value);
        const nextTime = duration > 0 ? (value / 100) * duration : 0;
        setCurrentTime(nextTime);
    };

    const commitSeek = () => {
        if (!isSeeking) return;
        const nextTime = duration > 0 ? (pendingSeekPercent / 100) * duration : 0;
        seekTo(nextTime);
        setIsSeeking(false);
    };

    const jumpBy = (delta: number) => {
        seekTo(currentTime + delta);
    };

    const formatTime = (seconds: number) => {
        const safeSeconds = Math.max(0, Math.floor(seconds));
        const mins = Math.floor(safeSeconds / 60);
        const secs = safeSeconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const goPrev = () => {
        if (videos.length === 0) return;
        const nextIndex = activeIndex <= 0 ? videos.length - 1 : activeIndex - 1;
        onSelectVideo(videos[nextIndex].id);
        setIsPlaying(true);
    };

    const goNext = () => {
        if (videos.length === 0) return;
        const nextIndex = activeIndex < 0 || activeIndex >= videos.length - 1 ? 0 : activeIndex + 1;
        onSelectVideo(videos[nextIndex].id);
        setIsPlaying(true);
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-800 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950/95 backdrop-blur">
            <div className="mx-auto max-w-6xl px-4 py-3">
                <div className="mb-2">
                    <input
                        type="range"
                        min={0}
                        max={100}
                        step={0.1}
                        value={isSeeking ? pendingSeekPercent : percent}
                        onChange={(event) => handleSeekChange(Number(event.target.value))}
                        onMouseUp={commitSeek}
                        onTouchEnd={commitSeek}
                        className="w-full accent-red-500"
                        aria-label="Seek playback position"
                    />
                    <div className="mt-1 flex items-center justify-between text-xs text-zinc-400">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="min-w-0 flex-1">
                    <p className="text-xs text-zinc-400">Now Playing</p>
                    <p className="text-sm text-white truncate">{activeVideo?.title ?? 'Select a video to play'}</p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={goPrev}
                        className="h-10 w-10 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 disabled:opacity-50"
                        disabled={videos.length === 0}
                        aria-label="Previous video"
                    >
                        <FiSkipBack className="mx-auto h-5 w-5" />
                    </button>

                    <button
                        type="button"
                        onClick={() => jumpBy(-10)}
                        className="h-10 w-10 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 disabled:opacity-50"
                        disabled={videos.length === 0}
                        aria-label="Rewind 10 seconds"
                    >
                        <FiRewind className="mx-auto h-5 w-5" />
                    </button>

                    {isPlaying ? (
                        <button
                            type="button"
                            onClick={pause}
                            className="h-11 w-11 rounded-full bg-red-500 text-white hover:bg-red-400"
                            aria-label="Pause"
                        >
                            <FiPause className="mx-auto h-5 w-5" />
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={play}
                            className="h-11 w-11 rounded-full bg-red-500 text-white hover:bg-red-400"
                            aria-label="Play"
                        >
                            <FiPlay className="mx-auto h-5 w-5" />
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => jumpBy(10)}
                        className="h-10 w-10 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 disabled:opacity-50"
                        disabled={videos.length === 0}
                        aria-label="Forward 10 seconds"
                    >
                        <FiFastForward className="mx-auto h-5 w-5" />
                    </button>

                    <button
                        type="button"
                        onClick={goNext}
                        className="h-10 w-10 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 disabled:opacity-50"
                        disabled={videos.length === 0}
                        aria-label="Next video"
                    >
                        <FiSkipForward className="mx-auto h-5 w-5" />
                    </button>

                    <button
                        type="button"
                        onClick={toggleMute}
                        className="h-10 w-10 rounded-full bg-zinc-800 text-white hover:bg-zinc-700"
                        aria-label={isMuted ? 'Unmute' : 'Mute'}
                    >
                        {isMuted ? <FiVolumeX className="mx-auto h-5 w-5" /> : <FiVolume2 className="mx-auto h-5 w-5" />}
                    </button>
                </div>
            </div>
            </div>
        </div>
    );
}