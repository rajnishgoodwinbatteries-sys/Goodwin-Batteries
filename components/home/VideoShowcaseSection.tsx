"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize2, X, Film, ArrowUpRight, Sparkles } from "lucide-react";
import { FadeInUp, StaggerContainer, StaggerCard } from "@/components/motion/MotionPrimitives";

interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  duration: string;
  src: string;
  poster: string;
  aspect: "reel" | "product";
  href: string;
  ctaLabel: string;
  hasVoiceover?: boolean;
}

const FEATURED_REELS: VideoItem[] = [
  {
    id: "reel-launch-oil",
    title: "Goodwin Batteries + 20W-40 4T Engine Oil Launch",
    subtitle: "Official Hinglish brand film featuring Two-Wheeler, Inverter & new BS6 20W-40 4T Synthetic Engine Oil.",
    category: "Official Launch Reel · Hinglish VO",
    duration: "0:40",
    src: "/assets/videos/goodwin-engine-oil-launch-reel.mp4",
    poster: "/assets/products/goodwin-engine-oil-20w40-4t-gold-900ml.jpg",
    aspect: "reel",
    href: "/products?category=engine-oil",
    ctaLabel: "Explore Engine Oil & Batteries",
    hasVoiceover: true,
  },
  {
    id: "reel-brand-story",
    title: "Goodwin Batteries — Your Trusted Power Source",
    subtitle: "Dependable starting power and pan-India dealer network built for Indian roads.",
    category: "Brand Film · Hinglish VO",
    duration: "0:32",
    src: "/assets/videos/goodwin-brand-story-reel.mp4",
    poster: "/assets/products/goodwin-12vgw-tz5lb.png",
    aspect: "reel",
    href: "/dealer-distributor",
    ctaLabel: "Become a Dealer / Distributor",
    hasVoiceover: true,
  },
];

const PRODUCT_VIDEOS: VideoItem[] = [
  {
    id: "vid-tz5lb",
    title: "Goodwin 12V TZ5LB Two-Wheeler",
    subtitle: "360° VRLA battery showcase built for Indian motorcycles & scooters.",
    category: "Two-Wheeler VRLA",
    duration: "360° View",
    src: "/assets/products/Goodwin mockups/mockups video/TZ5LB.mp4",
    poster: "/assets/products/goodwin-12vgw-tz5lb.png",
    aspect: "product",
    href: "/products/gw-tz5lb",
    ctaLabel: "View TZ5LB Specs",
  },
  {
    id: "vid-xl5lb",
    title: "Goodwin XL5LB Heavy-Duty Bike",
    subtitle: "High cold-cranking power with sealed maintenance-free design.",
    category: "Two-Wheeler Pro",
    duration: "360° View",
    src: "/assets/products/Goodwin mockups/mockups video/XL5LB VIDEO.mp4",
    poster: "/assets/products/goodwin-12vgw-xl5lb.png",
    aspect: "product",
    href: "/products/gw-xl5lb",
    ctaLabel: "View XL5LB Specs",
  },
  {
    id: "vid-inverter",
    title: "Goodwin Deep-Cycle Inverter Series",
    subtitle: "Tubular backup power engineered for uninterrupted home & office uptime.",
    category: "Inverter & Backup",
    duration: "360° View",
    src: "/assets/products/Goodwin mockups/mockups video/INVERTER BATTERIES.mp4",
    poster: "/assets/products/Inverter Batteries.png",
    aspect: "product",
    href: "/products?category=inverter",
    ctaLabel: "Explore Inverter Range",
  },
  {
    id: "vid-gold-12v",
    title: "Goodwin Gold Series 12V 12Ah",
    subtitle: "High-endurance deep-cycle VRLA battery for sprayers, UPS & solar.",
    category: "Gold Series VRLA",
    duration: "360° View",
    src: "/assets/products/Goodwin mockups/gold series 12v 12ah/Gold 12v 12ah vid.mp4",
    poster: "/assets/products/Gold Series.png",
    aspect: "product",
    href: "/products",
    ctaLabel: "Browse Gold Series",
  },
];

