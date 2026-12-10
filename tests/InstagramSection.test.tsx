/// <reference types="@testing-library/jest-dom/vitest" />
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import InstagramSection from '../src/components/home/InstagramSection';

describe('InstagramSection Component', () => {
  beforeEach(() => {
    // Mock HTMLMediaElement methods in DOM testing environment
    window.HTMLMediaElement.prototype.play = vi.fn().mockImplementation(() => Promise.resolve());
    window.HTMLMediaElement.prototype.pause = vi.fn();
  });

  it('renders script heading and social links (Instagram & Facebook)', () => {
    render(<InstagramSection />);
    // Script heading
    expect(screen.getByText(/Rejoignez-nous sur @Tendanceattitud/i)).toBeInTheDocument();

    // Facebook social link badge
    const facebookLink = screen.getByRole('link', { name: /facebook/i });
    expect(facebookLink).toBeInTheDocument();
    expect(facebookLink).toHaveAttribute('href', 'https://www.facebook.com/TendanceAttitude/?locale=fr_FR');
    expect(facebookLink).toHaveAttribute('target', '_blank');
    expect(facebookLink).toHaveAttribute('rel', 'noopener noreferrer');

    // Instagram links (badge + card links)
    const instagramLinks = screen.getAllByRole('link', { name: /instagram/i });
    expect(instagramLinks.length).toBeGreaterThanOrEqual(1);
    expect(instagramLinks[0]).toHaveAttribute('href', 'https://www.instagram.com/tendanceattitud/');
    expect(instagramLinks[0]).toHaveAttribute('target', '_blank');
    expect(instagramLinks[0]).toHaveAttribute('rel', 'noopener noreferrer');

    // TikTok social link badge
    const tiktokLink = screen.getByRole('link', { name: /tiktok/i });
    expect(tiktokLink).toBeInTheDocument();
    expect(tiktokLink).toHaveAttribute('href', 'https://www.tiktok.com/@tendanceattitud');
    expect(tiktokLink).toHaveAttribute('target', '_blank');
    expect(tiktokLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders 3 cards layout: photo card 1, video reel card 2, photo card 3', () => {
    render(<InstagramSection />);

    // Check images for photo cards
    const images = screen.getAllByRole('img');
    expect(images.length).toBe(2);
    expect(images[0].getAttribute('src')).toMatch(/IMG_0601\.jpeg/);
    expect(images[1].getAttribute('src')).toMatch(/acceuil2\.jpeg/);

    // Check video player element for center card
    const video = screen.getByLabelText(/vidéo reel avant \/ après balayage/i) as HTMLVideoElement;
    expect(video).toBeInTheDocument();
    expect(video.tagName.toLowerCase()).toBe('video');
    expect(video.getAttribute('src')).toBe('/photos/IMG_7311.MOV');
    expect(video).toHaveAttribute('playsinline');
    expect(video).toHaveAttribute('loop');
    expect(video.muted).toBe(true);

    // Check Avant / Après Balayage badge
    expect(screen.getByText(/Avant \/ Après Balayage/i)).toBeInTheDocument();
  });

  it('supports interactive play/pause and mute/unmute video controls', async () => {
    render(<InstagramSection />);

    const video = screen.getByLabelText(/vidéo reel avant \/ après balayage/i) as HTMLVideoElement;

    // Center play button overlay
    const playOverlayButton = screen.getByRole('button', { name: /lancer la vidéo reel/i });
    expect(playOverlayButton).toBeInTheDocument();

    // Click to play
    await act(async () => {
      fireEvent.click(playOverlayButton);
    });
    expect(window.HTMLMediaElement.prototype.play).toHaveBeenCalled();

    // Bottom play/pause button
    const playPauseBottom = screen.getByRole('button', { name: /lire la vidéo|mettre en pause/i });
    expect(playPauseBottom).toBeInTheDocument();

    // Mute/unmute button
    const muteButton = screen.getByRole('button', { name: /activer le son/i });
    expect(muteButton).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(muteButton);
    });
    expect(video.muted).toBe(false);

    // Click again to mute
    const unmuteButton = screen.getByRole('button', { name: /couper le son/i });
    expect(unmuteButton).toBeInTheDocument();
    await act(async () => {
      fireEvent.click(unmuteButton);
    });
    expect(video.muted).toBe(true);
  });

  it('has accessible section markup with aria-label', () => {
    const { container } = render(<InstagramSection />);
    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-label');
    expect(section?.getAttribute('aria-label')).toMatch(/tendanceattitud/i);
  });
});
