/// <reference types="@testing-library/jest-dom/vitest" />
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AboutSection from '../src/components/home/AboutSection';

describe('AboutSection Component', () => {
  it('renders section title and team description', () => {
    render(<AboutSection />);
    expect(screen.getByText(/Le salon, notre équipe/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Nathalie/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Stéphanie/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/45 ans d'expérience/i)).toBeInTheDocument();
  });

  it('has section id "equipe" for anchor navigation', () => {
    const { container } = render(<AboutSection />);
    const section = container.querySelector('#equipe');
    expect(section).toBeInTheDocument();
  });

  it('renders team and interior background images with valid alt text', () => {
    render(<AboutSection />);
    const nathalieImg = screen.getByAltText(/Nathalie.*équipe.*tendance attitud/i);
    const stephanieImg = screen.getByAltText(/Stéphanie.*équipe.*tendance attitud/i);
    const interiorImg = screen.getByAltText(/intérieur.*salon.*allauch/i);

    expect(nathalieImg).toBeInTheDocument();
    expect(stephanieImg).toBeInTheDocument();
    expect(interiorImg).toBeInTheDocument();

    expect(nathalieImg.getAttribute('src')).toMatch(/1\.png/);
    expect(stephanieImg.getAttribute('src')).toMatch(/2\.png/);
    expect(interiorImg.getAttribute('src')).toMatch(/fond\.jpeg/);
  });

  it('highlights salon expertise and values', () => {
    render(<AboutSection />);
    expect(screen.getByText(/coloriste experte certifiée/i)).toBeInTheDocument();
    expect(screen.getByText(/Spécialiste des balayages et des mèches/i)).toBeInTheDocument();
  });
});
