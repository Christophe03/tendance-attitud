'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const HAIR_TYPES = [
  'Boucles',
  'Lisses',
  'Ondulés',
  'Crépus',
  'Frisés',
  'Boucles',
  'Lisses',
  'Ondulés',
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
          <div className="grid grid-cols-3 gap-1 sm:gap-2 md:gap-2.5 items-stretch">
            {/* Card 1: Left - Blonde brushing waves */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="group relative h-[320px] sm:h-[460px] md:h-[560px] lg:h-[640px] rounded-t-[56px] sm:rounded-t-[100px] md:rounded-t-[130px] lg:rounded-t-[150px] overflow-hidden border border-[#EADFCB]/60 dark:border-gold-500/25 shadow-2xl shadow-black/40 dark:shadow-black/70 bg-olive-900"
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/35 pointer-events-none" />
            </motion.div>

            {/* Card 2: Center - Textured hair */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="group relative h-[320px] sm:h-[460px] md:h-[560px] lg:h-[640px] rounded-t-[56px] sm:rounded-t-[100px] md:rounded-t-[130px] lg:rounded-t-[150px] overflow-hidden border border-[#EADFCB]/80 dark:border-gold-400/40 shadow-2xl shadow-black/50 dark:shadow-black/80 bg-olive-900"
            >
              <Image
                src="/photos/coupe texturisante.jpeg"
                alt="Coiffure sur cheveux texturisés - Salon Tendance Attitud"
                fill
                priority
                sizes="(max-width: 640px) 33vw, (max-width: 1024px) 30vw, 360px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Subtle dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/40 pointer-events-none" />
            </motion.div>

            {/* Card 3: Right - Voluminous curly hair */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="group relative h-[320px] sm:h-[460px] md:h-[560px] lg:h-[640px] rounded-t-[56px] sm:rounded-t-[100px] md:rounded-t-[130px] lg:rounded-t-[150px] overflow-hidden border border-[#EADFCB]/60 dark:border-gold-500/25 shadow-2xl shadow-black/40 dark:shadow-black/70 bg-olive-900"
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/35 pointer-events-none" />
            </motion.div>
          </div>

          {/* Calligraphy & Text overlay across the triptych matching maquette */}
          <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center items-center px-3 sm:px-6 text-center">
            {/* Unified Central Text Group */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="w-full max-w-5xl flex flex-col items-center justify-center space-y-1 sm:space-y-1.5 md:space-y-2"
            >
              {/* Line 1: Script Title "Tous les types de cheveux" */}
              <h1 className="w-full">
                <span className="sr-only">
                  Salon de coiffure à Allauch - Tous les types de cheveux
                </span>
                <span className="block font-luxurious text-[26px] sm:text-5xl md:text-6xl lg:text-7xl xl:text-[82px] text-[#FFE88B] drop-shadow-[0_4px_22px_rgba(0,0,0,0.95)] leading-tight select-none px-2 md:whitespace-nowrap">
                  Tous les types de cheveux
                </span>
              </h1>

              {/* Line 2: "Depuis plus de 20 ans" */}
              <p className="font-times-cond font-bold text-base sm:text-xl md:text-2xl lg:text-[28px] text-[#FFE88B] drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] tracking-normal select-none">
                Depuis plus de 20 ans
              </p>

              {/* Line 3: "Notre expertise au service de vos cheveux lisses, bouclés et crépus" */}
              <p className="font-aileron font-bold text-[11px] sm:text-sm md:text-base lg:text-[18px] text-[#FFE88B] drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] mx-auto leading-snug select-none px-2 md:whitespace-nowrap">
                Notre expertise au service de vos cheveux lisses, bouclés et crépus
              </p>

              {/* Line 4: "Salon de coiffure à Allauch" */}
              <p className="pt-3 sm:pt-4 md:pt-6 font-times-cond font-bold text-lg sm:text-2xl md:text-3xl lg:text-[34px] text-[#FFE88B] drop-shadow-[0_2px_18px_rgba(0,0,0,0.95)] tracking-wide select-none">
                Salon de coiffure à Allauch
              </p>
            </motion.div>
          </div>
        </div>

        {/* Reassurance bar underneath the 3 arches: Boucles, Lisses, Ondulés, Crépus, Frisés... */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          className="mt-1 sm:mt-1.5 w-full py-2.5 sm:py-3.5 border-y border-[#E8DEC8] dark:border-gold-500/25 bg-[#FFF9EA] dark:bg-[#1D2313] text-[#242B17] dark:text-[#FFE88B] shadow-sm rounded-b-xl sm:rounded-b-2xl overflow-hidden"
          aria-label="Textures capillaires : Boucles, Lisses, Ondulés, Crépus, Frisés"
        >
          <div className="animate-ticker">
            {/* Track 1 */}
            <div className="flex items-center gap-x-6 sm:gap-x-10 pr-6 sm:pr-10 shrink-0">
              {HAIR_TYPES.map((item, index) => (
                <span
                  key={`track1-${item}-${index}`}
                  className="inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap text-xs sm:text-sm md:text-base font-medium tracking-wide"
                >
                  <Heart
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#242B17] dark:text-[#FFE88B] shrink-0"
                    fill="none"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            {/* Track 2 (Duplicate for continuous seamless loop) */}
            <div
              className="flex items-center gap-x-6 sm:gap-x-10 pr-6 sm:pr-10 shrink-0"
              aria-hidden="true"
            >
              {HAIR_TYPES.map((item, index) => (
                <span
                  key={`track2-${item}-${index}`}
                  className="inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap text-xs sm:text-sm md:text-base font-medium tracking-wide"
                >
                  <Heart
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#242B17] dark:text-[#FFE88B] shrink-0"
                    fill="none"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

