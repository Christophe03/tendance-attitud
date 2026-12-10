/// <reference types="@testing-library/jest-dom/vitest" />
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ReviewsSection from '../src/components/home/ReviewsSection';
import { REVIEWS } from '../src/data/reviews';

describe('ReviewsSection Component', () => {
  it('renders golden heading and subtitle', () => {
    render(<ReviewsSection />);
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Des transformations capillaires, des cheveux sublimés et surtout : des clients satisfaits/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/\+\s*200 avis :/i)).toBeInTheDocument();
    expect(
      screen.getByText(/merci pour votre confiance et votre fidélité/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/Vous nous faites confiance/i)).not.toBeInTheDocument();
  });

  it('renders 2 before / after transformation cards with Avant and Après badges', () => {
    render(<ReviewsSection />);
    // Card titles
    expect(
      screen.getByText(/Transformation Cheveux Bouclés \/ Texturés/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Transformation Balayage \/ Éclat/i)
    ).toBeInTheDocument();

    // Badges Avant & Après (2 cards -> at least 2 of each)
    const avantBadges = screen.getAllByText(/^Avant$/i);
    const apresBadges = screen.getAllByText(/^Après$/i);
    expect(avantBadges.length).toBeGreaterThanOrEqual(2);
    expect(apresBadges.length).toBeGreaterThanOrEqual(2);

    // Image alt attributes
    expect(
      screen.getByAltText(/Avant transformation - Cheveux Bouclés \/ Texturés/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Après transformation - Cheveux Bouclés \/ Texturés/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Avant transformation - Balayage \/ Éclat/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Après transformation - Balayage \/ Éclat/i)
    ).toBeInTheDocument();
  });

  /* Carousel temporairement commenté dans ReviewsSection.tsx
  it('renders customer reviews carousel with rating, author, date and comment', () => {
    render(<ReviewsSection />);
    expect(screen.getByText(/5,0 ★/i)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(REVIEWS[0].author, 'i'))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(REVIEWS[0].date, 'i'))).toBeInTheDocument();
    expect(screen.getByText(new RegExp(REVIEWS[0].comment, 'i'))).toBeInTheDocument();
  });

  it('navigates to next and previous review on arrow click', async () => {
    render(<ReviewsSection />);
    const nextBtn = screen.getByLabelText(/Avis suivant/i);
    const prevBtn = screen.getByLabelText(/Avis précédent/i);

    // Initial review is REVIEWS[0]
    expect(screen.getByText(new RegExp(REVIEWS[0].comment, 'i'))).toBeInTheDocument();

    // Click next -> REVIEWS[1]
    await act(async () => {
      fireEvent.click(nextBtn);
    });
    expect(screen.getByText(new RegExp(REVIEWS[1].comment, 'i'))).toBeInTheDocument();

    // Click prev -> back to REVIEWS[0]
    await act(async () => {
      fireEvent.click(prevBtn);
    });
    expect(screen.getByText(new RegExp(REVIEWS[0].comment, 'i'))).toBeInTheDocument();
  });

  it('wraps around to the last review when clicking previous from first review', async () => {
    render(<ReviewsSection />);
    const prevBtn = screen.getByLabelText(/Avis précédent/i);

    // Clicking previous from first review should cycle to last review
    await act(async () => {
      fireEvent.click(prevBtn);
    });
    const lastReview = REVIEWS[REVIEWS.length - 1];
    expect(screen.getByText(new RegExp(lastReview.comment, 'i'))).toBeInTheDocument();
  });

  it('allows navigation via pagination dots', async () => {
    render(<ReviewsSection />);
    const dot3 = screen.getByLabelText(/Aller à l'avis 3/i);
    await act(async () => {
      fireEvent.click(dot3);
    });

    expect(screen.getByText(new RegExp(REVIEWS[2].comment, 'i'))).toBeInTheDocument();
  });
  */
});
