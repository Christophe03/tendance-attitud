export interface FaqItem {
  id: string;
  question: string;
  answer: string | string[];
  category?: 'acces' | 'technique' | 'coupe';
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'acces-bus',
    question: 'Comment venir à Tendance Attitude ?',
    answer: 'Deux lignes de bus desservent le salon : le 63 et le 142.',
    category: 'acces',
  },
  {
    id: 'parking',
    question: 'Puis-je me garer facilement ?',
    answer: 'Oui ! Des parkings se trouvent à proximité du salon.',
    category: 'acces',
  },
  {
    id: 'lavage-couleur-balayage',
    question: 'Dois-je me laver les cheveux avant une couleur ou un balayage ?',
    answer: [
      "Pour une coloration : il est préférable d'avoir au moins 5 jours sans shampooing avant votre rendez-vous, afin de limiter les risques de démangeaisons et d'irritations.",
      "Pour un balayage ou des mèches : privilégiez des cheveux propres, sans excès de sébum ni accumulation de produits, afin de ne pas ralentir la prise de l'éclaircissement. Si vos cheveux sont gras, lavez-les avant votre rendez-vous.",
    ],
    category: 'technique',
  },
  {
    id: 'premiere-coloration-allergie',
    question: 'Je n’ai jamais fait de coloration et j’aimerais en faire une. Que me conseillez-vous ?',
    answer:
      "Avant toute première coloration, nous réalisons un test d'allergie au moins 48 heures avant le rendez-vous, afin de vérifier que la coloration peut être effectuée dans de bonnes conditions.",
    category: 'technique',
  },
  {
    id: 'blonde-permanente',
    question: 'Je suis blonde et j’aimerais faire une permanente. Est-ce possible ?',
    answer:
      'Avant de vous répondre, nous vous conseillons de venir au salon pour un diagnostic. Nous pourrons ainsi évaluer vos cheveux et valider la faisabilité de la permanente.',
    category: 'technique',
  },
  {
    id: 'coupe-a-sec',
    question: 'Est-ce que vous réalisez les coupes à sec ?',
    answer:
      'Nous réalisons les coupes à sec uniquement sur les cheveux de types 3 et 4, ou sur les chevelures multitexturées. Si vous êtes concernée, venez avec vos cheveux fraîchement bouclés et déjà mis en forme.',
    category: 'coupe',
  },
];
