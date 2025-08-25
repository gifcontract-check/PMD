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
      imageUrl: "https://cdn.beacons.ai/user_content/vL46kKUtjWe3s5BfydWNP0JZ3CF3/referenced_images/630366b5-9817-4423-b1c4-91b2c68ac53e__store__product-image__e0cd2365-b428-4aab-baf6-ca0662e109ef__4f8246e9-b53c-4650-8b72-6a435dc563cf.webp?t=1756114420161",
      imageHint: "laptop desk",
      isNew: true,
    },
    {
      id: 2,
      title: "Libre grâce au Marketing Digital – Le Plan d'Action Complet",
      description: "Maîtrisez les stratégies de SEO, SEA, et réseaux sociaux pour exploser votre visibilité.",
      price: 49.99,
      imageUrl: "https://cdn.beacons.ai/user_content/vL46kKUtjWe3s5BfydWNP0JZ3CF3/referenced_images/77e0d05d-3307-463f-b74d-7b076d4ead59__store__product-image__2df2d4da-6e1e-4a60-8303-5420885d140d__c238bddb-ec0c-4844-a9ec-239e79d7986c.webp?t=1756026688986",
      imageHint: "marketing chart",
    },
    {
      id: 3,
      title: "Offre E-Book créer et lancer son premier E-Book en moins de 48h + E-Book pour transformer son Instagram en machine de vente",
      description: "Apprenez à mieux gérer votre temps et vos projets pour décupler votre efficacité.",
      price: 20,
      imageUrl: "https://cdn.beacons.ai/user_content/vL46kKUtjWe3s5BfydWNP0JZ3CF3/referenced_images/860bd00f-a9f8-414d-b9fc-b15359eb99c0__store__product-image__7c3197d5-6ee6-480a-a3e8-53fa0dae8017__966b335d-6cf4-472c-96d2-7f1fb9dcad66.webp?t=1755959484564",
      imageHint: "checklist calendar",
    },
    {
      id: 4,
      title: "E-Book pour transformer ton Instagram en machine à vendre sans avoir besoin de montrer sa tête",
      description: "Les secrets pour créer du contenu qui engage et se partage massivement.",
      price: 5,
      imageUrl: "https://cdn.beacons.ai/user_content/vL46kKUtjWe3s5BfydWNP0JZ3CF3/referenced_images/97d4257e-4dca-4f38-8cc5-4aaa659a7026__store__product-image__94f5d3e8-7805-4c72-a578-9c2b5a051933__c9fa1e9c-6d24-4c1a-b52c-0ecd689b2659.webp?t=1755959204709",
      imageHint: "social media",
    },
    {
      id: 5,
      title: "Le Guide de l'Emailing Efficace",
      description: "Construisez une liste email engagée et transformez vos abonnés en clients fidèles.",
      price: 19.99,
      imageUrl: "https://cdn.beacons.ai/user_content/vL46kKUtjWe3s5BfydWNP0JZ3CF3/referenced_images/b508c05e-767d-4351-8c06-c0daf1c3105e__store__product-image__d766eec0-8925-4d99-8a1d-94fa2113f469__b76232ff-2d45-4b2d-9eda-80421b36856a.webp?t=1755869841226",
      imageHint: "email inbox",
    },
  ];
  