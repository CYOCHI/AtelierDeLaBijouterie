# Site Bijouterie - Next.js 14+

Site web professionnel pour une bijouterie artisanale avec portfolio, services de réparation et formulaire de contact.

## 🚀 Technologies

- **Next.js 14+** avec App Router
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** pour les animations
- **React Hook Form** + **Zod** pour la validation des formulaires

## 🎨 Design System "Luxe"

- **Typographie** : Playfair Display (titres) + Inter (corps)
- **Palette** : Off-white (#FAFAFA), Charcoal (#333333), Gold (#D4AF37)
- **Animations** : Transitions fluides avec Framer Motion

## 📁 Structure du Projet

```
├── app/
│   ├── api/repair/          # API route pour le formulaire
│   ├── portfolio/           # Page portfolio avec galerie
│   ├── reparations/         # Page réparations & SEO local
│   ├── globals.css          # Styles globaux
│   ├── layout.tsx           # Layout principal avec métadonnées
│   └── page.tsx             # Page d'accueil
├── components/
│   ├── Header.tsx           # Navigation
│   ├── Footer.tsx           # Pied de page
│   └── RepairForm.tsx       # Formulaire de contact avancé
├── constants/
│   └── jewels.ts            # Données des bijoux (à personnaliser)
├── middleware.ts            # Sécurité et headers HTTP
└── img/                     # Images des bijoux
```

## 🛠️ Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Démarrer le serveur de production
npm start
```

## ✨ Fonctionnalités

### Étape 1 : Design System ✅
- Typographie élégante (Playfair Display + Inter)
- Palette de couleurs luxueuse
- Animations fluides avec Framer Motion
- Accessibilité (focus visible, contrastes WCAG AA)

### Étape 2 : Portfolio ✅
- Galerie Masonry (type Pinterest)
- Lightbox avec descriptions détaillées
- Optimisation d'images (Next/Image, WebP, lazy loading)
- Fichier `constants/jewels.ts` pour gérer les bijoux

### Étape 3 : Réparations & SEO ✅
- Page optimisée SEO local (Montpellier, Hérault 34, Béziers)
- Formulaire de contact avec validation
- Upload d'images
- Protection contre les soumissions multiples

### Étape 4 : Sécurité ✅
- Middleware avec headers de sécurité (CSP, HSTS, etc.)
- Protection CSRF
- Rate limiting
- Métadonnées OpenGraph et robots

## 📝 Personnalisation

### Ajouter des bijoux au portfolio

Éditez `constants/jewels.ts` :

```typescript
export const jewels: Jewel[] = [
  {
    id: "1",
    image: "/img/votre-image.jpg",
    title: "Nom du bijou",
    description: "Description détaillée",
    materials: ["Or 18 carats", "Argent"],
    stones: ["Diamant", "Saphir"],
    category: "Bagues",
  },
  // ...
];
```

## 🔒 Sécurité

- Headers de sécurité configurés dans `middleware.ts`
- Validation des formulaires côté client et serveur
- Protection CSRF
- Rate limiting sur l'API

## 📱 Responsive

Le site est entièrement responsive et optimisé pour mobile, tablette et desktop.

## 🌐 SEO

- Métadonnées optimisées
- Balises OpenGraph pour les réseaux sociaux
- Structure HTML5 sémantique
- Optimisation pour le SEO local (Hérault 34)

## 📄 Licence

Propriétaire - Tous droits réservés

