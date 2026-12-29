import type { Metadata } from 'next';
import { Alex_Brush, Playfair_Display, Montserrat } from 'next/font/google';
import localFont from 'next/font/local';
import { ThemeProvider } from '@/context/ThemeContext';
import { FAQ_ITEMS } from '@/data/faq';
import './globals.css';

const bickhamScript = localFont({
  src: [
    {
      path: '../../public/fonts/bickham-script-pro-regular.woff',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/bickham-script-pro-semibold.woff',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/bickham-script-pro-bold.woff',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-bickham',
  display: 'swap',
});

const rightAttitude = localFont({
  src: [
    {
      path: '../../public/fonts/TheRightAttitude.otf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-right-attitude',
  display: 'swap',
});

const yellowtail = localFont({
  src: [
    {
      path: '../../public/fonts/Yellowtail-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-yellowtail',
  display: 'swap',
});

const kaushanScript = localFont({
  src: [
    {
      path: '../../public/fonts/KaushanScript-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-kaushan',
  display: 'swap',
});

const luxuriousScript = localFont({
  src: [
    {
      path: '../../public/fonts/LuxuriousScript-Regular.otf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-luxurious',
  display: 'swap',
});

const timesCond = localFont({
  src: [
    {
      path: '../../public/fonts/TimesNRMTPro-BoldCond.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-times-cond',
  display: 'swap',
});

const aileron = localFont({
  src: [
    {
      path: '../../public/fonts/Aileron-SemiBold.otf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Aileron-Bold.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Aileron-Heavy.otf',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Aileron-Black.otf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-aileron',
  display: 'swap',
});

const alexBrush = Alex_Brush({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-script',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "Tendance Attitud' | Salon de Coiffure à Allauch (13190) — Boucles & Lissage",
    template: "%s | Tendance Attitud' Allauch",
  },
  description:
    'Salon de coiffure expert à Allauch (13190). Sublimation de toutes textures : boucles naturelles curly, lissage brésilien & tanin, cheveux crépus, soin Tokio Inkarami et balayage. Prenez rendez-vous en ligne sur Planity.',
  metadataBase: new URL('https://www.tendanceattitud.fr'),
  keywords: [
    'salon de coiffure Allauch',
    'coiffeur Allauch',
    'coiffure Allauch 13190',
    'spécialiste cheveux bouclés Allauch',
    'coiffeur boucles Marseille',
    'lissage brésilien Allauch',
    'lissage tanin Allauch',
    'soin Tokio Inkarami Allauch',
    'cheveux crépus Allauch',
    'coiffure cheveux texturés',
    'balayage Allauch',
    "Planity Tendance Attitud' Allauch",
    'Nathalie coiffure Allauch',
    'coiffeur mixte Allauch village',
    'coiffeur Plan-de-Cuques',
    'coiffeur Marseille 13e',
    'coiffeur Marseille 12e',
    'coiffeur Aubagne',
    'salon de coiffure Bouches-du-Rhône',
    'coiffeur Provence-Alpes-Côte d\'Azur',
    'coupe à sec cheveux bouclés Marseille',
    'coiffeur cheveux crépus Bouches-du-Rhône',
    'coiffeur afro Allauch Marseille',
    'balayage blond Allauch',
    'extensions cheveux Allauch',
    'tresses Allauch',
    'coiffure mariage Allauch',
    'diagnostic capillaire gratuit Allauch',
  ],
  authors: [{ name: "Nathalie - Salon Tendance Attitud'", url: 'https://www.tendanceattitud.fr' }],
  creator: "Salon Tendance Attitud'",
  publisher: "Salon Tendance Attitud'",
  category: 'beauty salon',
  classification: "Salon de coiffure, Soins capillaires d'exception",
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
  alternates: {
    canonical: '/',
    languages: {
      'fr-FR': '/',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Tendance Attitud' | Salon de Coiffure à Allauch (13190) — Boucles & Lissage",
    description:
      'Salon de coiffure expert à Allauch pour sublimer tous les cheveux : boucles naturelles, lissage brésilien, cheveux crépus, ondulations et soin Tokio Inkarami. Prenez rendez-vous en ligne sur Planity.',
    url: 'https://www.tendanceattitud.fr',
    siteName: "Salon Tendance Attitud'",
    locale: 'fr_FR',
    countryName: 'France',
    type: 'website',
    images: [
      {
        url: '/images/hero/hero-center-v2.webp',
        width: 1200,
        height: 630,
        alt: "Salon Tendance Attitud' Allauch - Coiffure Boucles et Lissage",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Tendance Attitud' | Salon de Coiffure à Allauch (13190)",
    description:
      'Salon de coiffure expert à Allauch : boucles naturelles, lissage brésilien, cheveux crépus et soin Tokio Inkarami.',
    images: ['https://www.tendanceattitud.fr/images/hero/hero-center-v2.webp'],
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  other: {
    'geo.region': 'FR-13',
    'geo.country': 'FR',
    'geo.placename': 'Allauch, Bouches-du-Rhône, France',
    'geo.position': '43.356591;5.485938',
    ICBM: '43.356591, 5.485938',
    'content-language': 'fr-FR',
    'og:locality': 'Allauch',
    'og:region': "Provence-Alpes-Côte d'Azur",
    'og:postal-code': '13190',
    'og:country-name': 'France',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.tendanceattitud.fr/#website',
      url: 'https://www.tendanceattitud.fr',
      name: "Salon Tendance Attitud' — Coiffeur à Allauch (13190)",
      inLanguage: 'fr-FR',
      publisher: { '@id': 'https://www.tendanceattitud.fr/#salon' },
    },
    {
      '@type': ['HairSalon', 'BeautySalon', 'HealthAndBeautyBusiness', 'LocalBusiness'],
      '@id': 'https://www.tendanceattitud.fr/#salon',
      name: "Salon Tendance Attitud'",
      legalName: "Salon Tendance Attitud'",
      alternateName: ['Tendance Attitud', 'Tendance Attitud Allauch', 'Salon Tendance Attitude Allauch'],
      inLanguage: 'fr-FR',
      availableLanguage: ['French'],
      hasMap: 'https://maps.google.com/?q=Tendance+Attitud,+44+Avenue+Salvador+Allende,+13190+Allauch',
      description:
        "Salon de coiffure expert à Allauch pour toutes les textures capillaires : spécialiste des boucles naturelles, du lissage brésilien & au tanin, des cheveux crépus et du soin réparateur Tokio Inkarami.",
      image: [
        'https://www.tendanceattitud.fr/images/hero/hero-center-v2.webp',
        'https://www.tendanceattitud.fr/images/salon/team-v2.webp',
        'https://www.tendanceattitud.fr/images/logo.png',
      ],
      logo: 'https://www.tendanceattitud.fr/images/logo.png',
      url: 'https://www.tendanceattitud.fr',
      telephone: '+33659266533',
      priceRange: '€€',
      currenciesAccepted: 'EUR',
      paymentAccepted: 'Carte bancaire, Espèces',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '44 avenue Salvador Allende',
        addressLocality: 'Allauch',
        postalCode: '13190',
        addressRegion: 'Bouches-du-Rhône',
        addressCountry: 'FR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 43.356591,
        longitude: 5.485938,
      },
      areaServed: [
        { '@type': 'City', name: 'Allauch' },
        { '@type': 'City', name: 'Plan-de-Cuques' },
        { '@type': 'City', name: 'Aubagne' },
        { '@type': 'City', name: 'Marseille 11e' },
        { '@type': 'City', name: 'Marseille 12e' },
        { '@type': 'City', name: 'Marseille 13e' },
        { '@type': 'Place', name: 'Château-Gombert' },
        { '@type': 'Place', name: 'Les Trois-Lucs' },
        { '@type': 'Place', name: 'La Valentine' },
        { '@type': 'AdministrativeArea', name: 'Bouches-du-Rhône' },
        { '@type': 'AdministrativeArea', name: "Provence-Alpes-Côte d'Azur" },
        { '@type': 'Country', name: 'France' },
      ],
      founder: {
        '@type': 'Person',
        name: 'Nathalie',
        jobTitle: 'Fondatrice & Coloriste Experte Certifiée',
        description:
          "Plus de 30 ans d'expérience, ancienne coiffeuse ambassadrice Mizani et formatrice Redken Artist.",
      },
      employee: [
        {
          '@type': 'Person',
          name: 'Nathalie',
          jobTitle: 'Coloriste Experte Certifiée',
        },
        {
          '@type': 'Person',
          name: 'Stéphanie',
          jobTitle: 'Coiffeuse Experte — Spécialiste Balayage & Mèches',
        },
      ],
      knowsAbout: [
        'Cheveux bouclés et ondulés',
        'Cheveux crépus et texturés',
        'Lissage brésilien et lissage au tanin',
        'Soin réparateur Tokio Inkarami',
        'Balayage et coloration personnalisée',
        'Coupe à sec et coupe texturisante',
      ],
      brand: [
        { '@type': 'Brand', name: 'Capillum' },
        { '@type': 'Brand', name: "L'Oréal Professionnel" },
        { '@type': 'Brand', name: 'ghd' },
        { '@type': 'Brand', name: 'Redken' },
        { '@type': 'Brand', name: 'Tokio Inkarami' },
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5.0',
        reviewCount: '200',
        bestRating: '5',
        worstRating: '1',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday'],
          opens: '09:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Thursday',
          opens: '09:00',
          closes: '20:30',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Friday',
          opens: '09:00',
          closes: '19:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '08:30',
          closes: '19:00',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: "Prestations Coiffure Tendance Attitud'",
        itemListElement: [
          {
            '@type': 'OfferCatalog',
            name: 'Boucles & Curly',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Shampoing + Soin + Coupe + Coiffage Curly Court',
                  description: 'Soin hydratant sur-mesure et coupe adaptée aux boucles courtes',
                },
                price: '63.50',
                priceCurrency: 'EUR',
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Shampoing + Soin + Coupe + Coiffage Curly Long',
                  description: 'Soin nutritif profond et coupe structurée pour boucles longues',
                },
                price: '70.50',
                priceCurrency: 'EUR',
              },
            ],
          },
          {
            '@type': 'OfferCatalog',
            name: 'Lissage & Soins Profonds',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Lissage Français / Tanin',
                  description: 'Lissage thermo-actif haute brillance sans formol',
                },
                price: '150.00',
                priceCurrency: 'EUR',
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Soin Tokio Inkarami',
                  description: 'Protocole régénérant japonais en 5 étapes pour consolider la kératine',
                },
                price: '110.00',
                priceCurrency: 'EUR',
              },
            ],
          },
        ],
      },
      sameAs: [
        'https://www.instagram.com/tendanceattitud/',
        'https://www.facebook.com/TendanceAttitude/?locale=fr_FR',
        'https://www.tiktok.com/@tendanceattitud',
        'https://www.planity.com/tendance-attitud-13190-allauch',
      ],
      potentialAction: {
        '@type': 'ReserveAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: 'https://www.planity.com/tendance-attitud-13190-allauch',
          inLanguage: 'fr',
          actionPlatform: [
            'http://schema.org/DesktopWebPlatform',
            'http://schema.org/MobileWebPlatform',
          ],
        },
        result: {
          '@type': 'Reservation',
          name: 'Prendre rendez-vous en ligne sur Planity',
        },
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.tendanceattitud.fr/#faq',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: Array.isArray(item.answer) ? item.answer.join(' ') : item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${bickhamScript.variable} ${alexBrush.variable} ${playfairDisplay.variable} ${montserrat.variable} ${rightAttitude.variable} ${yellowtail.variable} ${kaushanScript.variable} ${luxuriousScript.variable} ${timesCond.variable}`}>
      <body className="antialiased bg-[#FAF8F5] dark:bg-[#242B17] text-[#242B17] dark:text-[#F7F5EE] font-sans transition-colors duration-300">
        <ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
