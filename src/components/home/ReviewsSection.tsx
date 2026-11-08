'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { REVIEWS } from '../../data/reviews';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -60 : 60,
    opacity: 0,
  }),
};

export default function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const totalReviews = REVIEWS.length;

  const nextReview = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalReviews);
  }, [totalReviews]);

  const prevReview = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + totalReviews) % totalReviews);
  }, [totalReviews]);

  const goToReview = useCallback((index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  }, [currentIndex]);

  // Autoplay interval every 6s, pauses on hover or focus
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextReview();
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, nextReview]);

  const currentReview = REVIEWS[currentIndex];

  return (
    <section
      aria-label="Avis clients - Des transformations capillaires et clients satisfaits"
      className="w-full bg-[#242B17] text-white py-16 sm:py-24 my-10 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Golden Header & Subtitle */}
      <div className="flex flex-col items-center justify-center text-center px-4 mb-10 select-none">
        {/* Subtle authentic calligraphy badge with accessible text */}
        <div className="mb-4">
          <span className="sr-only">Vous nous faites confiance</span>
          <Image
            src="/images/vous-nous-faites-confiance@2x.webp"
            alt="Vous nous faites confiance"
            width={380}
            height={70}
            priority
            className="w-auto h-9 sm:h-12 md:h-14 max-w-[85vw] object-contain drop-shadow-sm opacity-95 pointer-events-none"
          />
        </div>

        <h2 className="font-times-cond font-bold text-2xl sm:text-3xl md:text-4xl text-[#FFE88B] text-center max-w-4xl mx-auto px-4 leading-tight mb-3">
          Des transformations capillaires, des cheveux sublimés et surtout : des clients satisfaits
        </h2>

        <p className="text-center text-sm sm:text-base md:text-lg text-[#FFE88B]/90 font-medium tracking-wide mb-10">
          + 200 avis : merci pour votre confiance et votre fidélité
        </p>
      </div>

      {/* 2 Before / After Transformation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto px-4 mb-14">
        {/* Card 1: Transformation Cheveux Bouclés / Texturés */}
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-gold-400/30 shadow-2xl bg-olive-900 flex flex-col group transition-all duration-300 hover:border-gold-400/60">
          <div className="relative aspect-[4/3] w-full overflow-hidden flex">
            {/* Before (Avant) */}
            <div className="relative w-1/2 h-full overflow-hidden border-r border-white/20">
              <Image
                src="/photos/acceuil boucle 2.jpeg"
                alt="Avant transformation - Cheveux Bouclés / Texturés"
                fill
                sizes="(max-width: 768px) 50vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/20 shadow-md">
                Avant
              </span>
            </div>

            {/* Central Dividing Split Line */}
            <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-[#FFE88B]/60 shadow-lg z-10 pointer-events-none" />

            {/* After (Après) */}
            <div className="relative w-1/2 h-full overflow-hidden">
              <Image
                src="/photos/coupe texturisante.jpeg"
                alt="Après transformation - Cheveux Bouclés / Texturés"
                fill
                sizes="(max-width: 768px) 50vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 bg-[#FFE88B] text-[#242B17] text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                Après
              </span>
            </div>
          </div>

          {/* Card Label / Footer */}
          <div className="p-4 sm:p-5 bg-olive-900/95 text-center flex-1 flex flex-col justify-center border-t border-gold-400/20">
            <h3 className="font-times-cond font-bold text-lg sm:text-xl text-[#FFE88B] mb-1">
              Transformation Cheveux Bouclés / Texturés
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 font-light">
              Coupe sur-mesure & révélation du volume et de la boucle naturelle
            </p>
          </div>
        </div>

        {/* Card 2: Transformation Balayage / Éclat */}
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-gold-400/30 shadow-2xl bg-olive-900 flex flex-col group transition-all duration-300 hover:border-gold-400/60">
          <div className="relative aspect-[4/3] w-full overflow-hidden flex">
            {/* Before (Avant) */}
            <div className="relative w-1/2 h-full overflow-hidden border-r border-white/20">
              <Image
                src="/photos/acceuil 1.jpeg"
                alt="Avant transformation - Balayage / Éclat"
                fill
                sizes="(max-width: 768px) 50vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/20 shadow-md">
                Avant
              </span>
            </div>

            {/* Central Dividing Split Line */}
            <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-[#FFE88B]/60 shadow-lg z-10 pointer-events-none" />

            {/* After (Après) */}
            <div className="relative w-1/2 h-full overflow-hidden">
              <Image
                src="/photos/nos blonds.jpeg"
                alt="Après transformation - Balayage / Éclat"
                fill
                sizes="(max-width: 768px) 50vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 bg-[#FFE88B] text-[#242B17] text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                Après
              </span>
            </div>
          </div>

          {/* Card Label / Footer */}
          <div className="p-4 sm:p-5 bg-olive-900/95 text-center flex-1 flex flex-col justify-center border-t border-gold-400/20">
            <h3 className="font-times-cond font-bold text-lg sm:text-xl text-[#FFE88B] mb-1">
              Transformation Balayage / Éclat
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 font-light">
              Blond lumineux, reflets fondus & brillance miroir
            </p>
          </div>
        </div>
      </div>

      {/* Reviews Carousel Wrapper */}
      <div className="relative flex items-center justify-center gap-2 sm:gap-4 md:gap-6 max-w-3xl mx-auto px-4">
        {/* Navigation Previous Button */}
        <button
          type="button"
          onClick={prevReview}
          aria-label="Avis précédent"
          className="flex-shrink-0 p-2 sm:p-3 text-[#FFE88B] hover:text-white hover:bg-[#FFE88B]/10 active:scale-95 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFE88B]/60 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />
        </button>

        {/* Pill Card Carousel Area */}
        <div className="relative w-full min-h-[140px] sm:min-h-[120px] flex items-center justify-center">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={currentReview.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_e, { offset, velocity }) => {
                const swipeThreshold = 50;
                if (offset.x < -swipeThreshold || velocity.x < -300) {
                  nextReview();
                } else if (offset.x > swipeThreshold || velocity.x > 300) {
                  prevReview();
                }
              }}
              className="w-full bg-white text-[#1A1A1A] rounded-3xl sm:rounded-full px-6 py-4 sm:px-10 sm:py-5 shadow-2xl border border-gray-100 flex flex-col items-center justify-center text-center cursor-grab active:cursor-grabbing select-none"
            >
              {/* Top Row: Rating badge & Author */}
              <div className="flex items-center justify-center gap-2 mb-1.5 flex-wrap">
                <span className="font-bold text-sm sm:text-base text-gray-900 tracking-tight">
                  5,0 ★
                </span>
                <span className="text-gray-300 font-light">•</span>
                <span className="text-xs sm:text-sm font-semibold text-gray-700">
                  {currentReview.author}
                </span>
                <span className="text-gray-300 font-light">•</span>
                <span className="text-[11px] sm:text-xs text-gray-500 font-medium">
                  {currentReview.date}
                </span>
              </div>

              {/* Review Comment */}
              <blockquote className="text-xs sm:text-sm md:text-base font-normal text-gray-800 italic leading-relaxed max-w-xl mx-auto">
                &ldquo;{currentReview.comment}&rdquo;
              </blockquote>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Next Button */}
        <button
          type="button"
          onClick={nextReview}
          aria-label="Avis suivant"
          className="flex-shrink-0 p-2 sm:p-3 text-[#FFE88B] hover:text-white hover:bg-[#FFE88B]/10 active:scale-95 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFE88B]/60 cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />
        </button>
      </div>

      {/* Pagination indicators / dots */}
      <div
        className="flex items-center justify-center gap-2 mt-6"
        role="tablist"
        aria-label="Indicateurs des avis"
      >
        {REVIEWS.map((review, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={review.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Aller à l'avis ${idx + 1}`}
              onClick={() => goToReview(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFE88B]/60 ${
                isActive
                  ? 'w-6 h-2 bg-[#FFE88B]'
                  : 'w-2 h-2 bg-[#FFE88B]/30 hover:bg-[#FFE88B]/60'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
