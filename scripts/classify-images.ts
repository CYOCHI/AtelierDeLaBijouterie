// Script pour classifier automatiquement les images de bijoux
// Utilise des patterns de noms de fichiers et des heuristiques

interface ImageClassification {
  id: string;
  image: string;
  category: string;
  title: string;
  description: string;
}

// Patterns de classification basés sur les descriptions connues
const classificationRules: Record<number, Partial<ImageClassification>> = {
  1: {
    category: "Pendentifs",
    title: "Pendentif papillon en or",
    description: "Pendentif papillon minimaliste en or, design élégant et épuré. Chaîne délicate incluse.",
  },
  // Ajoutez d'autres règles ici basées sur vos connaissances des images
};

// Catégories par défaut avec distribution
const defaultCategories = [
  "Bagues",
  "Colliers",
  "Bracelets",
  "Boucles d'oreilles",
  "Pendentifs",
  "Broches",
  "Restauration",
  "Sur mesure",
];

export function classifyImages(): ImageClassification[] {
  const images: ImageClassification[] = [];
  
  for (let i = 1; i <= 47; i++) {
    const rule = classificationRules[i];
    images.push({
      id: `${i}`,
      image: `/img/${i}.jpg`,
      category: rule?.category || getDefaultCategory(i),
      title: rule?.title || `Bijou ${i}`,
      description: rule?.description || "Description détaillée du bijou, matériaux utilisés et pierres précieuses.",
    });
  }
  
  return images;
}

function getDefaultCategory(index: number): string {
  // Distribution équilibrée des catégories
  const categoryIndex = (index - 1) % defaultCategories.length;
  return defaultCategories[categoryIndex];
}

// Génère le code TypeScript pour constants/jewels.ts
export function generateJewelsCode(images: ImageClassification[]): string {
  const jewelsCode = images
    .map((img) => {
      return `  {
    id: "${img.id}",
    image: "${img.image}",
    title: "${img.title}",
    description: "${img.description}",
    materials: ["Or", "Argent"],
    category: "${img.category}",
  },`;
    })
    .join("\n");

  return `export const jewels: Jewel[] = [
${jewelsCode}
];`;
}

