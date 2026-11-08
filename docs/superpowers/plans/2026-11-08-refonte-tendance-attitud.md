# Plan d'Implémentation : Refonte Design Tendance Attitud

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refondre intégralement le design du site Tendance Attitud en mode clair crème lumineux fidèle à la maquette Canva avec toggle mode sombre olive chic, intégration des photos locales de `public/photos`, de la vidéo `IMG_7311.MOV`, de la grille de 8 spécialités, du tableau tarifaire interactif et des médaillons de l'équipe.

**Architecture:** Approche modulaire Next.js 16 + React 19 + Tailwind CSS. Mise en place d'un `ThemeContext` avec classe `dark:` et variables CSS sémantiques. Rénovation séquentielle des composants de section avec TDD et tests Vitest unitaires/intégration.

**Tech Stack:** Next.js 16 (App Router / Turbopack), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide React, Vitest, React Testing Library.

**Spec:** `docs/superpowers/specs/2026-11-08-design-refonte-tendance-attitud.md`

## Global Constraints
- Le mode clair par défaut utilise le fond crème lin soyeux (`#FAF8F5`), les surfaces blanches et la typographie olive/charbon sombre.
- Le mode sombre préserve l'ambiance vert olive chic actuelle (`#242B17`).
- Les sections "Le salon, notre équipe" et "Transformations & Avis" conservent leur fond vert olive profond signature (`#242B17`) dans les deux modes pour préserver le rythme prestigieux de la maquette Canva.
- Les photos de `public/photos` et la vidéo `IMG_7311.MOV` doivent être exploitées directement sans régression de performance.
- Tous les tests existants et nouveaux doivent passer avec `vitest`.
- Le build Next.js (`npm run build`) doit compiler sans erreur.

---

### Task 1: Système de Thème (ThemeContext & CSS Variables)

**Files:**
- Create: `src/context/ThemeContext.tsx`
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.ts`
- Test: `tests/ThemeContext.test.tsx`

**Interfaces:**
- Produces: `ThemeProvider`, `useTheme(): { theme: 'light' | 'dark'; toggleTheme: () => void }`

- [ ] **Step 1: Write the failing test for ThemeContext**

```tsx
// tests/ThemeContext.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';

