# SilverNote Admin Panel

Un panel d'administration fullstack pour gérer les collections MongoDB `notes` et `tags` avec Next.js, Tailwind CSS et shadcn/ui.

## 🚀 Stack Technique

- **Frontend:** Next.js 14 (App Router), Tailwind CSS, Lucide React
- **Backend:** Next.js API Routes, MongoDB
- **Validation:** Zod
- **UI Components:** shadcn/ui avec Radix UI
- **Styling:** Tailwind CSS

## 📋 Fonctionnalités

### Dashboard Notes
- 📝 Tableau avec pagination et recherche par texte (title/content)
- 🔍 Filtrage par `user_id`
- ✏️ Édition des notes avec modal
- 🏷️ Gestion des tags via multi-select
- 🗑️ Suppression de notes

### Dashboard Tags
- 🏷️ Lister tous les tags
- 🎨 Modifier couleur, nom et statut
- ➕ Créer de nouveaux tags
- 🗑️ Supprimer des tags
- 🔄 Interface en grille responsive

### Sécurité & Performance
- ✅ Connexion MongoDB poolée avec cache
- ✅ Création d'indexes automatiques
- ✅ Gestion d'erreur robuste
- ✅ Validation des données avec Zod
- ✅ API routes séparées (GET, PATCH, DELETE, POST)

## 📁 Architecture

```
silvernote-admin/
├── app/
│   ├── api/
│   │   ├── notes/
│   │   │   ├── route.ts           # GET, POST notes
│   │   │   └── [id]/route.ts      # GET, PATCH, DELETE single note
│   │   └── tags/
│   │       ├── route.ts           # GET, POST tags
│   │       └── [id]/route.ts      # GET, PATCH, DELETE single tag
│   ├── admin/
│   │   ├── layout.tsx
│   │   ├── notes/page.tsx         # Dashboard notes
│   │   └── tags/page.tsx          # Dashboard tags
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                   # Home page
├── components/
│   ├── ui/                        # Composants shadcn/ui
│   │   ├── button.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   └── textarea.tsx
│   ├── header.tsx                 # Navigation header
│   ├── note-editor.tsx            # Modal édition note
│   ├── notes-table.tsx            # Table notes avec pagination
│   └── tags-manager.tsx           # Gestionnaire tags
├── lib/
│   ├── mongodb.ts                 # Configuration DB
│   ├── schemas.ts                 # Schémas Zod
│   └── utils.ts                   # Utilitaires (cn)
├── types/
│   └── index.ts                   # Types TypeScript
├── .env.local                     # Configuration locale
├── .env.example                   # Exemple config
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── postcss.config.js
```

## 🔧 Installation

### Prérequis
- Node.js 18+
- MongoDB 5.0+

### Étapes

1. **Cloner le repository**
```bash
cd /home/moi/Documents/GitHub/silvernote_db
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer l'environnement**
```bash
# Copier le fichier example
cp .env.example .env.local

# Modifier avec vos paramètres MongoDB
# MONGODB_URI=mongodb://localhost:27017
# MONGODB_DB=silvernote
```

4. **Lancer le serveur de développement**
```bash
npm run dev
```

L'application est accessible à `http://localhost:3000`

## 📚 API Endpoints

### Notes

```bash
# Récupérer les notes (avec pagination et recherche)
GET /api/notes?page=1&limit=10&search=texte&user_id=user123

# Récupérer une note
GET /api/notes/[id]

# Mettre à jour une note
PATCH /api/notes/[id]
Body: { title, content, tags[], ... }

# Supprimer une note
DELETE /api/notes/[id]
```

### Tags

```bash
# Récupérer les tags
GET /api/tags?user_id=user123

# Créer un tag
POST /api/tags
Body: { uuid, id, name, color, user_id }

# Récupérer un tag
GET /api/tags/[id]

# Mettre à jour un tag
PATCH /api/tags/[id]
Body: { name, color, active }

# Supprimer un tag
DELETE /api/tags/[id]
```

## 🔐 Modèles de Données

### Note
```typescript
{
  _id: ObjectId;
  uuid: string;
  icon: string;
  pinned: boolean;
  title: string;
  content: string;
  date: string;
  user_id: string;
  lastSaveAt?: string;
  tags: number[];
  updated_at?: number;
  content_type?: string;
}
```

### Tag
```typescript
{
  _id: ObjectId;
  uuid: string;
  id: number;
  active: boolean;
  name: string;
  color: string;
  user_id: string;
}
```

## 🎨 Composants Principaux

### NotesTable
Table avec recherche, pagination et actions (Edit/Delete)
```tsx
<NotesTable userId="user123" onEdit={handleEdit} />
```

### NoteEditor
Modal pour éditer/créer une note avec multi-select de tags
```tsx
<NoteEditor
  note={currentNote}
  open={open}
  onOpenChange={setOpen}
  onSave={handleSave}
  availableTags={tags}
/>
```

### TagsManager
Gestionnaire complet pour les tags (CRUD)
```tsx
<TagsManager userId="user123" />
```

## 📝 Schémas de Validation

Tous les schémas sont définis dans `lib/schemas.ts` avec Zod

- `NoteSchema` - Validation complète d'une note
- `NoteUpdateSchema` - Validation partielle pour updates
- `TagSchema` - Validation complète d'un tag
- `TagUpdateSchema` - Validation partielle pour updates
- `PaginationSchema` - Validation des paramètres de pagination

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
npm run build
vercel deploy
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🐛 Troubleshooting

### Erreur de connexion MongoDB
- Vérifier que MongoDB est lancé: `mongod`
- Vérifier `MONGODB_URI` dans `.env.local`
- S'assurer que la base de données existe

### Erreur "Page not found"
- Vérifier que les fichiers sont dans `app/` et non `pages/`
- Redémarrer le serveur avec `npm run dev`

## 📖 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/)
- [Zod Documentation](https://zod.dev/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📄 Licence

MIT

## 👤 Auteur

SilverNote Admin Panel - Projet d'administration Next.js/MongoDB

---

**Besoin d'aide ?** Consultez les fichiers source ou vérifiez la console du navigateur pour les erreurs.