function ReelCard({
  item,
  onExpand,
}: {
  item: VideoItem;
  onExpand: (item: VideoItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().then(() => setIsPlaying(true)).catch(() => {});
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <div className="group relative rounded-2xl bg-[#0B1215] border border-white/10 hover:border-emerald-500/50 overflow-hidden flex flex-col sm:flex-row transition-all shadow-xl">
      {/* Vertical 9:16 Video Frame */}
      <div
        onClick={togglePlay}
        className="relative w-full sm:w-[220px] md:w-[240px] shrink-0 aspect-[9/16] bg-black cursor-pointer overflow-hidden"
      >
        <video
          ref={videoRef}
          src={item.src}
          poster={item.poster}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {/* Top badge */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono text-emerald-300 border border-emerald-500/30">
            {item.duration}
          </span>
          {item.hasVoiceover && (
            <span className="px-2 py-1 rounded-full bg-emerald-500/90 text-[10px] font-semibold text-slate-950">
              AUDIO ON
            </span>
          )}
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? "Pause reel" : "Play reel"}
            className="h-9 w-9 rounded-full bg-black/70 hover:bg-emerald-500 text-white hover:text-slate-950 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="h-9 px-3 rounded-full bg-black/70 hover:bg-white/20 text-white backdrop-blur-md flex items-center gap-1.5 text-[11px] font-medium transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} className="text-emerald-400" />}
              <span>{isMuted ? "Sound" : "Live"}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpand(item);
              }}
              aria-label="Open full-screen video"
              className="h-9 w-9 rounded-full bg-black/70 hover:bg-white/20 text-white backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
            >
              <Maximize2 size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Info Column */}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 mb-2">
            {item.category}
          </p>
          <h3 className="text-xl font-heading font-semibold text-white leading-snug mb-3">
            {item.title}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed mb-6">
            {item.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => onExpand(item)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-colors cursor-pointer"
          >
            <Play size={14} fill="currentColor" />
            <span>Watch with Audio</span>
          </button>
          <Link
            href={item.href}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/15 font-medium text-xs transition-colors"
          >
            <span>{item.ctaLabel}</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function ProductMotionCard({
  item,
  onExpand,
}: {
  item: VideoItem;
  onExpand: (item: VideoItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <StaggerCard className="group bg-[#0E171C] border border-white/10 hover:border-emerald-500/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors">
      <div
        onClick={() => onExpand(item)}
        className="relative aspect-[4/3] bg-black overflow-hidden cursor-pointer"
      >
        <video
          ref={videoRef}
          src={item.src}
          poster={item.poster}
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] font-mono text-emerald-300 border border-white/10">
          {item.category}
        </div>
        <button
          type="button"
          aria-label={`Watch ${item.title} video`}
          className="absolute bottom-3 right-3 h-9 w-9 rounded-full bg-emerald-500/90 group-hover:bg-emerald-400 text-slate-950 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 cursor-pointer"
        >
          <Play size={15} fill="currentColor" className="ml-0.5" />
        </button>
      </div>

      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-sm font-heading font-semibold text-white mb-1">
            {item.title}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed mb-3">
            {item.subtitle}
          </p>
        </div>
        <Link
          href={item.href}
          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <span>{item.ctaLabel}</span>
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </StaggerCard>
  );
}

export default function VideoShowcaseSection() {
  const [modalVideo, setModalVideo] = useState<VideoItem | null>(null);

  return (
    <section className="py-16 md:py-24 bg-[#070D10] text-white border-b border-white/10 relative overflow-hidden">
      {/* Subtle Ambient Accent */}
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #00A84F 0%, transparent 70%)" }}
      />

      <div className="container relative z-10">
        <FadeInUp>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-mono mb-3">
                <Film size={13} />
                <span>GOODWIN IN MOTION · REELS &amp; 360° PRODUCT FILMS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-semibold text-white tracking-tight mb-2">
                See Goodwin engineering in action
              </h2>
              <p className="text-slate-300 text-base">
                Watch our official Hinglish launch films and 360° battery showcases — tap any video to watch full-screen with audio.
              </p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors shrink-0"
            >
              <Sparkles size={15} />
              <span>Full media gallery</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </FadeInUp>

        {/* Row 1: Featured Hinglish Vertical Reels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {FEATURED_REELS.map((reel, idx) => (
            <FadeInUp key={reel.id} delay={idx * 0.1}>
              <ReelCard item={reel} onExpand={setModalVideo} />
            </FadeInUp>
          ))}
        </div>

        {/* Row 2: 360° Product Motion Showcase */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRODUCT_VIDEOS.map((vid) => (
            <ProductMotionCard key={vid.id} item={vid} onExpand={setModalVideo} />
          ))}
        </StaggerContainer>
      </div>

      {/* Fullscreen Video Lightbox Modal */}
      <AnimatePresence>
        {modalVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalVideo(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative bg-[#0B1215] border border-white/15 rounded-2xl overflow-hidden shadow-2xl w-full ${
                modalVideo.aspect === "reel" ? "max-w-sm" : "max-w-3xl"
              }`}
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <div className="min-w-0 pr-3">
                  <p className="text-[11px] font-mono text-emerald-400 truncate">
                    {modalVideo.category}
                  </p>
                  <h3 className="text-sm font-heading font-semibold text-white truncate">
                    {modalVideo.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalVideo(null)}
                  aria-label="Close video player"
                  className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="bg-black flex items-center justify-center">
                <video
                  src={modalVideo.src}
                  controls
                  autoPlay
                  playsInline
                  className={`w-full ${
                    modalVideo.aspect === "reel" ? "max-h-[72vh]" : "max-h-[65vh]"
                  } object-contain`}
                />
              </div>

              <div className="px-4 py-3 flex items-center justify-between gap-3 bg-[#070D10] border-t border-white/10">
                <p className="text-xs text-slate-400 truncate">{modalVideo.subtitle}</p>
                <Link
                  href={modalVideo.href}
                  onClick={() => setModalVideo(null)}
                  className="shrink-0 px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-colors"
                >
                  {modalVideo.ctaLabel}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
