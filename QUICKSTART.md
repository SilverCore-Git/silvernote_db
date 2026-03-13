# ⚡ Quick Start - SilverNote Admin

## 🚀 Démarrage rapide en 5 minutes

### Prérequis
- Node.js 18+
- MongoDB local OU Docker

### Option 1: Développement Local (Rapide)

```bash
# 1️⃣ Installer les dépendances
npm install

# 2️⃣ Lancer MongoDB (dans un autre terminal)
mongod
# OU avec Homebrew
brew services start mongodb-community

# 3️⃣ Démarrer le serveur
npm run dev

# 4️⃣ Accéder à l'app
# Ouvrir: http://localhost:3000
```

### Option 2: Docker (Recommandé)

```bash
# 1️⃣ Lancer tous les services
docker-compose up -d

# 2️⃣ Accéder à l'app
# Ouvrir: http://localhost:3000

# 3️⃣ Arrêter les services
docker-compose down
```

---

## 📊 Charger des données de test

```bash
# Avec mongosh
mongosh < data.js

# Ou avec docker
docker exec silvernote_mongodb mongosh < data.js
```

L'app aura alors:
- ✅ 4 notes de démonstration
- ✅ 3 tags pré-configurés
- ✅ Utilisateur: `user-demo`

---

## 🎯 Premiers pas

### 1. **Dashboard Notes** - http://localhost:3000/admin/notes
- Voir les notes de démonstration
- Cliquer "Edit" pour modifier une note
- Cliquer "Delete" pour supprimer
- Utiliser la recherche "Search notes..."

### 2. **Dashboard Tags** - http://localhost:3000/admin/tags
- Voir les 3 tags de démonstration
- Cliquer "Edit" pour changer couleur/nom
- Cliquer "New Tag" pour en ajouter
- Cliquer "Delete" pour supprimer

### 3. **API Direct** - Tester les endpoints

```bash
# Récupérer les notes
curl http://localhost:3000/api/notes

# Récupérer les tags
curl http://localhost:3000/api/tags

# Créer un tag
curl -X POST http://localhost:3000/api/tags \
  -H "Content-Type: application/json" \
  -d '{
    "uuid": "my-tag",
    "id": 10,
    "name": "MyTag",
    "color": "#ff0000",
    "user_id": "user-demo"
  }'
```

---

## 📁 Fichiers Importants

```
├── app/
│   ├── api/notes/       ← API endpoints pour les notes
│   ├── api/tags/        ← API endpoints pour les tags
│   ├── admin/           ← Pages admin
│   └── page.tsx         ← Page d'accueil
├── components/
│   ├── notes-table.tsx  ← Tableau des notes
│   ├── tags-manager.tsx ← Gestionnaire tags
│   └── note-editor.tsx  ← Modal édition
├── lib/
│   ├── mongodb.ts       ← Connexion BD
│   └── schemas.ts       ← Validation Zod
└── types/index.ts       ← Types TypeScript
```

---

## 🔗 Navigation

| Page | URL | Description |
|------|-----|-------------|
| Accueil | / | Page d'accueil avec liens |
| Notes | /admin/notes | Dashboard des notes |
| Tags | /admin/tags | Gestionnaire tags |

---

## 🐛 Problèmes courants

### ❌ "Cannot connect to MongoDB"
```bash
# Vérifier MongoDB est lancé
mongosh admin

# Ou redémarrer
sudo systemctl restart mongod
```

### ❌ "Port 3000 already in use"
```bash
# Utiliser un autre port
PORT=3001 npm run dev
```

### ❌ "Tables/Components not showing"
```bash
# Vider le cache
rm -rf .next
npm run dev
```

### ❌ "Modules not found"
```bash
# Réinstaller
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Documentation Complète

- [README.md](./README.md) - Overview complet
- [INSTALLATION.md](./INSTALLATION.md) - Guide installation détaillé
- [API_GUIDE.md](./API_GUIDE.md) - Documentation API complète
- [CONFIG.md](./CONFIG.md) - Configuration environnements

---

## 💡 Tips & Tricks

### Accès Direct MongoDB
```bash
# Voir les notes
mongosh silvernote
> db.notes.find().pretty()

# Voir les tags
> db.tags.find().pretty()

# Importer des données
> mongosh silvernote < data.js
```

### Build Production
```bash
npm run build
npm start
# Accéder à: http://localhost:3000
```

### Debugger
```bash
# Avec Node inspector
node --inspect node_modules/.bin/next dev

# Chrome DevTools: chrome://inspect
```

### Voir les logs
```bash
# Terminal avec timestamps
npm run dev 2>&1 | tee app.log

# Ou filtrer les logs
npm run dev | grep "api"
```

---

## 🎉 Vous êtes prêt!

Commencez par explorer:
1. ✅ Consulter les **notes de démonstration**
2. ✅ Créer un **nouveau tag**
3. ✅ **Éditer une note** et ajouter des tags
4. ✅ Tester l'**API** avec curl/Postman

---

**Questions?** → Consultez [API_GUIDE.md](./API_GUIDE.md) pour les endpoints
**Installation?** → Consultez [INSTALLATION.md](./INSTALLATION.md) pour les détails
**Config?** → Consultez [CONFIG.md](./CONFIG.md) pour les environnements

---

Bon développement! 🚀
