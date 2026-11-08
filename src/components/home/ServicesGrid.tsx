'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Specialty {
  id: string;
  title: string;
  image: string;
  alt: string;
}

const SPECIALTIES: Specialty[] = [
  {
    id: 'evenementiel',
    title: 'Coiffure Événementiel',
    image: '/photos/evenementiel.jpg',
    alt: 'Coiffure Événementiel - Chignon et coiffure de fête',
  },
  {
    id: 'boucles',
    title: 'Coupe / Soin cheveux bouclés',
    image: '/photos/coupe signature.jpeg',
    alt: 'Coupe et Soin cheveux bouclés sur mesure',
  },
  {
    id: 'tresses',
    title: 'Tresses',
    image: '/photos/IMG_1508.jpeg',
    alt: 'Tresses et coiffures nattées professionnelles',
  },
  {
    id: 'extensions',
    title: 'Allongement & Volume',
    image: '/photos/extensions.jpeg',
    alt: 'Allongement & Volume - Pose extensions capillaires',
  },
  {
    id: 'soin-profond',
    title: 'Soin Profond',
    image: '/photos/soin sur mesure.jpeg',
    alt: 'Soin Profond - Soins capillaires réparateurs',
  },
  {
    id: 'balayage',
    title: 'Balayage',
    image: '/photos/nos blonds.jpeg',
    alt: 'Balayage lumineux et fondu naturel',
  },
  {
    id: 'hommes',
    title: 'Hommes',
    image: '/photos/homme.jpeg',
    alt: 'Coiffure et coupe pour hommes',
  },
  {
    id: 'colorations',
    title: 'Colorations',
    image: '/photos/coloration.jpeg',
    alt: 'Colorations éclatantes et personnalisées',
  },
];

export default function ServicesGrid() {
  return (
    <section
      id="specialites"
      aria-label="Nos 8 spécialités visuelles"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      {/* 8 Specialties Grid (2 columns on mobile, 4 columns on tablet & desktop) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
        {SPECIALTIES.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
          >
            <Link
              href="#prestations"
              className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-2xl"
              aria-label={`Découvrir la spécialité ${item.title}`}
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/3] relative shadow-md group bg-[#EADFCB]/20 dark:bg-olive-900 border border-[#EADFCB]/60 dark:border-gold-500/20">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 300px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
              </div>
              <p className="font-semibold text-sm sm:text-base text-[#242B17] dark:text-[#FDFBF7] mt-2 text-center transition-colors group-hover:text-gold-600 dark:group-hover:text-gold-400">
                {item.title}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Personalized diagnostic advice note */}
      <p className="text-sm sm:text-base text-center italic text-[#5A6547] dark:text-[#D5DECA] mt-8 max-w-2xl mx-auto px-4">
        N&apos;hésitez pas à faire un diagnostic personnalisé auprès de votre coiffeur pour un résultat adapté à votre style.
      </p>
    </section>
  );
}
