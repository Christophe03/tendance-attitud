/// <reference types="@testing-library/jest-dom/vitest" />
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ServicesGrid from '@/components/home/ServicesGrid';

describe('ServicesGrid Component', () => {
  it('renders all 8 specialties', () => {
    render(<ServicesGrid />);
    expect(screen.getByText(/Coiffure Événementiel/i)).toBeInTheDocument();
    expect(screen.getByText(/Coupe\s*[\/\-]?\s*Soin cheveux bouclés/i)).toBeInTheDocument();
    expect(screen.getByText(/Tresses/i)).toBeInTheDocument();
    expect(screen.getByText(/Allongement & Volume/i)).toBeInTheDocument();
    expect(screen.getByText(/Soin Profond/i)).toBeInTheDocument();
    expect(screen.getByText(/Balayage/i)).toBeInTheDocument();
    expect(screen.getByText(/Hommes/i)).toBeInTheDocument();
    expect(screen.getByText(/Colorations/i)).toBeInTheDocument();
  });

  it('renders diagnostic advice text', () => {
    render(<ServicesGrid />);
    expect(
      screen.getByText(
        /N'hésitez pas à faire un diagnostic personnalisé auprès de votre coiffeur pour un résultat adapté à votre style\./i
      )
    ).toBeInTheDocument();
  });

  it('renders links to #prestations for all 8 specialty cards', () => {
    render(<ServicesGrid />);
    const links = screen.getAllByRole('link');
    expect(links.length).toBe(8);
    links.forEach((link) => {
      expect(link).toHaveAttribute('href', '#prestations');
    });
  });

  it('renders responsive images with appropriate alt text', () => {
    render(<ServicesGrid />);
    const images = screen.getAllByRole('img');
    expect(images.length).toBe(8);
    expect(screen.getByAltText(/Coiffure Événementiel/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Coupe.*Soin cheveux bouclés/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Tresses/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Allongement & Volume/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Soin Profond/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Balayage/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Hommes/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Colorations/i)).toBeInTheDocument();
  });
});
