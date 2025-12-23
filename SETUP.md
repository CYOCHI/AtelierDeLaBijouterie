# Instructions de Configuration

## Déplacement des Images

Pour que les images soient accessibles sur le site, vous devez déplacer le contenu du dossier `img/` vers `public/img/`.

### Sur Windows (PowerShell)
```powershell
# Créer le dossier public/img s'il n'existe pas
New-Item -ItemType Directory -Force -Path "public\img"

# Déplacer toutes les images
Move-Item -Path "img\*.jpg" -Destination "public\img\"
```

### Sur Mac/Linux
```bash
# Créer le dossier public/img s'il n'existe pas
mkdir -p public/img

# Déplacer toutes les images
mv img/*.jpg public/img/
```

## Personnalisation des Bijoux

Éditez le fichier `constants/jewels.ts` pour personnaliser les descriptions, matériaux et catégories de vos bijoux.

## Configuration de l'API Email

Le formulaire de contact nécessite une configuration pour envoyer les emails. Vous pouvez :

1. Utiliser un service comme SendGrid, Resend, ou Nodemailer
2. Modifier `app/api/repair/route.ts` pour intégrer votre service d'email
3. Configurer les variables d'environnement dans un fichier `.env.local`

Exemple avec Resend :
```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// Dans la fonction POST
await resend.emails.send({
  from: 'contact@votresite.com',
  to: 'votre-email@example.com',
  subject: 'Nouvelle demande de réparation',
  html: `...`,
});
```

## Variables d'Environnement

Créez un fichier `.env.local` à la racine du projet :

```env
# Exemple avec Resend
RESEND_API_KEY=your_api_key_here

# Ou avec Nodemailer
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASS=your_password
```

