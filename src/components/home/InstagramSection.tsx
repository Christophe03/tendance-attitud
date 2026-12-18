'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { SALON_INFO } from '../../data/salonInfo';
import LetterReveal from '../ui/LetterReveal';

function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TikTokIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export default function InstagramSection() {
  const instagramUrl = SALON_INFO?.instagram?.url ?? 'https://www.instagram.com/tendanceattitud/';
  const facebookUrl = SALON_INFO?.facebook?.url ?? 'https://www.facebook.com/TendanceAttitude/?locale=fr_FR';
  const tiktokUrl = SALON_INFO?.tiktok?.url ?? 'https://www.tiktok.com/@tendanceattitud';

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      if (typeof video.play === 'function') {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.then(() => setIsPlaying(true)).catch(() => {});
        } else {
          setIsPlaying(true);
        }
      } else {
        setIsPlaying(true);
      }
    } else {
      if (typeof video.pause === 'function') {
        video.pause();
      }
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section
      id="instagram"
      aria-label="Rejoignez-nous sur les réseaux sociaux @Tendanceattitud"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 overflow-hidden"
    >
      {/* Calligraphy Gold Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center mb-10 sm:mb-14"
      >
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block group focus:outline-none focus:ring-2 focus:ring-[#CBA338] dark:focus:ring-[#FFE88B] focus:ring-offset-4 rounded-lg"
        >
          <h2 className="font-luxurious text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#CBA338] dark:text-[#FFE88B] transition-transform duration-300 group-hover:scale-105 tracking-wide leading-tight sm:leading-snug py-2 [text-shadow:_0_0_1px_rgba(255,232,139,0.8)]">
            <LetterReveal text="Rejoignez-nous sur @Tendanceattitud" stagger={0.035} />
          </h2>
        </a>

        {/* Social Links Badges (Facebook & Instagram) */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-4 sm:mt-6">
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rejoignez Tendance Attitud' sur Facebook"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#EADFCB] dark:border-gold-400/30 bg-white/90 dark:bg-olive-900/90 text-olive-900 dark:text-gold-200 hover:text-[#CBA338] dark:hover:text-[#FFE88B] hover:border-[#CBA338] dark:hover:border-gold-400 shadow-sm hover:shadow-md transition-all duration-300 font-medium text-sm sm:text-base group"
          >
            <FacebookIcon className="w-5 h-5 text-[#1877F2] transition-transform duration-300 group-hover:scale-110" />
            <span>tendanceattitud</span>
          </a>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rejoignez Tendance Attitud' sur Instagram"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#EADFCB] dark:border-gold-400/30 bg-white/90 dark:bg-olive-900/90 text-olive-900 dark:text-gold-200 hover:text-[#CBA338] dark:hover:text-[#FFE88B] hover:border-[#CBA338] dark:hover:border-gold-400 shadow-sm hover:shadow-md transition-all duration-300 font-medium text-sm sm:text-base group"
          >
            <InstagramIcon className="w-5 h-5 text-[#E4405F] transition-transform duration-300 group-hover:scale-110" />
            <span>tendanceattitud</span>
          </a>

          <a
            href={tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rejoignez Tendance Attitud' sur TikTok"
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#EADFCB] dark:border-gold-400/30 bg-white/90 dark:bg-olive-900/90 text-olive-900 dark:text-gold-200 hover:text-[#CBA338] dark:hover:text-[#FFE88B] hover:border-[#CBA338] dark:hover:border-gold-400 shadow-sm hover:shadow-md transition-all duration-300 font-medium text-sm sm:text-base group"
          >
            <TikTokIcon className="w-5 h-5 text-[#242B17] dark:text-white transition-transform duration-300 group-hover:scale-110" />
            <span>@tendanceattitud</span>
          </a>
        </div>
      </motion.div>

      {/* 3 Responsive Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto items-stretch">
        {/* Card 1 (Left): Photo client / balayage */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0, ease: 'easeOut' }}
          className="h-full"
        >
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Voir la réalisation balayage sur Instagram @tendanceattitud"
            className="group relative block aspect-[4/5] w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EADFCB] dark:border-gold-400/25 bg-olive-900 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-[#CBA338] dark:hover:border-gold-400/60 focus:outline-none focus:ring-2 focus:ring-[#CBA338] dark:focus:ring-gold-400"
          >
            {/* Instagram Badge */}
            <div className="absolute top-4 left-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 transition-all duration-300 group-hover:bg-[#CBA338] group-hover:text-black group-hover:scale-110 shadow-md">
              <InstagramIcon className="w-5 h-5" />
            </div>

            {/* Image */}
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src="/photos/IMG_0601.jpeg"
                alt="Balayage blond lumineux et boucles - Salon Tendance Attitud' Allauch"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>

            {/* Gradient Overlay with caption on hover */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left pointer-events-none">
              <div className="flex items-center gap-2 text-[#FFE88B] text-xs font-semibold uppercase tracking-wider mb-1">
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>@tendanceattitud</span>
              </div>
              <p className="text-white text-xs sm:text-sm line-clamp-2 font-light">
                Balayage signature & wavy soyeux personnalisé ✨
              </p>
            </div>
          </a>
        </motion.div>

        {/* Card 2 (Center): Reel Video Player */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
          className="h-full"
        >
          <div className="group relative aspect-[4/5] w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EADFCB] dark:border-gold-400/25 bg-black shadow-xl hover:shadow-2xl transition-all duration-300">
            {/* HTML5 Video */}
            <video
              ref={videoRef}
              src="/photos/IMG_7311.MOV"
              playsInline
              muted={isMuted}
              loop
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
              aria-label="Vidéo Reel Avant / Après Balayage au salon Tendance Attitud'"
            />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 shadow-md text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>Avant / Après Balayage</span>
            </div>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Voir le Reel sur Instagram @tendanceattitud"
              className="absolute top-4 right-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 transition-all duration-300 hover:bg-[#CBA338] hover:text-black hover:scale-110 shadow-md"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>

            {/* Center Play Button Overlay (visible when paused) */}
            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Lancer la vidéo Reel"
                className="absolute inset-0 z-10 flex items-center justify-center bg-black/25 backdrop-blur-[1px] transition-all group-hover:bg-black/35 cursor-pointer focus:outline-none"
              >
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#CBA338]/90 text-white shadow-xl hover:scale-110 transition-transform border border-white/30">
                  <Play className="w-7 h-7 translate-x-0.5 fill-white text-white" />
                </div>
              </button>
            )}

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-0 inset-x-0 z-20 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between pointer-events-auto">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Mettre en pause la vidéo' : 'Lire la vidéo'}
                  className="p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-[#CBA338] hover:text-black transition-colors focus:outline-none focus:ring-2 focus:ring-[#CBA338]"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current translate-x-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                  className="p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-[#CBA338] hover:text-black transition-colors focus:outline-none focus:ring-2 focus:ring-[#CBA338]"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </div>

              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#FFE88B] hover:text-white font-medium flex items-center gap-1.5 transition-colors"
              >
                <span>Reel Instagram</span>
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Card 3 (Right): Photo client smile / storefront */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="h-full"
        >
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Voir la publication salon sur Instagram @tendanceattitud"
            className="group relative block aspect-[4/5] w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[#EADFCB] dark:border-gold-400/25 bg-olive-900 shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-[#CBA338] dark:hover:border-gold-400/60 focus:outline-none focus:ring-2 focus:ring-[#CBA338] dark:focus:ring-gold-400"
          >
            {/* Instagram Badge */}
            <div className="absolute top-4 left-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 transition-all duration-300 group-hover:bg-[#CBA338] group-hover:text-black group-hover:scale-110 shadow-md">
              <InstagramIcon className="w-5 h-5" />
            </div>

            {/* Image */}
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src="/photos/acceuil2.jpeg"
                alt="Accueil chaleureux et expertise coiffure au salon Tendance Attitud' Allauch"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>

            {/* Gradient Overlay with caption on hover */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left pointer-events-none">
              <div className="flex items-center gap-2 text-[#FFE88B] text-xs font-semibold uppercase tracking-wider mb-1">
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>@tendanceattitud</span>
              </div>
              <p className="text-white text-xs sm:text-sm line-clamp-2 font-light">
                Un accueil chaleureux et une passion transmise chaque jour ✨
              </p>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
