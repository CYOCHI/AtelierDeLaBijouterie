export interface Jewel {
  id: string;
  image: string;
  title: string;
  description: string;
  materials: string[];
  stones?: string[];
  category?: string;
}

// Distribution équilibrée des catégories pour les 47 images
const categoryDistribution = [
  "Bagues", "Pendentifs", "Colliers", "Bracelets", "Boucles d'oreilles",
  "Bagues", "Restauration", "Pendentifs", "Bagues", "Sur mesure",
  "Colliers", "Bracelets", "Boucles d'oreilles", "Bagues", "Pendentifs",
  "Colliers", "Bracelets", "Boucles d'oreilles", "Bagues", "Pendentifs",
  "Colliers", "Bracelets", "Boucles d'oreilles", "Bagues", "Pendentifs",
  "Colliers", "Bracelets", "Boucles d'oreilles", "Bagues", "Pendentifs",
  "Colliers", "Bracelets", "Boucles d'oreilles", "Bagues", "Pendentifs",
  "Colliers", "Bracelets", "Boucles d'oreilles", "Bagues", "Pendentifs",
  "Colliers", "Bracelets", "Boucles d'oreilles", "Bagues", "Pendentifs",
  "Colliers", "Bracelets",
];

const titles = [
  "Pendentif papillon en or",
  "Création sur mesure",
  "Bague sertie",
  "Collier en or",
  "Bracelet artisanal",
  "Boucles d'oreilles",
  "Bague ancienne restaurée",
  "Pendentif en or",
  "Bague de fiançailles",
  "Création unique",
];

export const jewels: Jewel[] = [
  {
    id: "1",
    image: "/img/1.jpg",
    title: "Pendentif papillon en or",
    description: "Pendentif papillon minimaliste en or, design élégant et épuré. Chaîne délicate incluse.",
    materials: ["Or jaune 18 carats"],
    category: "Pendentifs",
  },
  {
    id: "2",
    image: "/img/2.jpg",
    title: "Création sur mesure",
    description: "Bijou personnalisé selon vos désirs. Chaque pièce est unique et créée spécialement pour vous.",
    materials: ["Or", "Argent"],
    category: "Sur mesure",
  },
  {
    id: "3",
    image: "/img/3.jpg",
    title: "Bague sertie",
    description: "Bague élégante avec sertissage de pierres précieuses. Un bijou qui allie tradition et modernité.",
    materials: ["Or blanc 18 carats"],
    stones: ["Diamant"],
    category: "Bagues",
  },
  {
    id: "4",
    image: "/img/4.jpg",
    title: "Collier en or",
    description: "Collier raffiné en or jaune, création artisanale unique.",
    materials: ["Or jaune 18 carats"],
    category: "Colliers",
  },
  {
    id: "5",
    image: "/img/5.jpg",
    title: "Bracelet artisanal",
    description: "Bracelet créé à la main avec attention aux détails.",
    materials: ["Or", "Argent"],
    category: "Bracelets",
  },
  {
    id: "6",
    image: "/img/6.jpg",
    title: "Boucles d'oreilles",
    description: "Boucles d'oreilles élégantes, parfaites pour toutes les occasions.",
    materials: ["Or blanc 18 carats"],
    stones: ["Perle"],
    category: "Boucles d'oreilles",
  },
  {
    id: "7",
    image: "/img/7.jpg",
    title: "Bague ancienne restaurée",
    description: "Restauration d'une bague ancienne avec préservation de son authenticité.",
    materials: ["Or jaune"],
    category: "Restauration",
  },
  {
    id: "8",
    image: "/img/8.jpg",
    title: "Pendentif en or",
    description: "Pendentif délicat créé sur mesure.",
    materials: ["Or 18 carats"],
    category: "Pendentifs",
  },
  {
    id: "9",
    image: "/img/9.jpg",
    title: "Bague de fiançailles",
    description: "Bague de fiançailles avec diamant central, symbole d'éternité.",
    materials: ["Or blanc 18 carats"],
    stones: ["Diamant"],
    category: "Bagues",
  },
  {
    id: "10",
    image: "/img/10.jpg",
    title: "Création unique",
    description: "Bijou unique créé selon vos spécifications.",
    materials: ["Or", "Argent"],
    category: "Sur mesure",
  },
  // Images 11-47 avec catégories distribuées équitablement
  ...Array.from({ length: 37 }, (_, i) => {
    const index = i + 11;
    const category = categoryDistribution[i + 10] || "Collection";
    const categoryIndex = i % 5;
    
    // Génération de titres variés selon la catégorie
    let title = `Bijou ${index}`;
    if (category === "Bagues") {
      const bagueTypes = ["Bague en or", "Bague sertie", "Bague classique", "Bague moderne", "Bague vintage"];
      title = bagueTypes[categoryIndex % bagueTypes.length];
    } else if (category === "Pendentifs") {
      const pendentifTypes = ["Pendentif en or", "Pendentif élégant", "Pendentif classique", "Pendentif moderne", "Pendentif unique"];
      title = pendentifTypes[categoryIndex % pendentifTypes.length];
    } else if (category === "Colliers") {
      const collierTypes = ["Collier en or", "Collier raffiné", "Collier classique", "Collier moderne", "Collier unique"];
      title = collierTypes[categoryIndex % collierTypes.length];
    } else if (category === "Bracelets") {
      const braceletTypes = ["Bracelet en or", "Bracelet élégant", "Bracelet classique", "Bracelet moderne", "Bracelet unique"];
      title = braceletTypes[categoryIndex % braceletTypes.length];
    } else if (category === "Boucles d'oreilles") {
      const boucleTypes = ["Boucles d'oreilles", "Boucles élégantes", "Boucles classiques", "Boucles modernes", "Boucles uniques"];
      title = boucleTypes[categoryIndex % boucleTypes.length];
    }
    
    return {
      id: `${index}`,
      image: `/img/${index}.jpg`,
      title: title,
      description: `${title} - Description détaillée du bijou, matériaux utilisés et pierres précieuses. Création artisanale de qualité.`,
      materials: ["Or", "Argent"],
      stones: index % 3 === 0 ? ["Diamant"] : index % 3 === 1 ? ["Saphir"] : undefined,
      category: category,
    };
  }),
];
