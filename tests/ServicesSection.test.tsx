/// <reference types="@testing-library/jest-dom/vitest" />
import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ServicesSection from '../src/components/home/ServicesSection';

describe('ServicesSection Component', () => {
  it('renders intro banner with title, explanatory copy and diagnostic CTA', () => {
    render(<ServicesSection />);
    expect(screen.getByText('Nos prestations')).toBeInTheDocument();
    expect(screen.getByText(/Informations pratiques :/i)).toBeInTheDocument();
    expect(screen.getByText(/diagnostic capillaire gratuit/i)).toBeInTheDocument();

    const diagnosticCta = screen.getByText('Un diagnostic personnalisé offert');
    expect(diagnosticCta).toBeInTheDocument();
    expect(diagnosticCta.closest('a')).toHaveAttribute(
      'href',
      'https://www.planity.com/tendance-attitud-13190-allauch'
    );
  });

  /* Boutons circulaires temporairement commentés dans ServicesSection.tsx
  it('renders all 4 category circular buttons', () => {
    render(<ServicesSection />);
    expect(screen.getByText('BOUCLES')).toBeInTheDocument();
    expect(screen.getByText('LISSAGE')).toBeInTheDocument();
    expect(screen.getByText('CRÉPUS')).toBeInTheDocument();
    expect(screen.getByText('ONDULATIONS')).toBeInTheDocument();
  });
  */

  it('displays category title and subtitle above pricing list', () => {
    render(<ServicesSection />);
    expect(screen.getByText(/FEMMES BOUCLÉS \/ ONDULÉS \/ BOUCLÉS/i)).toBeInTheDocument();
    expect(
      screen.getByText('Le tarif de chaque prestation sera fixé seulement après diagnostic personnalisé.')
    ).toBeInTheDocument();
  });

  /* Boutons circulaires temporairement commentés dans ServicesSection.tsx
  it('switches category services when clicking LISSAGE tab', async () => {
    render(<ServicesSection />);
    const lissageBtn = screen.getByText('LISSAGE').closest('button')!;
    await act(async () => {
      fireEvent.click(lissageBtn);
    });
    expect(screen.getByText(/LISSAGE BRÉSILIEN & AU TANIN/i)).toBeInTheDocument();
    expect(screen.getByText(/Lissage Français \/ Tanin Cheveux Courts/i)).toBeInTheDocument();
  });
  */

  it('displays Choisir buttons linking to Planity', () => {
    render(<ServicesSection />);
    const chooseButtons = screen.getAllByText('Choisir');
    expect(chooseButtons.length).toBeGreaterThan(0);
    expect(chooseButtons[0].closest('a')).toHaveAttribute(
      'href',
      'https://www.planity.com/tendance-attitud-13190-allauch'
    );
  });
});
