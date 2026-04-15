# University Portal - Portail Universitaire

Une application web universitaire complète avec Next.js, Tailwind CSS et MySQL.

## 🎯 Fonctionnalités

### Frontend Public
- Page d'accueil avec actualités, événements et formations
- Section Actualités
- Section Événements  
- Section Formations
- Page À propos
- Page Contact avec formulaire
- Multilingue (Français, Arabe, Anglais)

### Backend Administration
- Tableau de bord admin
- Gestion des actualités
- Gestion des événements
- Gestion des formations
- Authentification sécurisée

## 🛠️ Technologies

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Base de données**: MySQL
- **Internationalisation**: next-intl
- **Authentification**: JWT + bcrypt

## 📁 Structure du projet

```
university-portal/
├── app/
│   ├── [locale]/
│   │   ├── (public)/          # Pages publiques
│   │   ├── (admin)/           # Pages administration
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── api/                   # API routes
│   └── page.tsx
├── components/
│   ├── ui/                    # Composants UI
│   ├── public/                # Composants publics
│   └── admin/                 # Composants admin
├── lib/
│   ├── i18n/                  # Configuration i18n
│   ├── db/                    # Configuration DB
│   └── auth/                  # Authentification
├── messages/                  # Fichiers de traduction
└── middleware.ts
```

## 🚀 Installation

1. **Installer les dépendances**
```bash
npm install
```

2. **Configurer l'environnement**
```bash
cp .env.example .env.local
```

3. **Configurer la base de données**
- Modifier `.env.local` avec vos identifiants MySQL
- Exécuter le script SQL: `lib/db/schema.sql`

4. **Lancer le serveur de développement**
```bash
npm run dev
```

L'application sera disponible sur http://localhost:3000

## 🌐 Langues supportées

- 🇫🇷 Français (fr)
- 🇸🇦 Arabe (ar)
- 🇬🇧 Anglais (en)

## 👤 Compte Admin par défaut

- Email: admin@university.com
- Mot de passe: admin123

⚠️ **Important**: Changez ce mot de passe en production!

## 📝 Scripts disponibles

- `npm run dev` - Serveur de développement
- `npm run build` - Build de production
- `npm run start` - Serveur de production
- `npm run lint` - Linting

## 📄 License

MIT
