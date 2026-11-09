import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HomePage from '../src/app/page';

describe('HomePage Full Integration', () => {
  it('renders all sections in the exact redesign order', () => {
    render(<HomePage />);

    // 1. Header
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getAllByText('Présentation')[0]).toBeInTheDocument();

    // 2. HeroSection (Tous les types de cheveux)
    expect(screen.getAllByText(/Tous les types de cheveux/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Depuis plus de 20 ans')).toBeInTheDocument();

    // 3. ServicesGrid (10 prestations et spécialités)
    expect(screen.getByRole('region', { name: /spécialités et prestations/i })).toBeInTheDocument();
    expect(screen.getByText('Soins sur-mesure')).toBeInTheDocument();
    expect(screen.getByText('Coupe signature / Coupe texturisante')).toBeInTheDocument();

    // 4. ServicesSection (Diagnostic & Devis, drinks, prestations)
    expect(screen.getByRole('region', { name: 'Nos prestations' })).toBeInTheDocument();
    expect(screen.getByText('1 service de coiffure offert !')).toBeInTheDocument();
    expect(screen.getByText(/diagnostic capillaire gratuit/i)).toBeInTheDocument();

    // 5. AboutSection (Le salon, notre équipe)
    expect(screen.getByText(/Le salon, notre équipe/i)).toBeInTheDocument();

    // 6. InstagramSection (@Tendanceattitud)
    expect(screen.getByText(/Rejoignez-nous sur @Tendanceattitud/i)).toBeInTheDocument();

    // 7. ReviewsSection (Des transformations capillaires)
    expect(screen.getByText(/Des transformations capillaires/i)).toBeInTheDocument();

    // 8. FaqSection (Les réponses à vos questions)
    expect(screen.getByRole('region', { name: /Foire aux questions/i })).toBeInTheDocument();
    expect(screen.getByText(/Les réponses à vos questions/i)).toBeInTheDocument();

    // 9. ContactMapSection (Salon Tendance Attitud, Horaires, Carte)
    expect(screen.getAllByText(/Salon Tendance Attitud/i)[0]).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /Informations, horaires et accès au salon/i })).toBeInTheDocument();

    // 10. Footer (Nos partenaires & mentions légales)
    expect(screen.getByText(/Nos partenaires/i)).toBeInTheDocument();
    expect(screen.getByText(/MENTIONS LÉGALES/i)).toBeInTheDocument();

    // Verify DOM sequence matches Canva mockup order exactly
    const header = screen.getByRole('banner');
    const hero = screen.getByText('Depuis plus de 20 ans');
    const grid = screen.getByRole('region', { name: /spécialités et prestations/i });
    const services = screen.getByRole('region', { name: 'Nos prestations' });
    const about = screen.getByText(/Le salon, notre équipe/i);
    const insta = screen.getByText(/Rejoignez-nous sur @Tendanceattitud/i);
    const reviews = screen.getByText(/Des transformations capillaires/i);
    const faq = screen.getByRole('region', { name: /Foire aux questions/i });
    const contact = screen.getByRole('region', { name: /Informations, horaires et accès au salon/i });
    const footer = screen.getByRole('contentinfo');

    expect(header.compareDocumentPosition(hero)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(hero.compareDocumentPosition(grid)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(grid.compareDocumentPosition(services)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(services.compareDocumentPosition(about)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(about.compareDocumentPosition(insta)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(insta.compareDocumentPosition(reviews)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(reviews.compareDocumentPosition(faq)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(faq.compareDocumentPosition(contact)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(contact.compareDocumentPosition(footer)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });
});
