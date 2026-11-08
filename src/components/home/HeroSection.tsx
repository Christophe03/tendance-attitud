'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const REASSURANCE_ITEMS = [
  'Tous les types de cheveux',
  'Diagnostic offert',
  'Soin sur mesure',
  'Devis personnalisé',
  'Ambiance chaleureuse',
];

export default function HeroSection() {
  return (
    <section
      aria-label="Salon de coiffure Tendance Attitud à Allauch - Tous les types de cheveux"
      className="relative w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 pb-10 sm:pt-6 sm:pb-14"
    >
      <div className="relative mx-auto max-w-5xl">
        {/* Triptych Wrapper */}
        <div className="relative">
          {/* Triptych Grid: 3 vertical arched cards */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 md:gap-3.5 items-stretch">
            {/* Card 1: Left - Blonde brushing waves */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="group relative h-[380px] sm:h-[480px] md:h-[580px] lg:h-[640px] rounded-t-[70px] sm:rounded-t-[100px] md:rounded-t-[130px] lg:rounded-t-[150px] rounded-b-2xl sm:rounded-b-3xl overflow-hidden border border-[#EADFCB]/60 dark:border-gold-500/25 shadow-2xl shadow-black/40 dark:shadow-black/70 bg-olive-900"
            >
              <Image
                src="/photos/acceuil 1.jpeg"
                alt="Coiffure lissage et ondulations blondes - Salon Tendance Attitud"
                fill
                priority
                sizes="(max-width: 640px) 33vw, (max-width: 1024px) 30vw, 360px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Subtle dark gradient overlay for optimal text contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/35 pointer-events-none" />
            </motion.div>

            {/* Card 2: Center - Nathalie smiling in front of the salon */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="group relative h-[380px] sm:h-[480px] md:h-[580px] lg:h-[640px] rounded-t-[70px] sm:rounded-t-[100px] md:rounded-t-[130px] lg:rounded-t-[150px] rounded-b-2xl sm:rounded-b-3xl overflow-hidden border border-[#EADFCB]/80 dark:border-gold-400/40 shadow-2xl shadow-black/50 dark:shadow-black/80 bg-olive-900"
            >
              <Image
                src="/photos/stephanie.jpeg"
                alt="Nathalie devant le salon de coiffure Tendance Attitud à Allauch"
                fill
                priority
                sizes="(max-width: 640px) 33vw, (max-width: 1024px) 30vw, 360px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Subtle dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/40 pointer-events-none" />
            </motion.div>

            {/* Card 3: Right - Voluminous curly hair */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="group relative h-[380px] sm:h-[480px] md:h-[580px] lg:h-[640px] rounded-t-[70px] sm:rounded-t-[100px] md:rounded-t-[130px] lg:rounded-t-[150px] rounded-b-2xl sm:rounded-b-3xl overflow-hidden border border-[#EADFCB]/60 dark:border-gold-500/25 shadow-2xl shadow-black/40 dark:shadow-black/70 bg-olive-900"
            >
              <Image
                src="/photos/acceuil boucle 2.jpeg"
                alt="Coiffure boucles volumineuses et naturelles - Salon Tendance Attitud"
                fill
                priority
                sizes="(max-width: 640px) 33vw, (max-width: 1024px) 30vw, 360px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Subtle dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/35 pointer-events-none" />
            </motion.div>
          </div>

          {/* Calligraphy & Text overlay across the triptych */}
          <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between items-center py-5 sm:py-8 md:py-12 lg:py-14 px-2 sm:px-4 text-center">
            {/* Badge / Tagline: "Salon de coiffure & brunch" */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="inline-flex items-center justify-center px-3.5 py-1 sm:px-5 sm:py-1.5 md:px-6 md:py-2 rounded-full border border-[#CBA338]/60 dark:border-gold-400/50 bg-black/45 backdrop-blur-md shadow-lg shadow-black/40"
            >
              <span className="font-times-cond font-bold text-xs sm:text-sm md:text-base text-[#FAF8F5] dark:text-[#FFE88B] tracking-wide select-none">
                Salon de coiffure &amp; brunch
              </span>
            </motion.div>

            {/* Main Title: "Tous les types de cheveux" */}
            <div className="w-full my-auto px-2">
              <h1 className="w-full">
                {/* Accessible screen-reader heading with high-value local SEO keywords */}
                <span className="sr-only">
                  Salon de coiffure à Allauch - Tous les types de cheveux
                </span>

                {/* Visual calligraphy title in Luxurious Script */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.25 }}
                  className="block font-luxurious text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-[#CBA338] dark:text-[#FFE88B] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] leading-tight select-none px-2"
                >
                  Tous les types de cheveux
                </motion.span>
              </h1>
            </div>

            {/* Subtitles */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="w-full max-w-2xl px-2 space-y-1 sm:space-y-1.5"
            >
              <p className="font-times-cond sm:font-aileron font-bold sm:font-semibold text-xs sm:text-base md:text-xl lg:text-2xl text-[#FFE88B] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] tracking-tight sm:tracking-normal select-none">
                Depuis plus de 30 ans
              </p>
              <p className="font-aileron font-medium text-[11px] sm:text-sm md:text-base lg:text-lg text-[#FDFBF7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] leading-tight sm:leading-relaxed select-none">
                Notre expertise au service de vos cheveux raides ou bouclés/crépus
              </p>
            </motion.div>
          </div>
        </div>

        {/* Reassurance bar underneath the 3 arches */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="mt-6 w-full py-3 px-4 border-y border-[#EADFCB]/60 dark:border-gold-500/20 bg-white/70 dark:bg-[#1A2010]/70 backdrop-blur-sm rounded-xl text-[#242B17] dark:text-[#FDFBF7] shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 md:gap-x-7 gap-y-2 text-xs sm:text-sm font-medium text-center">
            {REASSURANCE_ITEMS.map((item, index) => (
              <React.Fragment key={item}>
                {index > 0 && (
                  <Heart
                    className="hidden sm:inline-block w-3 h-3 text-[#CBA338] dark:text-[#FFE88B] fill-current opacity-60 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Heart
                    className="sm:hidden w-3 h-3 text-[#CBA338] dark:text-[#FFE88B] fill-current opacity-80 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </span>
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
