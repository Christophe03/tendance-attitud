# Spécification Technique & Design : Refonte Tendance Attitud

- **Date :** 8 Novembre 2026
- **Auteur :** Antigravity & Équipe Tendance Attitud
- **Statut :** Validé par le client

---

## 1. Vision et Objectifs du Projet

Moderniser intégralement le site vitrine du salon de coiffure **Tendance Attitud** à Allauch en respectant fidèlement la nouvelle maquette Canva fournie, tout en valorisant la photothèque et vidéothèque locale (`public/photos`).

### Objectifs Clés
1. **Fidélité à la Maquette Canva** :
   - Thème lumineux par défaut (fond crème soyeux `#FAF8F5`, surfaces blanches, typographies sombres et accents or).
   - Sections signatures contrastées en vert olive profond (`#242B17`) pour l'Équipe et les Transformations.
   - Intégration d'un toggle interactif permettant à l'utilisateur de basculer vers un mode sombre complet (fond vert olive actuel).
2. **Exploitation des Médias Réels (`public/photos`)** :
   - Remplacement des placeholders par les vraies photos de réalisations, de devanture et de l'équipe.
   - Intégration de la vidéo `IMG_7311.MOV` au format Reel interactif dans la section Réseaux Sociaux.
3. **Ergonomie & Conversion** :
   - Hero en triptyque d'arches avec typographie calligraphiée "Tous les types de cheveux" et badge "Salon de coiffure & brunch".
   - Grille de 8 spécialités visuelles avec photos dédiées.
   - Tableau tarifaire interactif catégorisé avec boutons directs vers Planity.
   - Indicateur d'ouverture du salon en temps réel (fuseau horaire Europe/Paris).
   - Carte et informations d'accès claires.
4. **Excellence Technique** :
   - Next.js 16 (Turbopack) & React 19.
   - Tailwind CSS avec thématique sémantique (`light` / `dark`).
   - Accessibilité WCAG AA, responsive fluide et optimisation des performances d'affichage (LCP, CLS).

---

## 2. Système Graphique & Thème

### 2.1 Palette de Couleurs

| Rôle | Mode Clair (Défaut - Nouvelle Maquette) | Mode Sombre (Hérité - Ambiance Actuelle) |
|---|---|---|
| **Fond Principal (`--bg-primary`)** | `#FAF8F5` (Crème lin doux) | `#242B17` (Vert olive foncé) |
| **Fond Secondaire / Cartes (`--bg-card`)** | `#FFFFFF` (Blanc pur avec ombre douce) | `#1A2010` (Olive sombre profond) |
| **Section Signature (`--bg-signature`)** | `#242B17` (Vert olive chic) | `#151B0D` (Olive très sombre) |
| **Texte Principal (`--text-primary`)** | `#242B17` (Brun olive intense) | `#FDFBF7` (Blanc cassé) |
| **Texte Secondaire (`--text-muted`)** | `#5A6547` (Olive grisé) | `#D5DECA` (Crème doux) |
| **Accent Or (`--accent-gold`)** | `#CBA338` / `#B88E28` | `#FFE88B` / `#F5D76E` |
| **Bordures (`--border-subtle`)** | `#EADFCB` | `rgba(245, 215, 110, 0.25)` |

### 2.2 Typographies
- **Calligraphie & Scripts** : `Luxurious Script` et `Bickham Script Pro` pour les titres signatures et lettrines.
- **Titres Serif** : `Times NR MT Pro` pour les titres structurés et badges.
- **Sans-Serif** : `Aileron` pour les textes courants, listes et boutons d'action.

### 2.3 Mécanisme de Thème
- Création d'un `ThemeContext` React stocké dans `localStorage` (clé `tendance-attitud-theme`).
- Détection initiale de `prefers-color-scheme` avec fallback sur `light`.
- Bouton de bascule fluide dans le Header avec icônes soleil/lune.

---

## 3. Architecture des Composants et Découpage des Sections

### 3.1 Header (`src/components/layout/Header.tsx`)
- Navigation fixe ou sticky avec effet de flou d'arrière-plan.
- Liens : "Présentation", "L'équipe", "Contact & Accès".
- Centre : Logo circulaire officiel du salon.
- Droite : Sélecteur de mode sombre/clair + Bouton doré "PRENDRE RDV" vers Planity.
- Drawer mobile accessible.

### 3.2 Hero Section (`src/components/home/HeroSection.tsx`)
- **Triptyque 3 Arches** :
  - Silhouette supérieure arrondie en arche (`rounded-t-[100px] md:rounded-t-[140px]`).
  - Colonne 1 : Brushing / ondulations blondes (`acceuil 1.jpeg`).
  - Colonne 2 : La fondatrice devant le salon (`stephanie.jpeg`).
  - Colonne 3 : Chevelure bouclée volumineuse (`acceuil boucle 2.jpeg`).
- **Superposition Typographique** :
  - Lettrage script doré *"Tous les types de cheveux"*.
  - *"Depuis plus de 30 ans"*.
  - *"Notre expertise au service de vos cheveux raides ou bouclés/crépus"*.
  - Badge textuel *"Salon de coiffure & brunch"*.
