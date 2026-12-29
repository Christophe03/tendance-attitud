import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.tendanceattitud.fr';
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${baseUrl}/images/photos/TA002.jpeg`,
        `${baseUrl}/photos/acceuil 1.jpeg`,
        `${baseUrl}/photos/acceuil boucle 2.jpeg`,
        `${baseUrl}/photos/soin sur mesure 01.jpeg`,
        `${baseUrl}/photos/coupe signature.jpeg`,
        `${baseUrl}/photos/T00.jpeg`,
        `${baseUrl}/photos/T03.jpeg`,
        `${baseUrl}/photos/Photos de profil/fond.jpeg`,
      ],
    },
    {
      url: `${baseUrl}/mentions-legales`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
