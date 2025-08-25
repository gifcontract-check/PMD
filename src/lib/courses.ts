export interface Course {
    id: number;
    title: string;
    description: string;
    price: number;
    imageUrl: string;
    imageHint: string;
    isNew?: boolean;
  }
  
  export const courses: Course[] = [
    {
      id: 1,
      title: "Découvrez le marketing digital et commencez à gagner de l'argent en ligne",
      description: "Découvrez les bases pour lancer votre première activité sur internet. Idéal pour débutants.",
      price: 0,
      imageUrl: "https://shop.beacons.ai/paul.marketingdigital/e0cd2365-b428-4aab-baf6-ca0662e109ef",
      imageHint: "laptop desk",
      isNew: true,
    },
    {
      id: 2,
      title: "Libre grâce au Marketing Digital – Le Plan d'Action Complet",
      description: "Maîtrisez les stratégies de SEO, SEA, et réseaux sociaux pour exploser votre visibilité.",
      price: 49.99,
      imageUrl: "https://shop.beacons.ai/paul.marketingdigital/2df2d4da-6e1e-4a60-8303-5420885d140d",
      imageHint: "marketing chart",
    },
    {
      id: 3,
      title: "Productivité 10X pour Entrepreneurs",
      description: "Apprenez à mieux gérer votre temps et vos projets pour décupler votre efficacité.",
      price: 20,
      imageUrl: "https://placehold.co/600x400.png",
      imageHint: "checklist calendar",
    },
    {
      id: 4,
      title: "Créer du Contenu Viral",
      description: "Les secrets pour créer du contenu qui engage et se partage massivement.",
      price: 5,
      imageUrl: "https://placehold.co/600x400.png",
      imageHint: "social media",
    },
    {
      id: 5,
      title: "Le Guide de l'Emailing Efficace",
      description: "Construisez une liste email engagée et transformez vos abonnés en clients fidèles.",
      price: 19.99,
      imageUrl: "https://placehold.co/600x400.png",
      imageHint: "email inbox",
    },
  ];
  