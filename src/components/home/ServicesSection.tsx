'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICE_CATEGORIES } from '../../data/services';
import { SALON_INFO } from '../../data/salonInfo';
import ServiceItem from './ServiceItem';

const CATEGORY_TITLES: Record<string, string> = {
  boucles: 'FEMMES BOUCLES : ONDULÉS / BOUCLÉS',
  lissage: 'LISSAGE BRÉSILIEN & AU TANIN',
  crepus: 'CHEVEUX CRÉPUS & TEXTURÉS',
  ondulations: 'ONDULATIONS & EFFET WAVY',
};

export default function ServicesSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    SERVICE_CATEGORIES[0]?.id || 'boucles'
  );

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    SERVICE_CATEGORIES[0];

  const displayTitle =
    CATEGORY_TITLES[activeCategory.id] || activeCategory.title;

  return (
    <section
      id="prestations"
      aria-label="Nos prestations"
      className="relative w-full py-12 sm:py-20"
    >
      {/* Intro Banner matching mockup - full viewport width */}
      <div className="w-full bg-[#FFF6E3] dark:bg-[#1A2010] border-y border-[#EADFCB]/80 dark:border-gold-500/20 py-10 sm:py-12 px-4 sm:px-8 text-center mb-10">
        <div className="max-w-5xl mx-auto">
        {/* Mixed Sans + Script title: "Nos prestations" */}
        <h2 className="flex items-baseline justify-center gap-2 mb-4 leading-tight">
          <span className="font-sans font-bold text-lg sm:text-xl md:text-2xl text-[#242B17] dark:text-[#FDFBF7]">
            Nos
          </span>
          <span className="font-luxurious text-5xl sm:text-6xl md:text-7xl text-[#1A1A1A] dark:text-[#FFE88B] [text-shadow:1px_1px_0_#CBA338] dark:[text-shadow:none]">
            prestations
          </span>
          <span className="sr-only">Nos prestations</span>
        </h2>

        {/* Explanatory copy */}
        <div className="text-xs sm:text-sm md:text-[15px] text-[#242B17]/90 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed mb-7 font-normal space-y-1">
          <p>Informations pratiques :</p>
          <p>
            Chaque prestation débute par un{' '}
            <strong className="font-bold text-[#242B17] dark:text-white">
              diagnostic capillaire gratuit
            </strong>
            , suivi d&apos;un devis personnalisé établi avant toute intervention.
          </p>
          <p>
            Vous avez une demande particulière ou souhaitez bénéficier de conseils adaptés à vos
            cheveux ? Prenez rendez-vous pour un diagnostic gratuit de 15 minutes. Nous prendrons
            le temps d&apos;échanger sur vos envies et vos besoins.
          </p>
        </div>

        {/* CTA Button */}
        <div>
          <a
            href={SALON_INFO.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#3A3408] hover:bg-[#4D450B] text-white dark:bg-[#FFE88B] dark:hover:bg-[#f6de76] dark:text-[#242B17] px-6 py-2.5 rounded-lg text-sm sm:text-base font-medium tracking-wide transition-colors shadow-sm hover:shadow cursor-pointer"
          >
            Un diagnostic personnalisé offert
          </a>
        </div>
        </div>
      </div>

      {/* 4 Circular Category Buttons (temporairement commenté)
      <div className="flex items-center justify-center gap-4 sm:gap-8 md:gap-12 flex-wrap mb-8 sm:mb-10">
        {SERVICE_CATEGORIES.map((category) => {
          const isActive = category.id === activeCategory.id;

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategoryId(category.id)}
              className="group flex flex-col items-center focus:outline-none cursor-pointer transition-transform duration-200 hover:scale-105"
              aria-label={`Afficher les prestations pour ${category.name}`}
              aria-pressed={isActive}
            >
              <div
                className={`relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden transition-all duration-300 ${
                  isActive
                    ? 'ring-4 ring-[#CBA338] dark:ring-[#FFE88B] ring-offset-2 ring-offset-[#FAF8F5] dark:ring-offset-[#242B17] shadow-[0_0_20px_rgba(203,163,56,0.25)] scale-105'
                    : 'ring-2 ring-gray-300 dark:ring-[#FFE88B]/40 opacity-80 group-hover:opacity-100 group-hover:ring-[#CBA338] dark:group-hover:ring-[#FFE88B]'
                }`}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 80px, (max-width: 768px) 112px, 128px"
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <span
                className={`mt-2.5 sm:mt-3 text-xs sm:text-sm tracking-widest uppercase font-bold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#CBA338] dark:text-[#FFE88B] font-extrabold scale-105'
                    : 'text-gray-700 dark:text-[#FFE88B]/70 group-hover:text-[#CBA338] dark:group-hover:text-[#FFE88B]'
                }`}
              >
                {category.name}
              </span>
            </button>
          );
        })}
      </div>
      */}

      {/* Pricing List Section */}
      <div className="max-w-4xl mx-auto px-4">
        {/* Left-aligned category heading & centered descriptive subtitle */}
        <div className="mb-6">
          <h3 className="text-left text-base sm:text-lg font-extrabold tracking-tight text-[#4A3F0E] dark:text-[#FFE88B] uppercase font-sans mb-3">
            {displayTitle}
          </h3>
          {activeCategory.description && (
            <p className="text-center text-sm sm:text-base text-[#4A3F0E] dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
              {activeCategory.description}
            </p>
          )}
        </div>

        {/* Unified white card containing all service rows separated by subtle dividers */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="bg-white dark:bg-[#1E2513] rounded-2xl border border-gray-200/80 dark:border-gold-500/20 shadow-[0_4px_24px_rgba(0,0,0,0.05)] divide-y divide-gray-100 dark:divide-gold-500/15 overflow-hidden"
          >
            {activeCategory.services.map((service) => (
              <ServiceItem key={service.id} service={service} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
