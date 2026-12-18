import React from 'react';
import { ServiceItem as ServiceItemType } from '../../types/salon';

interface ServiceItemProps {
  service: ServiceItemType;
}

export default function ServiceItem({ service }: ServiceItemProps) {
  return (
    <div className="px-5 sm:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 hover:bg-[#FAF8F5]/60 dark:hover:bg-white/[0.02] transition-colors">
      {/* Service Name */}
      <div className="flex-1 min-w-0 pr-0 sm:pr-4">
        <h4 className="text-xs sm:text-sm font-normal text-gray-800 dark:text-[#FDFBF7] leading-snug">
          {service.name}
        </h4>
      </div>

      {/* Inline Duration, Price & Action */}
      <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-5 shrink-0">
        <div className="flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap">
          <span className="text-gray-500 dark:text-gray-400 font-normal">
            {service.duration}
          </span>
          <span className="text-gray-300 dark:text-gray-600" aria-hidden="true">
            •
          </span>
          <span className="text-gray-900 dark:text-[#FFE88B] font-semibold tracking-tight">
            {service.price}
          </span>
        </div>

        <a
          href={service.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center bg-[#222222] hover:bg-[#383838] text-white dark:bg-[#FFE88B] dark:hover:bg-[#f6de76] dark:text-[#242B17] rounded-lg px-4 py-1.5 text-xs font-medium tracking-wide transition-colors active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#242B17]/50 dark:focus:ring-gold-400/50 cursor-pointer whitespace-nowrap"
        >
          Choisir
        </a>
      </div>
    </div>
  );
}
