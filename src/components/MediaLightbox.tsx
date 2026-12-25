import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { PORTFOLIO_ITEMS, PortfolioItem } from "../data/portfolio";

interface MediaLightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onSelect: (item: PortfolioItem) => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export function MediaLightbox({ item, onClose, onSelect }: MediaLightboxProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stopAndResetVideo = useCallback(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
  }, []);

  const handleClose = useCallback(() => {
    stopAndResetVideo();
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onClose();
  }, [onClose, stopAndResetVideo]);

  const navigate = useCallback(
    (dir: -1 | 1) => {
      if (!item) return;
      stopAndResetVideo();
      const idx = PORTFOLIO_ITEMS.findIndex((p) => p.id === item.id);
      const nextIdx =
        (idx + dir + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length;
      onSelect(PORTFOLIO_ITEMS[nextIdx]);
    },
    [item, onSelect, stopAndResetVideo]
  );

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowLeft") navigate(-1);
      if (e.key === " " && item.mediaType === "video") {
        e.preventDefault();
        const vid = videoRef.current;
        if (!vid) return;
        if (vid.paused) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, handleClose, navigate]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && vid.volume === 0) {
      vid.volume = 0.8;
      setVolume(0.8);
    }
  };

  const handleVolumeChange = (val: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.volume = val;
    setVolume(val);
    const mutedNow = val === 0;
    vid.muted = mutedNow;
    setIsMuted(mutedNow);
  };

  const handleSeek = (val: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = val;
    setCurrentTime(val);
  };

  const toggleFullscreen = () => {
    const stage = stageRef.current;
    if (!stage) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      stage.requestFullscreen().catch(() => {
        // Fallback for iOS Safari native video fullscreen
        const vid = videoRef.current as
          | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
          | null;
        vid?.webkitEnterFullscreen?.();
      });
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={handleClose}
        >
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-[1060px] flex-col overflow-hidden rounded-[26px] border border-white/12 bg-[#121210] text-cream shadow-2xl lg:flex-row"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close player"
              className="absolute top-3.5 right-3.5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white transition-colors hover:bg-white hover:text-ink cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Media Stage */}
            <div
              ref={stageRef}
              className="relative flex min-h-[340px] flex-1 items-center justify-center bg-black lg:min-h-[600px] lg:w-[56%]"
            >
              {item.mediaType === "video" ? (
                <div className="relative flex h-full w-full flex-col items-center justify-center">
                  <video
                    ref={videoRef}
                    key={item.mediaUrl}
                    src={item.mediaUrl}
                    poster={item.thumbnailUrl}
                    preload="metadata"
                    playsInline
                    controls={false}
                    onClick={togglePlay}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onTimeUpdate={(e) =>
                      setCurrentTime(e.currentTarget.currentTime)
                    }
                    onLoadedMetadata={(e) => {
                      setDuration(e.currentTarget.duration);
                      e.currentTarget.volume = volume;
                    }}
                    className="max-h-[62vh] w-auto max-w-full cursor-pointer object-contain lg:max-h-[82vh]"
                  />

                  {/* Big centered Play overlay when paused */}
                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label="Play video"
                      className="absolute inline-flex h-16 w-16 items-center justify-center rounded-full bg-white text-ink shadow-2xl transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </button>
                  )}

                  {/* Custom Minimal Control Bar */}
                  <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pt-8 pb-3.5">
                    {/* Scrubber */}
                    <input
                      type="range"
                      min={0}
                      max={duration || 100}
                      step={0.1}
                      value={currentTime}
                      onChange={(e) => handleSeek(Number(e.target.value))}
                      aria-label="Seek video timeline"
                      className="mb-2.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/25 accent-white"
                    />
                    <div className="flex items-center justify-between gap-3 text-white">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={togglePlay}
                          aria-label={isPlaying ? "Pause" : "Play"}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="ml-0.5 h-4 w-4 fill-current" />
                          )}
                        </button>
                        <span className="text-[12px] font-medium tabular-nums text-white/85">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={toggleMute}
                          aria-label={isMuted ? "Unmute" : "Mute"}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                        >
                          {isMuted || volume === 0 ? (
                            <VolumeX className="h-4 w-4" />
                          ) : (
                            <Volume2 className="h-4 w-4" />
                          )}
                        </button>
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.05}
                          value={isMuted ? 0 : volume}
                          onChange={(e) =>
                            handleVolumeChange(Number(e.target.value))
                          }
                          aria-label="Volume"
                          className="hidden h-1 w-20 cursor-pointer appearance-none rounded-full bg-white/25 accent-white sm:block"
                        />
                        <button
                          type="button"
                          onClick={toggleFullscreen}
                          aria-label={
                            isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
                        >
                          {isFullscreen ? (
                            <Minimize2 className="h-4 w-4" />
                          ) : (
                            <Maximize2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <img
                  src={item.mediaUrl}
                  alt={item.title}
                  className="max-h-[65vh] w-auto max-w-full object-contain p-4 lg:max-h-[84vh]"
                />
              )}
            </div>

            {/* Project Details Sidebar */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 lg:w-[44%]">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <span className="rounded-full bg-white/12 px-3 py-1 text-[10.5px] font-medium tracking-[0.14em] text-cream uppercase">
                    {item.category}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.1em] text-cream/55 uppercase">
                    Project {item.index}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[24px] leading-[1.18] font-semibold tracking-[-0.025em] text-cream sm:text-[27px]">
                  {item.title}
                </h3>

                <p className="mt-4 text-[14.5px] leading-[1.68] text-cream/72">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/14 px-3 py-1 text-[11.5px] text-cream/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 border-t border-white/12 pt-5 text-[13px] text-cream/60">
                  <div className="flex items-center justify-between py-1">
                    <span>Format</span>
                    <span className="font-medium text-cream/90">
                      {item.formatLabel}
                    </span>
                  </div>
                  {item.durationLabel && (
                    <div className="flex items-center justify-between py-1">
                      <span>Duration</span>
                      <span className="font-medium tabular-nums text-cream/90">
                        {item.durationLabel}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Prev / Next Navigation */}
              <div className="mt-8 flex items-center justify-between border-t border-white/12 pt-5">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/16 px-4 py-2 text-[12.5px] font-medium text-cream transition-colors hover:bg-white hover:text-ink cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/16 px-4 py-2 text-[12.5px] font-medium text-cream transition-colors hover:bg-white hover:text-ink cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
