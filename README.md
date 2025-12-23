# L'Art de la Bijouterie

Site web professionnel pour une bijouterie artisanale avec portfolio, services de réparation et formulaire de contact.

## 🚀 Technologies

- **Next.js 14+** avec App Router
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** pour les animations
- **React Hook Form** + **Zod** pour la validation des formulaires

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

## 📁 Structure du Projet

```
├── app/                    # Pages et routes Next.js
│   ├── api/repair/        # API route pour le formulaire
│   ├── portfolio/         # Page portfolio
│   ├── reparations/       # Page réparations
│   └── a-propos/          # Page à propos
├── components/            # Composants React
├── constants/             # Données (bijoux)
├── public/                # Fichiers statiques
└── middleware.ts          # Sécurité et headers HTTP
```

## 🌐 Déploiement

Le site est prêt pour le déploiement sur Vercel, Netlify ou tout autre hébergeur compatible Next.js.
