'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Calendar, Sparkles, ExternalLink } from 'lucide-react';
import { SALON_INFO, isSalonOpenNow, getParisScheduleIndex } from '../../data/salonInfo';
import Button from '../ui/Button';
import LetterReveal from '../ui/LetterReveal';

function FacebookIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-6 h-6' }: { className?: string }) {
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

function TikTokIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export default function ContactMapSection() {
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());

  // 60-second client-side interval to refresh status if the tab stays open
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const status = useMemo(() => isSalonOpenNow(SALON_INFO.openingHours, currentDate), [currentDate]);

  // Determine current day of week in Europe/Paris (0 = Lundi, ..., 6 = Dimanche)
  const todayScheduleIndex = useMemo(() => {
    return getParisScheduleIndex(currentDate);
  }, [currentDate]);

  const googleMapsUrl = `https://maps.google.com/?q=${encodeURIComponent(SALON_INFO.address.full)}`;

  return (
    <section
      id="contact"
      aria-label="Informations, horaires et accès au salon"
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Salon info, Live status, Opening hours, Booking CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col justify-between space-y-8"
        >
          <div>
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-[#1E2513] border border-[#EADFCB] dark:border-[#FFE88B]/30 text-[#8B6E1C] dark:text-gold-300 text-xs font-semibold tracking-wider uppercase mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#CBA338] dark:text-gold-400" />
              <span>Rendez-nous visite</span>
            </div>

            {/* Main Editorial Heading */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#242B17] dark:text-gold-400 font-bold leading-tight tracking-tight mb-4">
              <LetterReveal text="Salon Tendance Attitud'" stagger={0.04} />
            </h2>

            <p className="text-sm sm:text-base text-[#5A6547] dark:text-[#F7F5EE]/80 leading-relaxed font-light mb-6">
              {SALON_INFO.tagline}. Nous vous accueillons au cœur d'Allauch pour sublimer vos
              cheveux dans une ambiance chaleureuse et raffinée.
            </p>

            {/* Live Status Badge */}
            <div className="mb-6 inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white dark:bg-[#1E2513] border border-[#EADFCB] dark:border-[#FFE88B]/20 text-[#242B17] dark:text-[#F7F5EE] shadow-sm">
              <span className="relative flex h-3 w-3">
                {status.isOpen ? (
                  <>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                  </>
                ) : (
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
                )}
              </span>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider block text-[#242B17] dark:text-[#F7F5EE]">
                  {status.isOpen ? 'Actuellement ouvert' : 'Actuellement fermé'}
                </span>
                <span className="text-[11px] text-[#5A6547] dark:text-[#F7F5EE]/60 block">{status.nextStatus}</span>
              </div>
            </div>

            {/* Contact details: Address & Phone */}
            <div className="space-y-3 mb-8">
              {/* Address Link */}
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 p-3 rounded-2xl bg-white dark:bg-[#1E2513] border border-[#EADFCB] dark:border-[#23301F] hover:border-[#CBA338]/40 dark:hover:border-[#FFE88B]/40 shadow-sm transition-colors text-[#242B17] dark:text-[#F7F5EE]"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EADFCB]/30 dark:bg-gold-400/10 border border-[#CBA338]/30 dark:border-[#FFE88B]/30 flex items-center justify-center flex-shrink-0 text-[#8B6E1C] dark:text-gold-400 group-hover:bg-[#CBA338] dark:group-hover:bg-gold-400 group-hover:text-white dark:group-hover:text-black transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-[#5A6547] dark:text-[#F7F5EE]/60 uppercase tracking-wider font-semibold block">
                    Adresse
                  </span>
                  <span className="text-sm text-[#242B17] dark:text-white group-hover:text-[#8B6E1C] dark:group-hover:text-[#FFE88B] transition-colors font-medium">
                    {SALON_INFO.address.full}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-[#5A6547]/60 dark:text-[#F7F5EE]/40 group-hover:text-[#8B6E1C] dark:group-hover:text-gold-400 transition-colors flex-shrink-0 self-center" />
              </a>

              {/* Phone Click-to-call Link */}
              <a
                href={`tel:${SALON_INFO.phoneRaw}`}
                className="group flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-[#1E2513] border border-[#EADFCB] dark:border-[#23301F] hover:border-[#CBA338]/40 dark:hover:border-[#FFE88B]/40 shadow-sm transition-colors text-[#242B17] dark:text-[#F7F5EE]"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EADFCB]/30 dark:bg-gold-400/10 border border-[#CBA338]/30 dark:border-[#FFE88B]/30 flex items-center justify-center flex-shrink-0 text-[#8B6E1C] dark:text-gold-400 group-hover:bg-[#CBA338] dark:group-hover:bg-gold-400 group-hover:text-white dark:group-hover:text-black transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-[#5A6547] dark:text-[#F7F5EE]/60 uppercase tracking-wider font-semibold block">
                    Téléphone
                  </span>
                  <span className="text-sm text-[#242B17] dark:text-white group-hover:text-[#8B6E1C] dark:group-hover:text-[#FFE88B] transition-colors font-semibold tracking-wide">
                    {SALON_INFO.phone}
                  </span>
                </div>
                <span className="text-xs text-[#8B6E1C] dark:text-[#FFE88B] underline decoration-[#8B6E1C]/40 dark:decoration-[#FFE88B]/40 group-hover:decoration-[#8B6E1C] dark:group-hover:decoration-[#FFE88B] transition-colors">
                  Appeler
                </span>
              </a>
            </div>

            {/* Opening Hours Table */}
            <div className="rounded-3xl bg-white dark:bg-[#1E2513] border border-[#EADFCB] dark:border-[#FFE88B]/20 p-5 sm:p-6 shadow-sm dark:shadow-xl text-[#242B17] dark:text-[#F7F5EE]">
              <div className="flex items-center gap-2 text-[#8B6E1C] dark:text-gold-400 mb-4 pb-3 border-b border-[#EADFCB] dark:border-[#23301F]">
                <Clock className="w-4 h-4" />
                <h3 className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-[#242B17] dark:text-[#F7F5EE]">
                  Horaires d'ouverture
                </h3>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm font-medium tracking-wide">
                {SALON_INFO.openingHours.map((schedule, idx) => {
                  const isToday = idx === todayScheduleIndex;
                  // In Canva: Mercredi, Jeudi, Vendredi, Samedi are highlighted gold (#FFE88B), Lundi/Mardi/Dimanche are neutral
                  const isCanvaGold = ['MERCREDI', 'JEUDI', 'VENDREDI', 'SAMEDI'].includes(schedule.day.toUpperCase());
                  const textColor = isCanvaGold ? 'text-[#8B6E1C] dark:text-[#FFE88B]' : 'text-[#242B17] dark:text-white';

                  return (
                    <li
                      key={schedule.day}
                      className={`flex items-center justify-between px-3.5 py-2 rounded-xl transition-colors ${
                        isToday
                          ? 'bg-[#FFE88B]/30 dark:bg-[#FFE88B]/15 border border-[#CBA338]/50 dark:border-[#FFE88B]/50 font-bold shadow-sm'
                          : 'hover:bg-[#EADFCB]/30 dark:hover:bg-[#2E361E]/50'
                      } ${textColor}`}
                    >
                      <span className="tracking-wider">
                        {schedule.day}: {schedule.hours}
                      </span>
                      {isToday && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#FFE88B]/40 dark:bg-[#FFE88B]/20 text-[#6B5515] dark:text-[#FFE88B] border border-[#CBA338]/40 dark:border-[#FFE88B]/40">
                          Aujourd'hui
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Booking CTA */}
          <div className="pt-2">
            <Button
              asLink
              href={SALON_INFO.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="gold"
              size="lg"
              className="w-full sm:w-auto shadow-xl hover:shadow-gold-400/20"
            >
              <Calendar className="w-4 h-4 mr-2" />
              <span>Prendre rendez-vous</span>
            </Button>
          </div>
        </motion.div>

        {/* Right Column: Interactive Map Card & GPS Itinerary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-6 flex flex-col justify-center"
        >
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[520px] rounded-3xl overflow-hidden border border-[#EADFCB] dark:border-[#FFE88B]/30 shadow-xl dark:shadow-2xl bg-white dark:bg-[#1E2513] group">
            {/* Interactive Google Map embed with Allauch Village Tendance Attitud' */}
            <iframe
              title="Carte de localisation - Allauch Village Tendance Attitud', 44 avenue Salvador Allende"
              src="https://maps.google.com/maps?q=Tendance+Attitud%2C+44+Avenue+Salvador+Allende%2C+13190+Allauch&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[340px] sm:min-h-[420px] lg:min-h-[520px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Top Inset Badge: Location pin */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-[#11180E]/95 border border-[#EADFCB] dark:border-gold-400/50 text-[#242B17] dark:text-gold-300 text-xs font-semibold shadow-lg backdrop-blur-md pointer-events-auto">
              <MapPin className="w-3.5 h-3.5 text-[#CBA338] dark:text-gold-400" />
              <span>Allauch Village — Tendance Attitud'</span>
            </div>

            {/* Bottom Inset Overlay Card with GPS Button */}
            <div className="absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-6 z-10 p-4 sm:p-5 rounded-2xl bg-white/95 dark:bg-[#11180E]/95 border border-[#EADFCB] dark:border-[#FFE88B]/40 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 pointer-events-auto">
              <div className="min-w-0">
                <span className="font-serif font-bold text-sm sm:text-base text-[#242B17] dark:text-gold-300 block truncate">
                  Tendance Attitud'
                </span>
                <span className="text-xs text-[#5A6547] dark:text-[#F7F5EE]/80 block truncate">
                  44 avenue Salvador Allende, 13190 Allauch
                </span>
              </div>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Tendance+Attitud,+44+Avenue+Salvador+Allende,+13190+Allauch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lancer l'itinéraire GPS vers Tendance Attitud' Allauch"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gold-400 hover:bg-gold-300 text-black font-semibold text-xs tracking-wider uppercase shadow-md transition-all active:scale-95 flex-shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Itinéraire GPS</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Social Media Links Row */}
      <div className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
        {SALON_INFO.facebook && (
          <a
            href={SALON_INFO.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rejoindre Tendance Attitud' sur Facebook"
            className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#242B17] dark:text-[#F7F5EE] hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors whitespace-nowrap"
          >
            <FacebookIcon className="w-6 h-6 text-[#1877F2] transition-transform duration-300 group-hover:scale-110" />
            <span>tendanceattitud</span>
          </a>
        )}

        <a
          href={SALON_INFO.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Rejoindre Tendance Attitud' sur Instagram"
          className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#242B17] dark:text-[#F7F5EE] hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors whitespace-nowrap"
        >
          <InstagramIcon className="w-6 h-6 text-[#E4405F] transition-transform duration-300 group-hover:scale-110" />
          <span>tendanceattitud</span>
        </a>

        {SALON_INFO.tiktok && (
          <a
            href={SALON_INFO.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rejoindre Tendance Attitud' sur TikTok"
            className="group inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#242B17] dark:text-[#F7F5EE] hover:text-[#CBA338] dark:hover:text-[#FFE88B] transition-colors whitespace-nowrap"
          >
            <TikTokIcon className="w-6 h-6 text-[#242B17] dark:text-white transition-transform duration-300 group-hover:scale-110" />
            <span>tendanceattitud</span>
          </a>
        )}
      </div>
    </section>
  );
}