- **Bandeau de Réassurance** :
  - 5 atouts avec puces cœurs : *🤍 Tous types de cheveux • 🤍 Diagnostic offert • 🤍 Soin sur mesure • 🤍 Devis personnalisé • 🤍 Ambiance chaleureuse*.

### 3.3 Grille des Spécialités (`src/components/home/ServicesGrid.tsx`)
- 8 vignettes rectangulaires arrondies avec photos de `public/photos` :
  1. *Coiffure Événementiel* (`evenementiel.jpg`)
  2. *Coupe / Soin cheveux bouclés* (`coupe signature.jpeg`)
  3. *Tresses* (`IMG_1508.jpeg`)
  4. *Allongement & Volume* (`extensions.jpeg`)
  5. *Soin Profond* (`soin sur mesure.jpeg`)
  6. *Balayage* (`nos blonds.jpeg`)
  7. *Hommes* (`homme.jpeg`)
  8. *Colorations* (`coloration.jpeg`)
- Accompagné du sous-texte de conseil personnalisé.

### 3.4 Prestations & Tarifs (`src/components/home/ServicesSection.tsx`)
- Bandeau d'introduction crème chaud :
  - Titre script *"Nos prestations"* avec badge *"1 service de coiffure offert !"*.
  - Description du diagnostic offert et de la pause gourmande avec boissons offertes.
  - Bouton *"Un diagnostic personnalisé et certifié"*.
- Onglets de filtrage par texture et besoin (ex: *Femmes Bouclés / Ondulés*, *Lissages*, *Soins Tokio Inkarami*, *Hommes*).
- Liste de cartes de prestations claires avec intitulé en majuscules, durée, prix et bouton **"Choisir"** menant à Planity.

### 3.5 Équipe & Philosophie (`src/components/home/AboutSection.tsx`)
- Fond vert olive chic contrasté.
- Titre doré *"Le salon, notre équipe"*.
- Récit fondateur de Nathalie, ambiance chaleureuse et bienveillance.
- 2 médaillons circulaires avec halo doré : portraits et spécialités de l'équipe.

### 3.6 Réseaux Sociaux & Vidéo (`src/components/home/InstagramSection.tsx`)
- Titre script *"Rejoignez-nous sur @Tendanceattitud"*.
- Liens cliquables Instagram et Facebook.
- 3 cartes :
  - Photo transformation balayage.
  - **Vidéo intégrée `IMG_7311.MOV`** au format Reel vertical avec contrôles de lecture soignés.
  - Photo cliente satisfaite.

### 3.7 Transformations & Avis (`src/components/home/ReviewsSection.tsx`)
- Fond vert olive foncé avec typographie dorée.
- En-tête : *"Des transformations capillaires, des cheveux sublimés et surtout : des clients satisfaits • + 200 avis : merci pour votre confiance et votre fidélité"*.
- Cartes comparatives "Avant / Après" avec photos haute résolution.

### 3.8 Contact, Horaires & Plan (`src/components/home/ContactMapSection.tsx`)
- Coordonnées : 44 avenue Salvador Allende, 13190 Allauch.
- Téléphone cliquable : 06 59 26 65 33.
- Statut d'ouverture dynamique en direct (calcul automatique temps réel).
- Grille complète des horaires hebdomadaires.
- Plan / Carte d'accès intégrée.

### 3.9 Partenaires & Footer (`src/components/layout/Footer.tsx`)
- Titre script *"Nos partenaires"*.
- Logos des marques partenaires (L'Oréal Professionnel, Redken, ghd, Les Secrets de Loly, Capillum, Tokio Inkarami).
- Pied de page minimaliste avec mentions légales et réseaux sociaux.

---

## 4. Données & Médias

- Les photos haute définition de `public/photos` seront référencées directement dans les composants avec `next/image` pour une optimisation automatique des tailles et formats (`webp`).
- Le fichier vidéo `public/photos/IMG_7311.MOV` sera exposé via balise `<video>` HTML5 avec attributs `playsInline`, `preload="metadata"` et gestion de pause/play réactive.
- Les données de `src/data/services.ts` et `src/data/salonInfo.ts` restent la source de vérité pour les horaires, coordonnées et prestations.

---

## 5. Stratégie de Test et Vérification

1. **Vérification du Rendu Visuel** :
   - Tester l'affichage du mode clair et du mode sombre sur desktop, tablette et mobile.
   - S'assurer de la conformité du hero à 3 arches avec le design Canva.
2. **Vérification Fonctionnelle** :
   - Bascule du toggle thème sans scintillement (FOUC évité via script inline ou classe Tailwind `dark`).
   - Filtrage des catégories de prestations.
   - Liens de réservation Planity fonctionnels.
   - Lecture de la vidéo `IMG_7311.MOV`.
3. **Tests Automatisés & Build** :
   - Lancement des tests existants via `npm test` (Vitest).
   - Validation du build Next.js via `npm run build`.
