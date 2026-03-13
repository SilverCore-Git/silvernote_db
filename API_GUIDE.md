# 📖 Guide d'Utilisation - API et Composants

## 🔌 API REST Endpoints

### Notes API

#### GET /api/notes - Récupérer les notes
**Query Parameters:**
- `page` (number): Numéro de page (défaut: 1)
- `limit` (number): Nombre d'éléments par page (défaut: 10, max: 100)
- `search` (string): Texte à rechercher dans title et content
- `user_id` (string): Filtrer par user_id

**Exemple:**
```bash
curl "http://localhost:3000/api/notes?page=1&limit=10&user_id=user-123&search=important"
```

**Réponse:**
```json
{
  "success": true,
  "data": {
    "notes": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "uuid": "note-001",
        "title": "My Important Note",
        "content": "Note content here...",
        "user_id": "user-123",
        "tags": [1, 2],
        "date": "2024-01-15T10:00:00Z",
        "pinned": true
      }
    ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "pages": 3
    }
  }
}
```

---

#### GET /api/notes/[id] - Récupérer une note
**Paramètres:**
- `id` (string): UUID ou ObjectId de la note

**Exemple:**
```bash
curl http://localhost:3000/api/notes/note-001
# ou
curl http://localhost:3000/api/notes/507f1f77bcf86cd799439011
```

**Réponse:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "uuid": "note-001",
    "title": "My Note",
    "content": "Content...",
    "user_id": "user-123",
    "tags": [1, 2],
    "date": "2024-01-15T10:00:00Z"
  }
}
```

---

#### PATCH /api/notes/[id] - Mettre à jour une note
**Body:**
```json
{
  "title": "Updated Title",
  "content": "Updated content...",
  "tags": [1, 3],
  "pinned": true
}
```

**Exemple:**
```bash
curl -X PATCH http://localhost:3000/api/notes/note-001 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "content": "New content",
    "tags": [1, 2, 3]
  }'
```

**Réponse:**
```json
{
  "success": true,
  "message": "Note updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Updated Title",
    "lastSaveAt": "2024-01-25T14:30:00Z"
  }
}
```

---

#### DELETE /api/notes/[id] - Supprimer une note
**Exemple:**
```bash
curl -X DELETE http://localhost:3000/api/notes/note-001
```

**Réponse:**
```json
{
  "success": true,
  "message": "Note deleted successfully"
}
```

---

### Tags API

#### GET /api/tags - Récupérer les tags
**Query Parameters:**
- `user_id` (string): Filtrer par user_id

**Exemple:**
```bash
curl "http://localhost:3000/api/tags?user_id=user-123"
```

**Réponse:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "uuid": "tag-001",
      "id": 1,
      "name": "Important",
      "color": "#ef4444",
      "active": true,
      "user_id": "user-123"
    }
  ]
}
```

---

#### POST /api/tags - Créer un tag
**Body:**
```json
{
  "uuid": "tag-new",
  "id": 10,
  "name": "New Tag",
  "color": "#8b5cf6",
  "user_id": "user-123"
}
```

**Exemple:**
```bash
curl -X POST http://localhost:3000/api/tags \
  -H "Content-Type: application/json" \
  -d '{
    "uuid": "tag-001",
    "id": 1,
    "name": "Important",
    "color": "#ef4444",
    "user_id": "user-123"
  }'
```

**Réponse:**
```json
{
  "success": true,
  "message": "Tag created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "uuid": "tag-001",
    "id": 1,
    "name": "Important"
  }
}
```

---

#### GET /api/tags/[id] - Récupérer un tag
**Paramètres:**
- `id` (string): UUID ou ObjectId du tag

**Exemple:**
```bash
curl http://localhost:3000/api/tags/tag-001
```

---

#### PATCH /api/tags/[id] - Mettre à jour un tag
**Body:**
```json
{
  "name": "Updated Name",
  "color": "#10b981",
  "active": true
}
```