function TestConsumer() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme-value">{theme}</span>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
}

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('defaults to light theme', () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );
    expect(screen.getByTestId('theme-value').textContent).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('toggles theme between light and dark and updates document class', () => {
    render(
      <ThemeProvider>
        <TestConsumer />
      </ThemeProvider>
    );
    const button = screen.getByText('Toggle');
    fireEvent.click(button);
    expect(screen.getByTestId('theme-value').textContent).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    fireEvent.click(button);
    expect(screen.getByTestId('theme-value').textContent).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- tests/ThemeContext.test.tsx`
Expected: FAIL (Cannot find module `@/context/ThemeContext`)

- [ ] **Step 3: Implement ThemeContext & update globals.css / tailwind.config.ts**

Create `src/context/ThemeContext.tsx`:
```tsx
'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('tendance-attitud-theme') as Theme | null;
    if (savedTheme === 'dark' || savedTheme === 'light') {
      setTheme(savedTheme);
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } else {
      // Default to light as requested
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const nextTheme = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('tendance-attitud-theme', nextTheme);
      if (nextTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return nextTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
```

Update `tailwind.config.ts` to include `darkMode: 'class'`:
```ts
darkMode: 'class',
```

Update `src/app/globals.css` with semantic theme variables for `:root` and `.dark`:
```css
:root {
  --bg-primary: #FAF8F5;
  --bg-card: #FFFFFF;
  --text-primary: #242B17;
  --text-muted: #5A6547;
  --accent-gold: #CBA338;
  --border-subtle: #EADFCB;
}

.dark {
  --bg-primary: #242B17;
  --bg-card: #1A2010;
  --text-primary: #FDFBF7;
  --text-muted: #D5DECA;
  --accent-gold: #FFE88B;
  --border-subtle: rgba(245, 215, 110, 0.25);
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- tests/ThemeContext.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/context/ThemeContext.tsx src/app/globals.css tailwind.config.ts tests/ThemeContext.test.tsx
git commit -m "feat(theme): add ThemeProvider with light and dark mode support"
```

---

### Task 2: Header & Theme Toggle

**Files:**
- Modify: `src/components/layout/Header.tsx`
- Modify: `tests/Header.test.tsx`

**Interfaces:**
- Consumes: `useTheme` from `src/context/ThemeContext`
- Produces: Header navigation with links ("Présentation", "L'équipe", "Contact & Accès"), central logo, theme toggle button, and "PRENDRE RDV" CTA.

- [ ] **Step 1: Write the updated test for Header**

Update `tests/Header.test.tsx` to assert:
- Links: "Présentation", "L'équipe", "Contact & Accès"
- Theme toggle button with `aria-label="Basculer vers le mode sombre"` or light
- "PRENDRE RDV" button linking to Planity.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- tests/Header.test.tsx`
Expected: FAIL (missing theme toggle or aria-label)

- [ ] **Step 3: Implement theme toggle and updated styling in Header.tsx**

Update `src/components/layout/Header.tsx` to:
- Use `useTheme()` hook for theme toggle with Sun/Moon icons (`lucide-react`).
- Adapt background: translucent light backdrop (`bg-[#FAF8F5]/90 border-b border-[#EADFCB]/60`) in light mode and dark olive backdrop (`bg-[#242B17]/90 border-b border-gold-500/20`) in dark mode.
- Style nav links with dark olive text in light mode and gold/white in dark mode.
- Keep mobile menu functional with theme toggle.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- tests/Header.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/Header.tsx tests/Header.test.tsx
git commit -m "feat(header): add theme toggle and light mode styling"
```

---

### Task 3: Hero Section (Triptyque 3 Arches & Bandeau Réassurance)

**Files:**
- Modify: `src/components/home/HeroSection.tsx`
- Modify: `tests/HeroSection.test.tsx`

**Interfaces:**
- Produces: Hero section with 3 arched cards (`rounded-t-[80px] md:rounded-t-[120px]`), gold calligraphy text overlay ("Tous les types de cheveux", "Depuis plus de 30 ans", "Salon de coiffure & brunch"), and 5 reassurance pills.

- [ ] **Step 1: Write the test for HeroSection**

Update `tests/HeroSection.test.tsx` to assert:
- 3 arched images (`acceuil 1.jpeg`, `stephanie.jpeg`, `acceuil boucle 2.jpeg` or equivalent high-res assets)
- Heading text "Tous les types de cheveux"
- Subtitle mentions "Depuis plus de 30 ans" and "Salon de coiffure & brunch"
- Reassurance pills: "Diagnostic offert", "Soin sur mesure", "Devis personnalisé", "Ambiance chaleureuse".

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- tests/HeroSection.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement the updated HeroSection.tsx**

Update `src/components/home/HeroSection.tsx`:
- Give cards `rounded-t-[70px] sm:rounded-t-[110px] md:rounded-t-[140px] rounded-b-2xl overflow-hidden` to create the arched portal shape from the Canva mockup.
- Use `/photos/acceuil 1.jpeg` for left card, `/photos/stephanie.jpeg` or `/photos/acceuil2.jpeg` for center card, and `/photos/acceuil boucle 2.jpeg` for right card.
- Overlay calligraphy text in Luxurious / Bickham script:
  - "Tous les types de cheveux" in warm gold (`#CBA338` in light / `#FFE88B` in dark).
  - "Depuis plus de 30 ans"
  - "Notre expertise au service de vos cheveux raides ou bouclés/crépus"
  - Badge "Salon de coiffure & brunch".
- Add reassurance bar underneath the 3 arches with heart icons.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- tests/HeroSection.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/home/HeroSection.tsx tests/HeroSection.test.tsx
git commit -m "feat(hero): implement arched triptych cards, calligraphy and reassurance bar"
```

---

### Task 4: Grille des Spécialités (8 Univers Visuels)

**Files:**
- Create: `src/components/home/ServicesGrid.tsx`
- Test: `tests/ServicesGrid.test.tsx`

**Interfaces:**
- Produces: `ServicesGrid` component displaying 8 category cards with local photos from `public/photos` and descriptive guide text.

- [ ] **Step 1: Write test for ServicesGrid**

Create `tests/ServicesGrid.test.tsx`:
```tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ServicesGrid from '@/components/home/ServicesGrid';

describe('ServicesGrid Component', () => {
  it('renders all 8 specialties', () => {
    render(<ServicesGrid />);
    expect(screen.getByText(/Coiffure Événementiel/i)).toBeInTheDocument();
    expect(screen.getByText(/Coupe\/Soin cheveux bouclés/i)).toBeInTheDocument();
    expect(screen.getByText(/Tresses/i)).toBeInTheDocument();
    expect(screen.getByText(/Allongement & Volume/i)).toBeInTheDocument();
    expect(screen.getByText(/Soin Profond/i)).toBeInTheDocument();
    expect(screen.getByText(/Balayage/i)).toBeInTheDocument();
    expect(screen.getByText(/Hommes/i)).toBeInTheDocument();
    expect(screen.getByText(/Colorations/i)).toBeInTheDocument();
  });

  it('renders diagnostic advice text', () => {
    render(<ServicesGrid />);
    expect(screen.getByText(/diagnostic personnalisé/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- tests/ServicesGrid.test.tsx`
Expected: FAIL (Cannot find module `@/components/home/ServicesGrid`)

- [ ] **Step 3: Implement ServicesGrid.tsx**

Create `src/components/home/ServicesGrid.tsx`:
- Render 8 grid items in 2 rows of 4 (responsive: 2 cols on mobile, 4 on desktop).
- Each card features:
  - Rounded thumbnail (`aspect-[4/3]` with `rounded-xl` or `rounded-2xl`).
  - Image from `/photos/...` (`evenementiel.jpg`, `coupe signature.jpeg`, `IMG_1508.jpeg`, `extensions.jpeg`, `soin sur mesure.jpeg`, `nos blonds.jpeg`, `homme.jpeg`, `coloration.jpeg`).
  - Subtitle label in clean font.
- Bottom helper note: *"N'hésitez pas à faire un diagnostic personnalisé auprès de votre coiffeur pour un résultat adapté à votre style."*

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- tests/ServicesGrid.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/home/ServicesGrid.tsx tests/ServicesGrid.test.tsx
git commit -m "feat(services): add 8 specialties visual grid"
```

---

### Task 5: Section Prestations & Grille Tarifaire

**Files:**
- Modify: `src/components/home/ServicesSection.tsx`
- Modify: `tests/ServicesSection.test.tsx`

**Interfaces:**
- Produces: `ServicesSection` with warm banner ("Nos prestations", "1 service de coiffure offert !", diagnostic description, drinks info, CTA), interactive category tabs, and clean white pricing cards with duration, price, and Planity booking links.

- [ ] **Step 1: Write test for ServicesSection**

Update `tests/ServicesSection.test.tsx`:
- Verify heading "Nos prestations" and mention "1 service de coiffure offert !"
- Verify diagnostic button "Un diagnostic personnalisé et certifié"
- Verify category tabs switch and display service rows with price, duration, and "Choisir" button.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- tests/ServicesSection.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement updated ServicesSection.tsx**

Update `src/components/home/ServicesSection.tsx`:
- Light mode: warm cream background container (`bg-[#FFF9EE] dark:bg-[#1A2010]`).
- Script header *"Nos prestations"* with golden badge *"1 service de coiffure offert !"*.
- Paragraph explaining free diagnostic and complimentary drinks.
- Interactive category selector matching Canva mockup (BOUCLES / ONDULÉS / CRÉPUS, LISSAGE, SOINS, HOMMES).
- List of service rows in white cards (`bg-white dark:bg-[#242B17] shadow-sm rounded-xl p-4 flex items-center justify-between`):
  - Service Name in uppercase bold.
  - Duration & Price badge.
  - Button "Choisir" with link to Planity.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- tests/ServicesSection.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/home/ServicesSection.tsx tests/ServicesSection.test.tsx
git commit -m "feat(services): implement warm banner and clean pricing list"
```

---

### Task 6: Section Équipe & Salon ("Le salon, notre équipe")

**Files:**
- Modify: `src/components/home/AboutSection.tsx`
- Modify: `tests/AboutSection.test.tsx`

**Interfaces:**
- Produces: `AboutSection` with signature dark olive background (`bg-[#242B17]`), gold heading, narrative presentation, and circular team portraits with golden halos.

- [ ] **Step 1: Write test for AboutSection**

Update `tests/AboutSection.test.tsx`:
- Verify section ID `#equipe`
- Verify heading "Le salon, notre équipe"
- Verify presentation text and team circular badges (Nathalie, Aurélie)

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- tests/AboutSection.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement updated AboutSection.tsx**

Update `src/components/home/AboutSection.tsx`:
- Set background to `bg-[#242B17]` (signature dark olive preserved in both light & dark modes).
- Left column: gold serif title *"Le salon, notre équipe"*, story of Nathalie and the salon's dedication to all hair textures.
- Right column: two round circular portrait badges (`rounded-full aspect-square ring-4 ring-[#FFE88B] / bg-[#FFE88B]/20`) featuring Nathalie and team, with role descriptions.

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- tests/AboutSection.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/home/AboutSection.tsx tests/AboutSection.test.tsx
git commit -m "feat(about): implement signature olive background and circular team badges"
```

---

### Task 7: Section Réseaux Sociaux & Vidéo

**Files:**
- Modify: `src/components/home/InstagramSection.tsx`
- Modify: `tests/InstagramSection.test.tsx`

**Interfaces:**
- Produces: `InstagramSection` with script title *"Rejoignez-nous sur @Tendanceattitud"*, social links, photo cards, and vertical video player for `IMG_7311.MOV`.

- [ ] **Step 1: Write test for InstagramSection**

Update `tests/InstagramSection.test.tsx`:
- Verify title "Rejoignez-nous sur @Tendanceattitud"
- Verify Instagram and Facebook links
- Verify presence of video element or video container for `IMG_7311.MOV`

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- tests/InstagramSection.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement updated InstagramSection.tsx**

Update `src/components/home/InstagramSection.tsx`:
- Header with script title *"Rejoignez-nous sur @Tendanceattitud"* and direct links to Instagram (`@tendanceattitud`) and Facebook.
- 3 cards layout:
  - Left: Photo transformation balayage (`/photos/IMG_0601.jpeg`).
  - Center: HTML5 `<video>` tag for `/photos/IMG_7311.MOV` with `muted`, `loop`, `playsInline`, custom play/pause button overlay.
  - Right: Photo client smile / salon front (`/photos/acceuil2.jpeg`).

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- tests/InstagramSection.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/home/InstagramSection.tsx tests/InstagramSection.test.tsx
git commit -m "feat(instagram): add social links, video reel player and photo cards"
```

---

### Task 8: Section Transformations & Avis

**Files:**
- Modify: `src/components/home/ReviewsSection.tsx`
- Modify: `tests/ReviewsSection.test.tsx`

**Interfaces:**
- Produces: `ReviewsSection` with signature olive background, gold typography ("Des transformations capillaires...", "+ 200 avis..."), and Before/After visual comparison cards.

- [ ] **Step 1: Write test for ReviewsSection**

Update `tests/ReviewsSection.test.tsx`:
- Verify heading "Des transformations capillaires" and "+ 200 avis"
- Verify Before / After comparison visual blocks.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- tests/ReviewsSection.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement updated ReviewsSection.tsx**

Update `src/components/home/ReviewsSection.tsx`:
- Background `bg-[#242B17]` (signature olive).
- Gold header: *"Des transformations capillaires, des cheveux sublimés et surtout : des clients satisfaits"*.
- Subtitle: *"- 200 avis : merci pour votre confiance et votre fidélité"*.
- Two Before/After cards with split line and high-definition local hair photos (`/photos/acceuil boucle 2.jpeg` vs `/photos/coupe texturisante.jpeg` and `/photos/IMG_1031.jpeg` balayage).

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- tests/ReviewsSection.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/home/ReviewsSection.tsx tests/ReviewsSection.test.tsx
git commit -m "feat(reviews): add before-after transformation cards on olive background"
```

---

### Task 9: Contact, Plan, Partenaires & Assemblage Page d'Accueil

**Files:**
- Modify: `src/components/home/ContactMapSection.tsx`
- Modify: `src/components/layout/Footer.tsx`
- Modify: `src/app/page.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `tests/Page.test.tsx`
- Modify: `tests/ContactMapSection.test.tsx`

**Interfaces:**
- Produces: Final connected page with `ThemeProvider`, `Header`, `HeroSection`, `ServicesGrid`, `ServicesSection`, `AboutSection`, `InstagramSection`, `ReviewsSection`, `ContactMapSection`, `Footer`.

- [ ] **Step 1: Write test for Page integration**

Update `tests/Page.test.tsx` to verify all sections are rendered in the exact order of the Canva mockup.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test -- tests/Page.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement ContactMapSection, Footer, layout.tsx, and page.tsx**

- Update `ContactMapSection.tsx`: light/dark adaptive background, real-time open/closed status badge, clean hours table and stylized access map.
- Update `Footer.tsx`: script title *"Nos partenaires"* with partner brand logos, legal notice link, and copyright.
- Wrap `layout.tsx` or `page.tsx` with `<ThemeProvider>`.
- Assemble `page.tsx` with the new sequence:
  1. Header
  2. HeroSection
  3. ServicesGrid
  4. ServicesSection
  5. AboutSection
  6. InstagramSection
  7. ReviewsSection
  8. ContactMapSection
  9. Footer

- [ ] **Step 4: Run test to verify it passes**

Run: `npm.cmd test -- tests/Page.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/page.tsx src/app/layout.tsx src/components/home/ContactMapSection.tsx src/components/layout/Footer.tsx tests/Page.test.tsx
git commit -m "feat(page): assemble full redesigned page with theme and all sections"
```

---

### Task 10: Validation Globale & Build Next.js

**Files:**
- Test: All vitest suites
- Command: `npm run build`

- [ ] **Step 1: Run the full test suite**

Run: `npm.cmd test`
Expected: 100% tests PASS

- [ ] **Step 2: Run Next.js production build**

Run: `npm.cmd run build`
Expected: Successful build (zero errors, optimal static generation)

- [ ] **Step 3: Verification in browser**

Verify on [http://localhost:3000](http://localhost:3000):
- Light mode appearance matches Canva mockup.
- Theme switch toggles smoothly to olive dark mode.
- Video plays and photos load smoothly.
- Planity booking buttons navigate properly.

- [ ] **Step 4: Final commit**

```bash
git add .
git commit -m "chore: complete Tendance Attitud design overhaul"
```
