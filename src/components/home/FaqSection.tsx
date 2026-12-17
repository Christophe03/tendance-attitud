'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Phone, Calendar } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/faq';
import { SALON_INFO } from '@/data/salonInfo';

export default function FaqSection() {
  // By default, open all items so all answers are readily visible as shown in the document,
  // while allowing the user to toggle them on/off if desired.
  const [openItems, setOpenItems] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    FAQ_ITEMS.forEach((item) => {
      initial[item.id] = true;
    });
    return initial;
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAll = () => {
    const allOpen = Object.values(openItems).every(Boolean);
    const updated: Record<string, boolean> = {};
    FAQ_ITEMS.forEach((item) => {
      updated[item.id] = !allOpen;
    });
    setOpenItems(updated);
  };

  const areAllOpen = Object.values(openItems).every(Boolean);

  return (
    <section
      id="faq"
      aria-label="Foire aux questions - Tendance Attitud' Allauch"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] dark:bg-[#242B17] transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto">
        {/* Document Sheet Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-white dark:bg-[#1D2313] rounded-3xl p-6 sm:p-10 md:p-14 border border-[#EADFCB] dark:border-gold-500/25 shadow-xl shadow-black/5 dark:shadow-black/30"
        >
          {/* Header matching user sheet */}
          <div className="text-center pb-8 sm:pb-12 border-b border-[#EADFCB]/60 dark:border-gold-500/20">
            <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF9EA] dark:bg-[#2A3419] border border-[#EADFCB] dark:border-gold-500/30 text-xs font-semibold tracking-wider text-[#A24D4D] dark:text-[#FFE88B] mb-4">
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>FAQ • VOTRE SALON VOUS RÉPOND</span>
            </div>

            <h2 className="font-times-cond font-bold text-3xl sm:text-4xl md:text-5xl text-[#242B17] dark:text-[#FDFBF7] tracking-wider uppercase mb-2">
              Tendance Attitud&apos;
            </h2>

            <p className="font-luxurious text-2xl sm:text-3xl md:text-4xl text-[#CBA338] dark:text-[#FFE88B]">
              Les réponses à vos questions
            </p>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={toggleAll}
                className="text-xs sm:text-sm font-medium text-stone-500 dark:text-stone-400 hover:text-[#A24D4D] dark:hover:text-[#FFE88B] transition-colors underline underline-offset-4"
              >
                {areAllOpen ? 'Tout replier' : 'Tout déplier'}
              </button>
            </div>
          </div>

          {/* Questions & Answers List */}
          <div className="divide-y divide-[#EADFCB]/50 dark:divide-gold-500/15">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = !!openItems[item.id];
              return (
                <div key={item.id} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    className="w-full flex items-start justify-between text-left gap-4 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CBA338] rounded-lg p-1"
                  >
                    <span className="font-aileron font-bold text-base sm:text-lg md:text-xl text-[#A24D4D] dark:text-[#EFA68F] group-hover:text-[#883636] dark:group-hover:text-[#FFC1AF] transition-colors">
                      {item.question}
                    </span>
                    <span className="shrink-0 p-1 rounded-full bg-[#FFF9EA] dark:bg-[#2A3419] text-[#A24D4D] dark:text-[#FFE88B] border border-[#EADFCB] dark:border-gold-500/30 transition-transform duration-300">
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 sm:pt-4 text-sm sm:text-base text-stone-700 dark:text-stone-300 font-sans leading-relaxed space-y-3">
                          {Array.isArray(item.answer) ? (
                            item.answer.map((paragraph, pIdx) => (
                              <p key={pIdx}>{paragraph}</p>
                            ))
                          ) : (
                            <p>{item.answer}</p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Footer note matching the sheet */}
          <div className="mt-8 pt-8 border-t border-[#EADFCB]/60 dark:border-gold-500/20 text-center">
            <p className="text-xs sm:text-sm font-medium text-stone-500 dark:text-stone-400 tracking-wide mb-6">
              Tendance Attitud&apos; • Votre salon, vos questions
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a
                href={SALON_INFO.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#242B17] hover:bg-[#343D23] dark:bg-[#FFE88B] dark:hover:bg-white text-white dark:text-[#242B17] font-bold text-sm tracking-wider uppercase shadow-md transition-all duration-300"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Prendre rendez-vous</span>
              </a>

              <a
                href={`tel:${SALON_INFO.phoneRaw}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-[#242B17]/30 dark:border-[#FFE88B]/40 hover:border-[#242B17] dark:hover:border-[#FFE88B] text-[#242B17] dark:text-[#FFE88B] font-semibold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Une question ? {SALON_INFO.phone}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
