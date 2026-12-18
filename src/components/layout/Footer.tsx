'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUp, MapPin, Phone } from 'lucide-react';
import { PARTNERS } from '../../data/partners';
import { SALON_INFO } from '../../data/salonInfo';
import LetterReveal from '../ui/LetterReveal';

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TikTokIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF8F5] dark:bg-[#1A2010] text-[#242B17] dark:text-[#F7F5EE] border-t border-[#EADFCB] dark:border-[#FFE88B]/20 relative transition-colors duration-300">
      {/* Partners Section */}
      <div className="border-b border-[#EADFCB] dark:border-[#23301F] py-12 sm:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8 sm:mb-10">
          <h2 className="font-luxurious text-5xl sm:text-6xl md:text-7xl text-[#8B6E1C] dark:text-[#FFE88B] font-normal tracking-wide leading-tight sm:leading-snug py-1">
            <LetterReveal text="Nos partenaires" stagger={0.045} />
          </h2>
        </div>

        {/* Continuous Horizontal Logo Marquee */}
        <div className="relative w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#FAF8F5] dark:from-[#1A2010] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#FAF8F5] dark:from-[#1A2010] to-transparent" />

          <div className="animate-ticker items-center">
            {[0, 1].map((trackIndex) => (
              <div
                key={trackIndex}
                aria-hidden={trackIndex === 1}
                className="flex items-center shrink-0 gap-14 sm:gap-20 md:gap-28 pr-14 sm:pr-20 md:pr-28"
              >
                {PARTNERS.map((partner) => {
                  const lightSrc = partner.logoLight ?? partner.logo;
                  const darkSrc = partner.logoDark ?? partner.logo;
                  const altText = trackIndex === 0 ? partner.name : '';

                  return (
                    <div
                      key={`${trackIndex}-${partner.id}`}
                      className="flex items-center justify-center shrink-0 h-14 sm:h-16 md:h-20 px-2 opacity-90 hover:opacity-100 transition-opacity duration-300"
                    >
                      {lightSrc && darkSrc ? (
                        <>
                          <Image
                            src={lightSrc}
                            alt={altText}
                            width={180}
                            height={72}
                            className="h-9 sm:h-11 md:h-12 w-auto max-w-[160px] sm:max-w-[190px] object-contain dark:hidden"
                          />
                          <Image
                            src={darkSrc}
                            alt={altText}
                            width={180}
                            height={72}
                            className="h-9 sm:h-11 md:h-12 w-auto max-w-[160px] sm:max-w-[190px] object-contain hidden dark:block"
                          />
                        </>
                      ) : (
                        <span className="font-serif font-semibold text-lg text-[#242B17] dark:text-[#F7F5EE]">
                          {partner.name}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Col 1: Salon Identity */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Logo Salon Tendance Attitud'"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full border border-[#CBA338]/60 dark:border-[#FFE88B]/60 object-cover"
              />
              <div>
                <span className="font-serif font-bold text-lg text-[#242B17] dark:text-[#FFE88B] block">
                  Tendance Attitud'
                </span>
                <span className="text-xs text-[#5A6547] dark:text-[#F7F5EE]/70 tracking-widest uppercase">
                  Coiffure mixte &amp; Barbier
                </span>
              </div>
            </div>
            <p className="text-xs text-[#5A6547] dark:text-[#F7F5EE]/70 leading-relaxed">
              {SALON_INFO.tagline}. Situé au cœur d'Allauch, notre équipe vous accueille pour une expérience personnalisée et bienveillante.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase text-[#CBA338] dark:text-[#FFE88B] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#presentation" className="text-[#5A6547] dark:text-[#F7F5EE]/80 hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors">
                  Présentation
                </a>
              </li>
              <li>
                <a href="#prestations" className="text-[#5A6547] dark:text-[#F7F5EE]/80 hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors">
                  Nos prestations
                </a>
              </li>
              <li>
                <a href="#equipe" className="text-[#5A6547] dark:text-[#F7F5EE]/80 hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors">
                  L'équipe &amp; Le salon
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#5A6547] dark:text-[#F7F5EE]/80 hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors">
                  Horaires &amp; Accès
                </a>
              </li>
              <li>
                <a
                  href={SALON_INFO.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors font-medium text-[#8B6E1C] dark:text-[#FFE88B]"
                >
                  Prendre rendez-vous (Planity)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Coordonnées */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase text-[#CBA338] dark:text-[#FFE88B] mb-4">
              Contact &amp; Salon
            </h4>
            <div className="space-y-3 text-xs text-[#5A6547] dark:text-[#F7F5EE]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#CBA338] dark:text-[#FFE88B] flex-shrink-0 mt-0.5" />
                <span>{SALON_INFO.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#CBA338] dark:text-[#FFE88B] flex-shrink-0" />
                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors"
                >
                  {SALON_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <InstagramIcon className="w-4 h-4 text-[#CBA338] dark:text-[#FFE88B] flex-shrink-0" />
                <a
                  href={SALON_INFO.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors"
                >
                  {SALON_INFO.instagram.handle}
                </a>
              </div>
              {SALON_INFO.facebook && (
                <div className="flex items-center gap-2.5">
                  <FacebookIcon className="w-4 h-4 text-[#CBA338] dark:text-[#FFE88B] flex-shrink-0" />
                  <a
                    href={SALON_INFO.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors"
                  >
                    Facebook ({SALON_INFO.facebook.handle})
                  </a>
                </div>
              )}
              {SALON_INFO.tiktok && (
                <div className="flex items-center gap-2.5">
                  <TikTokIcon className="w-4 h-4 text-[#CBA338] dark:text-[#FFE88B] flex-shrink-0" />
                  <a
                    href={SALON_INFO.tiktok.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors"
                  >
                    TikTok ({SALON_INFO.tiktok.handle})
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Col 4: Horaires succincts & Back to Top */}
          <div className="flex flex-col justify-between">
            <div>
              <h4 className="font-semibold text-sm tracking-wider uppercase text-[#CBA338] dark:text-[#FFE88B] mb-4">
                Horaires d'ouverture
              </h4>
              <p className="text-xs text-[#5A6547] dark:text-[#F7F5EE]/70 leading-relaxed mb-3">
                Lundi &amp; Mardi : 9h - 18h<br />
                Jeudi : 9h - 20h30 (Nocturne)<br />
                Vendredi : 9h - 19h<br />
                Samedi : 8h30 - 19h<br />
                Mercredi &amp; Dimanche : Fermé
              </p>
            </div>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-[#CBA338]/40 dark:border-[#FFE88B]/40 text-[#8B6E1C] dark:text-[#FFE88B] text-xs font-semibold hover:bg-[#CBA338]/10 dark:hover:bg-[#E5C368]/10 transition-colors w-fit mt-2"
              aria-label="Retour en haut de page"
            >
              <span>Haut de page</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 border-t border-[#EADFCB] dark:border-[#23301F] flex flex-col sm:flex-row items-center justify-between text-xs text-[#5A6547] dark:text-[#F7F5EE]/60 gap-4">
          <p>© {currentYear} Salon Tendance Attitud' — Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/mentions-legales"
              className="font-bold tracking-wider text-[#8B6E1C] dark:text-[#FFE88B] hover:text-[#242B17] dark:hover:text-white transition-colors underline-offset-4 hover:underline"
            >
              MENTIONS LÉGALES
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
