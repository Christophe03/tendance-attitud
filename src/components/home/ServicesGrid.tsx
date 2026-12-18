'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { SALON_INFO } from '../../data/salonInfo';

interface Specialty {
  id: string;
  title: string;
  image: string;
  alt: string;
}

const SPECIALTIES: Specialty[] = [
  {
    id: 'soins-sur-mesure',
    title: 'Soins sur-mesure',
    image: '/photos/soin sur mesure.jpeg',
    alt: "Soins sur-mesure capillaires - Salon Tendance Attitud'",
  },
  {
    id: 'coupe-signature-texturisante',
    title: 'Coupe signature / Coupe texturisante',
    image: '/photos/coupe texturisante.jpeg',
    alt: 'Coupe signature et coupe texturisante sur cheveux naturels',
  },
  {
    id: 'la-couleur',
    title: 'La couleur',
    image: '/photos/coloration.jpeg',
    alt: 'La couleur - Colorations éclatantes et personnalisées',
  },
  {
    id: 'le-blond',
    title: 'Le blond',
    image: '/photos/nos blonds.jpeg',
    alt: 'Le blond - Balayage et décoloration lumineuse',
  },
  {
    id: 'la-permanente',
    title: 'La permanente / Afro, permanente',
    image: '/photos/coupe texturisante.jpeg',
    alt: 'La permanente et Afro permanente sur mesure',
  },
  {
    id: 'evenementiel-mariage',
    title: 'Évènementiel / Mariage',
    image: '/photos/evenementiel.jpg',
    alt: 'Évènementiel et Mariage - Coiffures de fête et chignons',
  },
  {
    id: 'extensions',
    title: 'Extensions',
    image: '/images/photos/TA005.jpeg',
    alt: 'Extensions capillaires - Allongement et volume',
  },
  {
    id: 'tresses',
    title: 'Tresses',
    image: '/photos/tresses.jpeg',
    alt: 'Tresses et nattes artistiques professionnelles',
  },
  {
    id: 'homme',
    title: 'Homme',
    image: '/images/photos/TA008.jpeg',
    alt: 'Coiffure et coupe pour Homme',
  },
  {
    id: 'enfants',
    title: 'Enfants',
    image: '/images/photos/TA006.jpeg',
    alt: 'Coiffure et coupe pour Enfants',
  },
];

export default function ServicesGrid() {
  return (
    <section
      id="specialites"
      aria-label="Nos spécialités et prestations"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      {/* 10 Specialties Grid (2 cols mobile, 3 cols tablet, 5 cols desktop) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
        {SPECIALTIES.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
          >
            <a
              href={SALON_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-2xl"
              aria-label={`Réserver ${item.title} sur Planity`}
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
            </a>
          </motion.div>
        ))}
      </div>

      {/* Personalized diagnostic advice note */}
      <p className="text-sm sm:text-base text-center italic text-[#5A6547] dark:text-[#D5DECA] mt-8 max-w-5xl lg:whitespace-nowrap mx-auto px-4">
        Sublimez vos cheveux grâce à des conseils professionnels et des soins adaptés à leur nature.
      </p>
    </section>
  );
}
