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
      {/* Background ambient salon interior texture with deep dark overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10 mix-blend-luminosity">
        <Image
          src="/images/salon/interior-v2.webp"
          alt="Intérieur chaleureux et moderne du salon de coiffure Tendance Attitud à Allauch"
          fill
          sizes="100vw"
          className="object-cover object-center filter blur-[1px]"
        />
        <div className="absolute inset-0 bg-[#242B17]/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading and presentation text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Gold Serif Heading */}
            <h2 className="font-times-cond text-4xl sm:text-5xl lg:text-6xl text-[#FFE88B] font-bold leading-tight mb-6">
              <LetterReveal text={"Le salon, notre\néquipe"} stagger={0.035} />
            </h2>

            {/* Description Copy */}
            <div className="space-y-4 text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed font-normal">
              <p>
                Fondé et animé avec passion par{' '}
                <strong className="font-semibold text-white">Nathalie</strong>, le salon{' '}
                <strong className="font-bold text-[#FFE88B]">Tendance Attitud</strong> à Allauch
                est le fruit de plus de 30 années d&apos;expérience et de dévouement à l&apos;art
                de la coiffure.
              </p>
              <p>
                Aux côtés de <strong className="font-semibold text-white">Stéphanie</strong> et
                d&apos;une équipe attentionnée, Nathalie vous accueille dans une atmosphère
                chaleureuse, bienveillante et conviviale pour une parenthèse de beauté sur-mesure.
                Notre salon maîtrise l&apos;accompagnement de toutes les textures capillaires :
                du lissage brésilien soyeux haute précision à la révélation des boucles
                naturelles, sans oublier les protocoles de soin d&apos;exception tels que le rituel{' '}
                <span className="text-[#FFE88B] font-semibold">Tokio Inkarami</span>.
              </p>
              <p>
                Chaque prestation s&apos;appuie sur un diagnostic personnalisé approfondi et des
                conseils d&apos;experts pour sublimer votre style tout en préservant durablement la
                santé et la vitalité de vos cheveux.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Circular Member Portraits + Ambient Salon Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col items-center justify-center space-y-8"
          >
            {/* Circular Member Portraits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6 w-full max-w-lg mx-auto justify-items-center">
              {/* Member 1: Nathalie */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full bg-[#FFE88B] p-1.5 shadow-xl ring-4 ring-[#FFE88B]/40 relative transition-transform duration-300 group-hover:scale-105">
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <Image
                      src="/images/salon/team-v2.webp"
                      alt="Nathalie, fondatrice et experte de l'équipe Tendance Attitud"
                      fill
                      sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 192px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide mt-2">
                  Nathalie
                </h3>
                <span className="text-xs uppercase tracking-wider text-[#FFE88B] font-semibold mt-1">
                  Fondatrice & Experte Capillaire
                </span>
                <p className="text-xs sm:text-sm text-neutral-300 mt-2 max-w-[210px] leading-relaxed">
                  Plus de 30 ans de passion, experte en diagnostics sur-mesure et valorisation de toutes les textures de cheveux.
                </p>
              </div>

              {/* Member 2: Stéphanie */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full bg-[#FFE88B] p-1.5 shadow-xl ring-4 ring-[#FFE88B]/40 relative transition-transform duration-300 group-hover:scale-105">
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <Image
                      src="/photos/stephanie.jpeg"
                      alt="Stéphanie, coiffeuse experte de l'équipe Tendance Attitud"
                      fill
                      sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 192px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide mt-2">
                  Stéphanie
                </h3>
                <span className="text-xs uppercase tracking-wider text-[#FFE88B] font-semibold mt-1">
                  Coiffeuse Experte
                </span>
                <p className="text-xs sm:text-sm text-neutral-300 mt-2 max-w-[210px] leading-relaxed">
                  40 ans d&apos;expérience dans l&apos;art de la coiffure, passionnée par l&apos;écoute, les coupes précises et la beauté naturelle de chaque chevelure.
                </p>
              </div>
            </div>

            {/* Ambient Salon Interior Card */}
            <div className="w-full max-w-md relative rounded-2xl overflow-hidden border border-[#FFE88B]/30 shadow-2xl aspect-[16/8] group">
              <Image
                src="/images/salon/interior-v2.webp"
                alt="Intérieur moderne du salon de coiffure Tendance Attitud à Allauch"
                fill
                sizes="(max-width: 640px) 100vw, 448px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-3.5">
                <div className="text-xs sm:text-sm font-medium text-white/95 flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#FFE88B] animate-pulse" />
                  <span>Le salon à Allauch • Convivialité, écoute & détente</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
