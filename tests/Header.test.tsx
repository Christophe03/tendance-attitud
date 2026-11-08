/// <reference types="@testing-library/jest-dom/vitest" />
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import Header from '../src/components/layout/Header';
import { ThemeProvider } from '../src/context/ThemeContext';

describe('Header Component', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  const renderHeader = () =>
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    );

  it('renders navigation links and Planity booking button', () => {
    renderHeader();

    expect(screen.getByText('Présentation')).toBeInTheDocument();
    expect(screen.getByText('Prestations')).toBeInTheDocument();
    expect(screen.getByText("L'équipe")).toBeInTheDocument();
    expect(screen.getByText('Contact & Accès')).toBeInTheDocument();

    const rdvButtons = screen.getAllByText('PRENDRE RDV');
    expect(rdvButtons.length).toBeGreaterThanOrEqual(1);
    expect(rdvButtons[0].closest('a')).toHaveAttribute(
      'href',
      'https://www.planity.com/tendance-attitud-13190-allauch'
    );
  });

  it('toggles theme between light and dark when theme button is clicked', () => {
    renderHeader();

    // In initial light mode (drawer closed), desktop toggle shows Moon icon & label
    const toggleBtn = screen.getByLabelText('Basculer vers le mode sombre');
    expect(toggleBtn).toBeInTheDocument();
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    // Click to toggle to dark mode
    fireEvent.click(toggleBtn);
    expect(screen.getByLabelText('Basculer vers le mode clair')).toBeInTheDocument();
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // Click again to toggle back to light mode
    fireEvent.click(screen.getByLabelText('Basculer vers le mode clair'));
    expect(screen.getByLabelText('Basculer vers le mode sombre')).toBeInTheDocument();
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('toggles mobile menu drawer on mobile hamburger button click', () => {
    renderHeader();
    const menuBtn = screen.getByLabelText(/Ouvrir le menu/i);
    expect(menuBtn).toBeInTheDocument();

    fireEvent.click(menuBtn);

    // When opened, drawer contains call link
    const telLinks = screen.getAllByRole('link', { name: /06 59 26 65 33|Appeler/i });
    expect(telLinks.length).toBeGreaterThanOrEqual(1);
    expect(telLinks[0]).toHaveAttribute('href', 'tel:+33659266533');

    // Drawer renders mobile theme toggle
    const themeButtons = screen.getAllByLabelText(/Basculer vers le mode/i);
    expect(themeButtons.length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/Mode sombre|Mode clair/i)).toBeInTheDocument();
  });

  it('allows toggling theme from the mobile drawer', () => {
    renderHeader();
    const menuBtn = screen.getByLabelText(/Ouvrir le menu/i);
    fireEvent.click(menuBtn);

    const mobileToggle = screen.getByTestId('mobile-theme-toggle');
    expect(mobileToggle).toBeInTheDocument();

    fireEvent.click(mobileToggle);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});
