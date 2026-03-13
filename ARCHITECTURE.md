# 🏗️ Architecture - SilverNote Admin

## Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────┐
│                     Next.js App Router                       │
├────────────────────────────────────────────────────────────┤
│ Frontend (React Components)                                  │
│  ├── Header (Navigation)                                    │
│  ├── /admin/notes (Dashboard Notes)                         │
│  │   ├── NotesTable (Tableau + Pagination)                 │
│  │   └── NoteEditor (Modal d'édition)                      │
│  └── /admin/tags (Dashboard Tags)                           │
│      └── TagsManager (CRUD Tags)                           │
├────────────────────────────────────────────────────────────┤
│ API Layer (Next.js API Routes)                             │
│  ├── GET    /api/notes      - Récupérer notes             │
│  ├── PATCH  /api/notes/:id  - Modifier note              │
│  ├── DELETE /api/notes/:id  - Supprimer note             │
│  ├── GET    /api/tags       - Récupérer tags             │
│  ├── POST   /api/tags       - Créer tag                  │
│  ├── PATCH  /api/tags/:id   - Modifier tag               │
│  └── DELETE /api/tags/:id   - Supprimer tag              │
├────────────────────────────────────────────────────────────┤
│ Data Layer                                                   │
│  ├── lib/mongodb.ts   - Connexion & pooling               │
│  ├── lib/schemas.ts   - Validation Zod                     │
│  └── types/index.ts   - TypeScript interfaces              │
├────────────────────────────────────────────────────────────┤
│ Database (MongoDB)                                           │
│  ├── Collection: notes                                       │
│  └── Collection: tags                                        │
└─────────────────────────────────────────────────────────────┘
```

## 📁 Structure du Projet

```
silvernote-admin/
├── app/                       # Next.js App Router
│   ├── api/
│   │   ├── notes/
│   │   │   ├── route.ts       # GET notes, créer note
│   │   │   └── [id]/route.ts  # GET/PATCH/DELETE single
│   │   └── tags/
│   │       ├── route.ts       # GET tags, créer tag
│   │       └── [id]/route.ts  # GET/PATCH/DELETE single
│   ├── admin/
│   │   ├── layout.tsx         # Layout pour /admin/*
│   │   ├── notes/
│   │   │   └── page.tsx       # Dashboard Notes
│   │   └── tags/
│   │       └── page.tsx       # Dashboard Tags
│   ├── globals.css            # Styles globaux Tailwind
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
│
├── components/                # Composants React réutilisables
│   ├── ui/                    # Composants shadcn/ui
│   │   ├── button.tsx         # Button avec variantes
│   │   ├── dialog.tsx         # Modal Radix UI
│   │   ├── input.tsx          # Input field
│   │   ├── label.tsx          # Label pour forms
│   │   ├── select.tsx         # Select dropdown
│   │   └── textarea.tsx       # Textarea field
│   ├── header.tsx             # Navigation header
│   ├── note-editor.tsx        # Modal pour éditer notes
│   ├── notes-table.tsx        # Table notes avec pagination
│   └── tags-manager.tsx       # Gestionnaire CRUD tags
│
├── lib/                       # Utilitaires & configuration
│   ├── mongodb.ts             # Connexion DB & pooling
│   ├── schemas.ts             # Schémas de validation Zod
│   └── utils.ts               # Utilitaires (cn fn)
│
├── types/
│   └── index.ts               # Types TypeScript partagés
│
├── public/                    # Assets statiques
│ 
├── Configuration Files:
│   ├── tailwind.config.ts     # Configuration Tailwind
│   ├── tsconfig.json          # Configuration TypeScript
│   ├── next.config.js         # Configuration Next.js
│   ├── postcss.config.js      # Configuration PostCSS
│   ├── package.json           # Dépendances & scripts
│
├── Documentation:
│   ├── README.md              # Vue d'ensemble
│   ├── QUICKSTART.md          # Démarrage rapide
│   ├── INSTALLATION.md        # Installation détaillée
│   ├── API_GUIDE.md           # Documentation API
│   ├── CONFIG.md              # Configuration environnements
│   ├── ARCHITECTURE.md        # Ce fichier
│
├── Database:
│   ├── data.js                # Données de test
│   ├── seed.js                # Alternative données
│
├── Docker:
│   ├── Dockerfile             # Image Docker
│   ├── docker-compose.yml     # Service MongoDB + App
│   └── .dockerignore          # Fichiers à ignorer
│
├── GIT:
│   ├── .gitignore             # Fichiers à ignorer
│   └── .env.example           # Template variables
```

## 🔄 Flux de Données

### Créer/Modifier une Note

```
User clique "Edit"
        ↓
NotesTable.tsx → handleEditNote()
        ↓
NoteEditor modal s'ouvre
        ↓
User modifie les champs
        ↓
User clique "Save"
        ↓
NoteEditor → PATCH /api/notes/[id]
        ↓
API route → lib/schemas.ts (validation)
        ↓
lib/mongodb.ts → DB update
        ↓
Response 200 OK
        ↓
Modal ferme, table se rafraîchît
```

### Récupérer les Notes

```
Page /admin/notes se charge
        ↓
useEffect() → fetch /api/notes
        ↓
API route → lib/mongodb.ts
        ↓
Query DB avec filtres
        ↓
Retourner JSON avec pagination
        ↓
NotesTable affiche les résultats
```

## 🔌 API Endpoints

### Routes Notes
```
GET    /api/notes              - Liste (avec pagination, search)
GET    /api/notes/[id]         - Détail
PATCH  /api/notes/[id]         - Modifier
DELETE /api/notes/[id]         - Supprimer
```

### Routes Tags
```
GET    /api/tags               - Liste
POST   /api/tags               - Créer
GET    /api/tags/[id]          - Détail
PATCH  /api/tags/[id]          - Modifier
DELETE /api/tags/[id]          - Supprimer
```

## 🗄️ Modèle de Données

### Note
```typescript
{
  _id: ObjectId                // MongoDB ID
  uuid: string                 // Unique ID
  title: string                // Titre
  content: string              // Contenu
  user_id: string              // Utilisateur
  tags: number[]               // IDs de tags
  date: string                 // Date création
  lastSaveAt?: string          // Dernier save
  icon?: string                // Emoji
  pinned: boolean              // Épinglée?
  content_type?: string        // Format contenu
  updated_at?: number          // Timestamp
}
```

### Tag  
```typescript
{
  _id: ObjectId                // MongoDB ID
  uuid: string                 // Unique ID
  id: number                   // Tag ID
  name: string                 // Nom
  color: string                // Couleur hex
  active: boolean              // Actif?
  user_id: string              // Utilisateur
  createdAt: Date              // Date création
}
```

## 🧬 Validation (Zod)

```
User Input
        ↓
Component → form submission
        ↓
Schéma Zod validé
        ↓
Si invalide → afficher erreur
Si valide → envoyer API
        ↓
API → Zod re-valide
        ↓
Si valide → DB update
Si invalide → erreur 500
```

## 💾 MongoDB Indexes

```javascript
// Notes collection
{ user_id: 1 }                    // Filtre par user
{ title: "text", content: "text" } // Recherche texte
{ uuid: 1 }                        // Lookup par UUID
{ date: -1 }                       // Tri par date

// Tags collection
{ user_id: 1 }                    // Filtre par user
{ uuid: 1 }                        // Lookup par UUID
{ id: 1 }                          // Lookup par ID
```

## 🎨 Composants (Component Tree)

```
RootLayout
├── Header
│   ├── Logo
│   ├── Nav Links
│   └── Settings button
│
├── /admin/notes
│   └── NotesPage
│       ├── Page Title
│       ├── Filter Controls
│       ├── NotesTable
│       │   ├── Search Input
│       │   ├── Data Table
│       │   │   ├── Header Row
│       │   │   └── Data Rows
│       │   └── Pagination
│       └── NoteEditor (Modal)
│           ├── Dialog
│           │   ├── Title
│           │   ├── Form
│           │   │   ├── Input title
│           │   │   ├── Textarea content
│           │   │   └── Tag Selection
│           │   └── Buttons
│
├── /admin/tags
│   └── TagsPage
│       ├── Page Title
│       ├── Filter Controls
│       └── TagsManager
│           ├── New Tag Button
│           ├── Tag Grid
│           │   └── Tag Card (x n)
│           │       ├── Name + Color
│           │       ├── Status
│           │       └── Edit/Delete buttons
│           └── TagEditor (Modal)
```

## 🔐 Sécurité

### Validations
- ✅ Zod validation côté front ET backend
- ✅ ObjectId validation pour les requêtes
- ✅ User filtering par user_id

### Bonnes Pratiques
- ✅ Connexion poolée MongoDB
- ✅ Pas d'exposition de credentials
- ✅ Types TypeScript stricts
- ✅ Error handling complet

### À Implémenter
- 🔒 Authentification (JWT/Session)
- 🔒 Rate limiting
- 🔒 CORS configuration
- 🔒 Input sanitization

## 📊 Performance

### Optimisations Actuelles
- ✅ Pagination (max 100 items)
- ✅ Text search indexes
- ✅ MongoDB connection pooling
- ✅ Component memoization possible

### À Implémenter
- 💨 Query caching
- 💨 Lazy loading des données
- 💨 Image optimization
- 💨 Database query optimization

## 🚀 Déploiement

### Development
```bash
npm run dev              # Hot reload activé
mongod                   # MongoDB local
```

### Production
```bash
npm run build            # Build optimisé
npm start                # Production server
MONGODB_URI=...          # Connection string
```

### Docker
```bash
docker-compose up -d     # All services
docker-compose down      # Cleanup
```

## 📚 Stack Technologies

| Couche | Technologie |
|--------|--------------|
| Frontend | Next.js 14, React 18, Tailwind CSS |
| API | Next.js API Routes |
| Database | MongoDB |
| Validation | Zod |
| UI Components | shadcn/ui, Radix UI |
| Icons | Lucide React |
| Styling | Tailwind CSS |
| Language | TypeScript |

## 🔄 Flux de Développement

### Ajouter une nouvelle feature

1. **Créer composant React**
   ```tsx
   // components/my-feature.tsx
   export default function MyFeature() { ... }
   ```

2. **Ajouter schéma Zod**
   ```ts
   // lib/schemas.ts
   export const MyFeatureSchema = z.object({ ... })
   ```

3. **Créer API routes**
   ```ts
   // app/api/my-feature/route.ts
   export async function GET() { ... }
   ```

4. **Intégrer dans page**
   ```tsx
   // app/admin/feature/page.tsx
   import MyFeature from '@/components/my-feature'
   ```

5. **Tester & Documenter**

---

**Questions sur l'architecture?** → Consultez les fichiers source ou posez une question!
