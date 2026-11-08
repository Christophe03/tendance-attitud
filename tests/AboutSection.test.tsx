/// <reference types="@testing-library/jest-dom/vitest" />
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AboutSection from '../src/components/home/AboutSection';

describe('AboutSection Component', () => {
  it('renders section title and team description', () => {
    render(<AboutSection />);
    expect(screen.getByText(/Le salon, notre équipe/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Nathalie/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Aurélie/i).length).toBeGreaterThan(0);
  });

  it('has section id "equipe" for anchor navigation', () => {
    const { container } = render(<AboutSection />);
    const section = container.querySelector('#equipe');
    expect(section).toBeInTheDocument();
  });

  it('renders team and interior images with valid alt text', () => {
    render(<AboutSection />);
    const nathalieImg = screen.getByAltText(/Nathalie.*équipe.*tendance attitud/i);
    const aurelieImg = screen.getByAltText(/Aurélie.*équipe.*tendance attitud/i);
    const interiorImgs = screen.getAllByAltText(/intérieur.*salon.*allauch/i);

    expect(nathalieImg).toBeInTheDocument();
    expect(aurelieImg).toBeInTheDocument();
    expect(interiorImgs.length).toBeGreaterThan(0);

    expect(nathalieImg.getAttribute('src')).toMatch(/stephanie|team/);
    expect(aurelieImg.getAttribute('src')).toMatch(/team|IMG_2863/);
    expect(interiorImgs[0].getAttribute('src')).toMatch(/interior(-v2)?\.webp/);
  });

  it('highlights salon expertise and values', () => {
    render(<AboutSection />);
    expect(screen.getAllByText(/Allauch/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Tokio Inkarami/i).length).toBeGreaterThan(0);
  });
});
