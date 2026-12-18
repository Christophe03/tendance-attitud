'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import LetterReveal from '../ui/LetterReveal';

export default function AboutSection() {
  return (
    <section
      id="equipe"
      aria-label="Le salon, notre équipe"
      className="bg-[#242B17] text-white py-16 sm:py-24 my-10 relative overflow-hidden"
    >
      {/* Background salon interior photo with subtle dark scrim for readability */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/photos/Photos de profil/fond.jpeg"
          alt="Intérieur chaleureux et moderne du salon de coiffure Tendance Attitud' à Allauch"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75 lg:bg-gradient-to-r lg:from-black/65 lg:via-black/45 lg:to-black/55" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading and presentation text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col justify-center lg:pt-4"
          >
            {/* Gold Serif Heading */}
            <h2 className="font-times-cond text-4xl sm:text-5xl lg:text-6xl text-[#FFE88B] font-bold leading-tight mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              <LetterReveal text={"Le salon, notre\néquipe"} stagger={0.035} />
            </h2>

            {/* Description Copy */}
            <p className="text-sm sm:text-base lg:text-[17px] text-white/95 leading-relaxed font-normal drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
              Depuis 20 ans, Tendance Attitud&apos; cultive une même passion : sublimer toutes les
              textures de cheveux, des plus lisses aux plus bouclées et crépus. Notre équipe vous
              accueille dans un cadre familial et chaleureux, où chaque cliente bénéficie d&apos;une
              attention personnalisée. Ici, toutes les générations se retrouvent autour d&apos;une
              même envie : se sentir bien et révéler la beauté de leurs cheveux.
            </p>
          </motion.div>

          {/* Right Column: Team Member Portraits & Bios */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-8 items-start"
          >
            {/* Member 1: Nathalie */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-44 sm:w-56 md:w-64 aspect-[4/5] relative mb-2 transition-transform duration-300 group-hover:scale-[1.03]">
                <Image
                  src="/photos/Photos de profil/Image-prodil-site-tendanceattitud/1.png"
                  alt="Nathalie, coloriste experte de l'équipe Tendance Attitud'"
                  fill
                  sizes="(max-width: 640px) 224px, 256px"
                  className="object-contain object-bottom drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
                />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#FFE88B] tracking-wide drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
                Nathalie - coloriste experte
              </h3>
              <p className="text-xs sm:text-sm text-white/95 mt-2.5 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                Forte de plus de 30 ans d&apos;expérience, Nathalie est coloriste experte certifiée.
                Grâce à son expérience acquise durant 10 ans en tant que coiffeuse ambassadrice,
                formatrice et Artist pour des marques de renom comme Mizani et Redken, elle met son
                savoir-faire au service de toutes les textures et de toutes les envies. Passionnée
                par la diversité des cheveux, elle accorde une place essentielle à l&apos;écoute et
                au conseil pour proposer à chaque cliente un accompagnement sur mesure, toujours
                avec attention et bienveillance.
              </p>
            </div>

            {/* Member 2: Stéphanie */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-44 sm:w-56 md:w-64 aspect-[4/5] relative mb-2 transition-transform duration-300 group-hover:scale-[1.03]">
                <Image
                  src="/photos/Photos de profil/Image-prodil-site-tendanceattitud/2.png"
                  alt="Stéphanie, coiffeuse experte de l'équipe Tendance Attitud'"
                  fill
                  sizes="(max-width: 640px) 224px, 256px"
                  className="object-contain object-bottom drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
                />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#FFE88B] tracking-wide drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
                Stéphanie - l&apos;expérience et la bonne humeur
              </h3>
              <p className="text-xs sm:text-sm text-white/95 mt-2.5 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                Avec 45 ans d&apos;expérience, Stéphanie partage toujours la même passion pour son
                métier et le plaisir de satisfaire toutes les générations. Spécialiste des
                balayages et des mèches, elle aime mettre son expertise au service de résultats
                lumineux et personnalisés. Et parce qu&apos;un beau moment au salon passe aussi par
                le sourire, Stéphanie apporte chaque jour son humour et sa bonne humeur, pour une
                ambiance conviviale qui fait du bien.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
