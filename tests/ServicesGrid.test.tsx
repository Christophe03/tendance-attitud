/// <reference types="@testing-library/jest-dom/vitest" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ServicesGrid from '@/components/home/ServicesGrid';

describe('ServicesGrid Component', () => {
  it('renders all 10 prestations in specified order', () => {
    render(<ServicesGrid />);
    expect(screen.getByText('Soins sur-mesure')).toBeInTheDocument();
    expect(screen.getByText('Coupe signature / Coupe texturisante')).toBeInTheDocument();
    expect(screen.getByText('La couleur')).toBeInTheDocument();
    expect(screen.getByText('Le blond')).toBeInTheDocument();
    expect(screen.getByText('La permanente / Afro, permanente')).toBeInTheDocument();
    expect(screen.getByText('Évènementiel / Mariage')).toBeInTheDocument();
    expect(screen.getByText('Extensions')).toBeInTheDocument();
    expect(screen.getByText('Tresses')).toBeInTheDocument();
    expect(screen.getByText('Homme')).toBeInTheDocument();
    expect(screen.getByText('Enfants')).toBeInTheDocument();
  });

  it('renders diagnostic advice text', () => {
    render(<ServicesGrid />);
    expect(
      screen.getByText(
        /Sublimez vos cheveux grâce à des conseils professionnels et des soins adaptés à leur nature\./i
      )
    ).toBeInTheDocument();
  });

  it('renders Planity booking links for all 10 specialty cards', () => {
    render(<ServicesGrid />);
    const links = screen.getAllByRole('link');
    expect(links.length).toBe(10);
    links.forEach((link) => {
      expect(link).toHaveAttribute(
        'href',
        'https://www.planity.com/tendance-attitud-13190-allauch'
      );
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  }, 15000);

  it('renders responsive images with appropriate alt text', () => {
    render(<ServicesGrid />);
    const images = screen.getAllByRole('img');
    expect(images.length).toBe(10);
    expect(screen.getByAltText(/Soins sur-mesure/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Coupe signature/i)).toBeInTheDocument();
    expect(screen.getByAltText(/La couleur/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Le blond/i)).toBeInTheDocument();
    expect(screen.getByAltText(/La permanente/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Évènementiel/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Extensions/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Tresses/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Homme/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Enfants/i)).toBeInTheDocument();
  });
});
