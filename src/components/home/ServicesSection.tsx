'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICE_CATEGORIES } from '../../data/services';
import { SALON_INFO } from '../../data/salonInfo';
import ServiceItem from './ServiceItem';

const CATEGORY_TITLES: Record<string, string> = {
  boucles: 'FEMMES BOUCLÉS / ONDULÉS / BOUCLÉS',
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
      className="relative w-full max-w-6xl mx-auto px-4 py-12 sm:py-20"
    >
      {/* Intro Banner */}
      <div className="bg-[#FFF9EE] dark:bg-[#1A2010] border border-[#EADFCB]/80 dark:border-gold-500/20 rounded-3xl p-6 sm:p-10 text-center mb-10 shadow-sm">
        {/* Badge / Tag */}
        <div>
          <span className="inline-block bg-[#242B17] text-[#FFE88B] dark:bg-[#FFE88B] dark:text-[#242B17] px-4 py-1 rounded-full text-xs sm:text-sm font-bold tracking-wider mb-4">
            1 service de coiffure offert !
          </span>
        </div>

        {/* Script title */}
        <h2 className="font-luxurious text-6xl sm:text-7xl md:text-8xl text-[#CBA338] dark:text-[#FFE88B] mb-4 leading-tight">
          Nos prestations
        </h2>

        {/* Explanatory copy */}
        <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed mb-6 font-normal">
          Chaque prestation débute par un diagnostic capillaire gratuit afin de vous prodiguer un soin ciblé adapté à vos cheveux. Nous vous invitons à choisir la formule qui vous convient le mieux selon vos envies (prestations à la carte ou formules avec diagnostic et conseils personnalisés). Vous profiterez par ailleurs de boissons offertes tout au long de votre rendez-vous.
        </p>

        {/* CTA Button */}
        <div>
          <a
            href={SALON_INFO.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-[#242B17] hover:bg-[#394326] text-[#FFE88B] dark:bg-[#FFE88B] dark:hover:bg-[#f6de76] dark:text-[#242B17] px-6 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-sm hover:shadow cursor-pointer"
          >
            Un diagnostic personnalisé et certifié
          </a>
        </div>
      </div>

      {/* 4 Circular Category Buttons */}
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
              {/* Circular image with active gold ring */}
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

              {/* Bold Category Label */}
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

      {/* Pricing List Section */}
      <div className="max-w-4xl mx-auto">
        {/* Title above list matching selected category & Subtitle */}
        <div className="text-center mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-[#FDFBF7] uppercase font-sans">
            {displayTitle}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1.5 italic">
            Le tarif de chaque prestation sera fixé seulement après diagnostic personnalisé.
          </p>
          {activeCategory.description && (
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-2 max-w-2xl mx-auto leading-relaxed">
              {activeCategory.description}
            </p>
          )}
        </div>

        {/* Service rows / cards with Framer Motion Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="space-y-3 sm:space-y-4"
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
