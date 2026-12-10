'use client';

import React, { useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  title: string;
  subtitle: string;
  initialPosition?: number;
}

/**
 * Interactive Before/After comparison slider supporting pointer drag,
 * click-to-seek, double-click reset to 50%, and keyboard navigation.
 */
export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  title,
  subtitle,
  initialPosition = 50,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, next)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setPosition(50);
    }
  };

  return (
    <div className="w-full max-w-[300px] sm:max-w-[320px] mx-auto group">
      <span className="sr-only">{title}</span>
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => setPosition(50)}
        className="relative aspect-square w-full overflow-hidden select-none touch-none cursor-ew-resize shadow-xl"
      >
        {/* After image (full base layer) */}
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes="(max-width: 768px) 80vw, 320px"
          className="object-cover object-center pointer-events-none"
          draggable={false}
        />

        {/* Before image (clipped on the right according to slider position) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            sizes="(max-width: 768px) 80vw, 320px"
            className="object-cover object-center pointer-events-none"
            draggable={false}
          />
        </div>

        {/* Minimalist Avant / Après labels matching mockup */}
        <span className="absolute top-3 left-4 z-10 text-white text-sm sm:text-base font-medium tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] pointer-events-none">
          avant
        </span>
        <span className="absolute top-3 right-4 z-10 text-white text-sm sm:text-base font-medium tracking-wide drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] pointer-events-none">
          après
        </span>

        {/* Draggable vertical divider line & subtle handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Comparateur avant/après : ${title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          onKeyDown={handleKeyDown}
          style={{ left: `${position}%` }}
          className="absolute inset-y-0 -translate-x-1/2 z-20 flex items-center justify-center focus:outline-none"
        >
          <div className="w-[2px] h-full bg-white shadow-[0_0_6px_rgba(0,0,0,0.5)]" />
          <div
            className={`absolute w-7 h-7 rounded-full bg-white/90 text-[#242B17] shadow-md flex items-center justify-center transition-all duration-150 ${
              isDragging
                ? 'opacity-100 scale-110'
                : 'opacity-0 group-hover:opacity-95 focus-visible:opacity-100'
            }`}
          >
            <ChevronLeft className="w-3.5 h-3.5 -mr-1" />
            <ChevronRight className="w-3.5 h-3.5 -ml-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