**Exemple:**
```bash
curl -X PATCH http://localhost:3000/api/tags/tag-001 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Very Important",
    "color": "#dc2626"
  }'
```

---

#### DELETE /api/tags/[id] - Supprimer un tag
**Exemple:**
```bash
curl -X DELETE http://localhost:3000/api/tags/tag-001
```

---

## 🎨 Composants React

### NotesTable
Affiche une table de notes avec recherche et pagination.

```tsx
import NotesTable from '@/components/notes-table';

<NotesTable 
  userId="user-123"
  onEdit={(note) => console.log(note)}
/>
```

**Props:**
- `userId?` (string): Filtrer par user_id
- `onEdit` (function): Callback quand on clique sur "Edit"

---

### NoteEditor
Modal pour créer/éditer une note.

```tsx
import NoteEditor from '@/components/note-editor';

<NoteEditor
  note={selectedNote}
  open={isOpen}
  onOpenChange={setIsOpen}
  onSave={async (note) => {
    // Envoyer à l'API
  }}
  availableTags={tags}
/>
```

**Props:**
- `note` (Note | null): Note à éditer, null pour create
- `open` (boolean): Ouvert/fermé
- `onOpenChange` (function): Callback pour fermer
- `onSave` (function): Callback pour sauvegarder
- `availableTags` (Tag[]): Tags disponibles

---

### TagsManager
Gestionnaire complet pour CRUD des tags.

```tsx
import TagsManager from '@/components/tags-manager';

<TagsManager userId="user-123" />
```

**Props:**
- `userId?` (string): Filtrer par user_id

---

### Header
Navigation principale.

```tsx
import Header from '@/components/header';

<Header />
```

Navigation automatique vers:
- `/admin/notes` - Dashboard notes
- `/admin/tags` - Dashboard tags

---

## 🔍 Foire Aux Questions

### Comment rechercher une note?
Utilisez le champ "Search notes..." dans le dashboard Notes. La recherche fonctionne sur le titre et le contenu.

### Comment filtrer par utilisateur?
Entrez l'user_id dans le champ "Filter by User ID" pour voir uniquement les notes de cet utilisateur.

### Comment ajouter des tags à une note?
Lors de l'édition (via le bouton Edit), cochez les tags dans la section "Tags".

### Comment créer un profil utilisateur?
Actuellement, l'application filtre par `user_id` existant. Créez d'abord une note ou un tag avec un nouvel user_id.

### Puis-je exporter les données?
Utilisez MongoDB CLI ou MongoDB Compass pour exporter les données au format JSON.

---

## 🧪 Tests avec Postman

### Collection Postman
Créez une nouvelle collection avec les variables:
```
{{base_url}} = http://localhost:3000
{{user_id}} = user-123
```

### Requête GET Notes
```
GET {{base_url}}/api/notes?user_id={{user_id}}&page=1&limit=10
```

### Requête POST Note
```
POST {{base_url}}/api/notes
Content-Type: application/json

{
  "uuid": "note-test-1",
  "title": "Test Note",
  "content": "Test content",
  "user_id": "{{user_id}}",
  "tags": [],
  "date": "2024-01-25T10:00:00Z",
  "icon": "📝",
  "pinned": false
}
```

---

## 🚨 Codes d'Erreur

| Code | Signification |
|------|---------------|
| 200 | Succès |
| 201 | Créé avec succès |
| 400 | Données invalides (erreur de validation) |
| 404 | Ressource non trouvée |
| 500 | Erreur serveur |

---

## 💡 Conseils

1. **Toujours inclure user_id** pour filtrer les données
2. **Utiliser les UUID** pour plus de robustesse que les ObjectId
3. **Valider les données** côté client avec Zod
4. **Utiliser la pagination** pour les gros datasets
5. **Indexer les champs** fréquemment interrogés

---

Pour plus d'informations, consultez:
- [README.md](./README.md)
- [INSTALLATION.md](./INSTALLATION.md)
