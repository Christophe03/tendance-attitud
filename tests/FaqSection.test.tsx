/// <reference types="@testing-library/jest-dom/vitest" />
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import FaqSection from '../src/components/home/FaqSection';
import { FAQ_ITEMS } from '../src/data/faq';

describe('FaqSection Component', () => {
  it('renders section heading, brand title and subtitle', () => {
    render(<FaqSection />);
    expect(screen.getByRole('region', { name: /Foire aux questions/i })).toBeInTheDocument();
    expect(screen.getByText('Tendance Attitude')).toBeInTheDocument();
    expect(screen.getByText('Les réponses à vos questions')).toBeInTheDocument();
    expect(screen.getByText(/Votre salon, vos questions/i)).toBeInTheDocument();
  });

  it('renders all 6 questions from the official document', () => {
    render(<FaqSection />);
    FAQ_ITEMS.forEach((item) => {
      expect(screen.getByText(item.question)).toBeInTheDocument();
    });
  });

  it('renders answers initially (expanded state) and supports toggling', async () => {
    render(<FaqSection />);
    expect(screen.getByText(/Deux lignes de bus desservent le salon : le 63 et le 142/i)).toBeInTheDocument();
    expect(screen.getByText(/Des parkings se trouvent à proximité du salon/i)).toBeInTheDocument();
    expect(screen.getByText(/test d'allergie au moins 48 heures/i)).toBeInTheDocument();
    expect(screen.getByText(/coupes à sec uniquement sur les cheveux de types 3 et 4/i)).toBeInTheDocument();

    // Toggle the first question
    const firstButton = screen.getByText('Comment venir à Tendance Attitude ?').closest('button');
    expect(firstButton).toBeInTheDocument();
    if (firstButton) {
      await act(async () => {
        fireEvent.click(firstButton);
      });
      expect(firstButton).toHaveAttribute('aria-expanded', 'false');
    }
  });

  it('supports toggle all button', async () => {
    render(<FaqSection />);
    const toggleAllBtn = screen.getByRole('button', { name: /Tout replier|Tout déplier/i });
    expect(toggleAllBtn).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(toggleAllBtn);
    });
    expect(screen.getByRole('button', { name: /Tout déplier/i })).toBeInTheDocument();
  });
});
