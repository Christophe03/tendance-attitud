'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { REVIEWS } from '../../data/reviews';
import BeforeAfterSlider from '../ui/BeforeAfterSlider';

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
        {/* Subtle authentic calligraphy badge with accessible text (temporairement commenté)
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
        */}

        <h2 className="font-times-cond font-bold text-2xl sm:text-3xl md:text-4xl text-[#FFE88B] text-center max-w-4xl mx-auto px-4 leading-tight mb-3">
          Des transformations capillaires, des cheveux sublimés et surtout : des clients satisfaits
        </h2>

        <p className="text-center text-sm sm:text-base md:text-lg text-white font-normal tracking-wide mb-10">
          <strong className="font-bold text-white">+200 avis :</strong> merci pour votre confiance et votre fidélité
        </p>
      </div>

      {/* 2 Before / After Interactive Comparison Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 max-w-2xl sm:max-w-3xl mx-auto px-4">
        <BeforeAfterSlider
          beforeSrc="/photos/Avant_après/avant3-transformation-capillaire-coiffeur-allauch.jpg"
          afterSrc="/photos/Avant_après/apres3-transformation-capillaire-coiffeur-allauch.jpg"
          beforeAlt="Avant transformation - Cheveux Bouclés / Texturés"
          afterAlt="Après transformation - Cheveux Bouclés / Texturés"
          title="Transformation Cheveux Bouclés / Texturés"
          subtitle="Coupe sur-mesure & révélation du volume et de la boucle naturelle"
        />

        <BeforeAfterSlider
          beforeSrc="/photos/Avant_après/avant7-transformation-capillaire-salon-allauch.jpg"
          afterSrc="/photos/Avant_après/apres7-transformation-capillaire-salon-allauch.jpg"
          beforeAlt="Avant transformation - Balayage / Éclat"
          afterAlt="Après transformation - Balayage / Éclat"
          title="Transformation Balayage / Éclat"
          subtitle="Blond lumineux, reflets fondus & brillance miroir"
        />
      </div>

      {/* Reviews Carousel Wrapper (temporairement commenté)
      <div className="relative flex items-center justify-center gap-2 sm:gap-4 md:gap-6 max-w-3xl mx-auto px-4">
        <button
          type="button"
          onClick={prevReview}
          aria-label="Avis précédent"
          className="flex-shrink-0 p-2 sm:p-3 text-[#FFE88B] hover:text-white hover:bg-[#FFE88B]/10 active:scale-95 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFE88B]/60 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />
        </button>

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

              <blockquote className="text-xs sm:text-sm md:text-base font-normal text-gray-800 italic leading-relaxed max-w-xl mx-auto">
                &ldquo;{currentReview.comment}&rdquo;
              </blockquote>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={nextReview}
          aria-label="Avis suivant"
          className="flex-shrink-0 p-2 sm:p-3 text-[#FFE88B] hover:text-white hover:bg-[#FFE88B]/10 active:scale-95 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FFE88B]/60 cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />
        </button>
      </div>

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
      */}
    </section>
  );
}
