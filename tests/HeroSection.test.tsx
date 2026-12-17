/// <reference types="@testing-library/jest-dom/vitest" />
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HeroSection from '../src/components/home/HeroSection';

describe('HeroSection Component', () => {
  it('renders script title, subtitles, and salon badge', () => {
    render(<HeroSection />);
    expect(screen.getAllByText(/Tous les types de cheveux/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Depuis plus de 20 ans/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Notre expertise au service de vos cheveux lisses, bouclés et crépus/i)
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Salon de coiffure à Allauch/i).length).toBeGreaterThanOrEqual(1);
  });

  it('renders the 3 arched hero triptych images with proper attributes', () => {
    render(<HeroSection />);
    const images = screen.getAllByRole('img');
    expect(images.length).toBeGreaterThanOrEqual(3);
    const srcs = images.map((img) => img.getAttribute('src'));
    expect(srcs.some((s) => s?.includes('acceuil 1') || s?.includes('acceuil%201') || s?.includes('nos blonds'))).toBe(true);
    expect(srcs.some((s) => s?.includes('TA002') || s?.includes('coupe texturisante') || s?.includes('coupe%20texturisante') || s?.includes('stephanie') || s?.includes('acceuil2') || s?.includes('hero-center'))).toBe(true);
    expect(srcs.some((s) => s?.includes('acceuil boucle 2') || s?.includes('acceuil%20boucle%202') || s?.includes('coupe texturisante'))).toBe(true);
  });

  it('renders all reassurance bar items in automatic ticker tracks', () => {
    render(<HeroSection />);
    expect(screen.getAllByText('Boucles').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Lisses').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Ondulés').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Crépus').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Frisés').length).toBeGreaterThanOrEqual(1);
  });
});
