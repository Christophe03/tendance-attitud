import React from 'react';
import { ServiceItem as ServiceItemType } from '../../types/salon';

interface ServiceItemProps {
  service: ServiceItemType;
}

export default function ServiceItem({ service }: ServiceItemProps) {
  return (
    <div className="bg-white dark:bg-[#242B17] border border-gray-100 dark:border-gold-500/20 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {/* Service Info */}
      <div className="flex-1 pr-0 sm:pr-4">
        <h4 className="text-sm sm:text-base font-bold text-gray-900 dark:text-[#FDFBF7] uppercase tracking-tight leading-snug">
          {service.name}
        </h4>
        {service.description && (
          <p className="text-xs text-gray-500 dark:text-gray-300 mt-1 line-clamp-2 leading-relaxed">
            {service.description}
          </p>
        )}
      </div>

      {/* Duration, Price & Action */}
      <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
        <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:gap-0.5">
          <span className="inline-block text-xs text-gray-500 dark:text-gray-400 font-medium">
            {service.duration}
          </span>
          <span className="inline-block px-2.5 py-0.5 bg-[#FAF8F5] dark:bg-black/30 border border-gray-200 dark:border-gold-500/20 text-gray-900 dark:text-[#FFE88B] rounded-md text-xs sm:text-sm font-bold tracking-tight">
            {service.price}
          </span>
        </div>

        <a
          href={service.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center bg-[#242B17] hover:bg-[#394326] text-white dark:bg-[#FFE88B] dark:hover:bg-[#f6de76] dark:text-[#242B17] rounded-full px-5 py-2 text-xs font-bold tracking-wide shadow-sm hover:shadow transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#242B17]/50 dark:focus:ring-gold-400/50 cursor-pointer"
        >
          Choisir
        </a>
      </div>
    </div>
  );
}
