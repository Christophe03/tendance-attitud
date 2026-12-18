'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Phone, Calendar, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import { SALON_INFO } from '../../data/salonInfo';
import { useTheme } from '@/context/ThemeContext';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  let theme: 'light' | 'dark' = 'light';
  let toggleTheme = () => {};
  try {
    const themeCtx = useTheme();
    theme = themeCtx.theme;
    toggleTheme = themeCtx.toggleTheme;
  } catch {
    // Graceful fallback if Header is rendered outside of ThemeProvider
  }

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // Detect scroll position to shrink logo and smoothly place it inside the menu
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F5]/95 dark:bg-[#242B17]/95 shadow-md border-b border-[#EADFCB] dark:border-gold-500/20'
          : 'bg-[#FAF8F5]/85 dark:bg-[#242B17]/90 border-b border-[#EADFCB]/50 dark:border-gold-500/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 transition-all duration-300">
          {/* Left Zone (Flex-1) */}
          <div className="flex-1 flex items-center justify-start">
            {/* Desktop Left Nav */}
            <nav className="hidden md:flex items-center space-x-5 lg:space-x-8">
              <a
                href="#presentation"
                className="text-sm lg:text-base font-bold tracking-wider text-[#242B17] dark:text-[#FFE88B] hover:text-[#CBA338] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                Présentation
              </a>
              <a
                href="#prestations"
                className="text-sm lg:text-base font-bold tracking-wider text-[#242B17] dark:text-[#FFE88B] hover:text-[#CBA338] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                Prestations
              </a>
              <a
                href="#equipe"
                className="text-sm lg:text-base font-bold tracking-wider text-[#242B17] dark:text-[#FFE88B] hover:text-[#CBA338] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                L'équipe
              </a>
            </nav>

            {/* Mobile Left: Direct Call Button */}
            <div className="flex md:hidden items-center">
              <a
                href={`tel:${SALON_INFO.phoneRaw}`}
                className="p-2 text-[#242B17] dark:text-[#FFE88B] hover:text-[#CBA338] dark:hover:text-white rounded-full border border-[#CBA338]/40 dark:border-[#FFE88B]/40 hover:border-[#CBA338] dark:hover:border-[#FFE88B] transition-colors"
                aria-label="Appeler le salon au 06 59 26 65 33"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Center Logo (Zone 2) - Perfectly Centered on Mobile, Tablet & Desktop */}
          <div className="flex items-center justify-center shrink-0 px-2 sm:px-4 md:px-6 z-20">
            <Link
              href="/"
              className={`group relative flex items-center justify-center rounded-full bg-white transition-all duration-300 ease-out hover:scale-105 ${
                isScrolled
                  ? 'translate-y-0 shadow-[0_4px_16px_rgba(0,0,0,0.12)] ring-1 ring-[#EADFCB] dark:ring-gold-500/30'
                  : 'translate-y-2 sm:translate-y-3.5 md:translate-y-5 lg:translate-y-6 shadow-[0_8px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] ring-2 ring-[#EADFCB]/80 dark:ring-gold-500/40'
              }`}
              aria-label="Retour à l'accueil Salon Tendance Attitud'"
            >
              <div
                className={`rounded-full overflow-hidden p-1 sm:p-1.5 md:p-2 bg-white flex items-center justify-center transition-all duration-300 ease-out ${
                  isScrolled
                    ? 'w-[58px] h-[58px] sm:w-[68px] sm:h-[68px] md:w-[76px] md:h-[76px] lg:w-[78px] lg:h-[78px]'
                    : 'w-[74px] h-[74px] sm:w-[91px] sm:h-[91px] md:w-[115px] md:h-[115px] lg:w-[130px] lg:h-[130px] xl:w-[130px] xl:h-[130px]'
                }`}
              >
                <Image
                  src="/images/logo.png"
                  alt="Logo Salon Tendance Attitud' Allauch"
                  width={145}
                  height={145}
                  sizes="(max-width: 640px) 44px, (max-width: 768px) 61px, (max-width: 1024px) 85px, (max-width: 1280px) 105px, 118px"
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Right Zone (Flex-1) */}
          <div className="flex-1 flex items-center justify-end">
            {/* Desktop Right Nav & CTA */}
            <div className="hidden md:flex items-center space-x-3 lg:space-x-5">
              <a
                href="#contact"
                className="text-sm lg:text-base font-bold tracking-wider text-[#242B17] dark:text-[#FFE88B] hover:text-[#CBA338] dark:hover:text-white transition-colors whitespace-nowrap"
              >
                Contact & Accès
              </a>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Basculer vers le mode clair' : 'Basculer vers le mode sombre'}
                title={theme === 'dark' ? 'Basculer vers le mode clair' : 'Basculer vers le mode sombre'}
                className="p-2 rounded-full text-[#242B17] dark:text-[#FFE88B] hover:bg-[#EADFCB]/40 dark:hover:bg-[#2E361E] hover:text-[#CBA338] dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#CBA338]/50 dark:focus:ring-[#FFE88B]/50"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5 text-gold-400" />
                ) : (
                  <Moon className="w-5 h-5 text-[#242B17]" />
                )}
              </button>
              <Button
                asLink
                href={SALON_INFO.bookingUrl}
                target="_blank"
                variant="gold"
                size="md"
                className="shadow-sm hover:shadow-md px-4 lg:px-5 py-2.5 rounded-lg whitespace-nowrap"
              >
                <span className="text-xs lg:text-sm font-bold tracking-wider">PRENDRE RDV</span>
              </Button>
            </div>

            {/* Mobile Right: Hamburger Menu */}
            <div className="flex md:hidden items-center">
              <button
                onClick={toggleMenu}
                type="button"
                className="p-2 text-[#242B17] dark:text-[#FFE88B] hover:text-[#CBA338] dark:hover:text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-[#CBA338]/50 dark:focus:ring-[#FFE88B]/50"
                aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#FAF8F5]/98 dark:bg-[#242B17]/98 border-b border-[#EADFCB]/60 dark:border-gold-500/20 shadow-xl"
          >
            <div className="px-5 pt-3 pb-6 space-y-4">
              <nav className="flex flex-col space-y-2 pt-2">
                <a
                  href="#presentation"
                  onClick={closeMenu}
                  className="px-3 py-2.5 rounded-md text-base font-bold text-[#242B17] dark:text-[#FFE88B] hover:bg-[#EADFCB]/40 dark:hover:bg-[#2E361E] hover:text-[#CBA338] dark:hover:text-white transition-colors tracking-wide"
                >
                  Présentation
                </a>
                <a
                  href="#prestations"
                  onClick={closeMenu}
                  className="px-3 py-2.5 rounded-md text-base font-bold text-[#242B17] dark:text-[#FFE88B] hover:bg-[#EADFCB]/40 dark:hover:bg-[#2E361E] hover:text-[#CBA338] dark:hover:text-white transition-colors tracking-wide"
                >
                  Prestations
                </a>
                <a
                  href="#equipe"
                  onClick={closeMenu}
                  className="px-3 py-2.5 rounded-md text-base font-bold text-[#242B17] dark:text-[#FFE88B] hover:bg-[#EADFCB]/40 dark:hover:bg-[#2E361E] hover:text-[#CBA338] dark:hover:text-white transition-colors tracking-wide"
                >
                  L'équipe
                </a>
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="px-3 py-2.5 rounded-md text-base font-bold text-[#242B17] dark:text-[#FFE88B] hover:bg-[#EADFCB]/40 dark:hover:bg-[#2E361E] hover:text-[#CBA338] dark:hover:text-white transition-colors tracking-wide"
                >
                  Contact & Accès
                </a>
              </nav>

              <div className="pt-2 border-t border-[#EADFCB] dark:border-[#FFE88B]/20 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={theme === 'dark' ? 'Basculer vers le mode clair' : 'Basculer vers le mode sombre'}
                  data-testid="mobile-theme-toggle"
                  className="flex items-center justify-between w-full px-3 py-2.5 rounded-md text-base font-bold text-[#242B17] dark:text-[#FFE88B] hover:bg-[#EADFCB]/40 dark:hover:bg-[#2E361E] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    {theme === 'dark' ? (
                      <Sun className="w-5 h-5 text-gold-400" />
                    ) : (
                      <Moon className="w-5 h-5 text-[#242B17]" />
                    )}
                    <span>{theme === 'dark' ? 'Mode clair' : 'Mode sombre'}</span>
                  </span>
                  <span className="text-xs uppercase px-2 py-0.5 rounded bg-[#EADFCB]/50 dark:bg-black/30 font-semibold text-[#242B17] dark:text-[#FFE88B]">
                    {theme === 'dark' ? 'Nuit' : 'Jour'}
                  </span>
                </button>

                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-base font-bold rounded-lg border border-[#CBA338]/40 dark:border-[#FFE88B]/50 text-[#242B17] dark:text-[#FFE88B] hover:bg-[#EADFCB]/30 dark:hover:bg-[#FFE88B]/10 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>06 59 26 65 33</span>
                </a>
                <Button
                  asLink
                  href={SALON_INFO.bookingUrl}
                  target="_blank"
                  variant="gold"
                  size="md"
                  className="w-full flex items-center justify-center gap-2 py-3 shadow-md rounded-lg"
                >
                  <Calendar className="w-4 h-4" />
                  <span className="text-base font-bold tracking-wider">PRENDRE RDV</span>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
