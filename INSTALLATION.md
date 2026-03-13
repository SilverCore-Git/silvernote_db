# 🚀 Guide d'Installation - SilverNote Admin Panel

## Option 1: Installation Locale (Développement)

### Prérequis
- **Node.js** 18+ ([Télécharger](https://nodejs.org/))
- **MongoDB** Community Edition ([Télécharger](https://www.mongodb.com/try/download/community))
- **Git** ([Télécharger](https://git-scm.com/))

### Étapes d'installation

#### 1. Cloner le repository
```bash
cd /home/moi/Documents/GitHub/silvernote_db
git clone . .
```

#### 2. Installer les dépendances
```bash
npm install
```

#### 3. Configurer MongoDB

**Démarrer MongoDB** (selon votre OS):

**Linux/macOS:**
```bash
brew services start mongodb-community
# ou
mongod
```

**Windows:**
```powershell
# Service MongoDB
net start MongoDB
# ou lancer mongod.exe directement
```

Vérifier la connexion:
```bash
mongosh
# Devrait afficher une connexion réussie
```

#### 4. Configurer les variables d'environnement

Copier le fichier example:
```bash
cp .env.example .env.local
```

Éditer `.env.local` (si nécessaire):
```env
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=silvernote
NEXT_PUBLIC_API_URL=http://localhost:3000
```

#### 5. Lancer le serveur de développement
```bash
npm run dev
```

Accéder à: **http://localhost:3000**

#### 6. (Optionnel) Créer des données de test

Ouvrir MongoDB Compass ou mongosh et importer des données:
```javascript
use silvernote

db.tags.insertMany([
  {
    uuid: "tag-1",
    id: 1,
    active: true,
    name: "Important",
    color: "#ef4444",
    user_id: "user-1",
    createdAt: new Date()
  },
  {
    uuid: "tag-2",
    id: 2,
    active: true,
    name: "Work",
    color: "#3b82f6",
    user_id: "user-1",
    createdAt: new Date()
  }
])

db.notes.insertMany([
  {
    uuid: "note-1",
    icon: "📝",
    pinned: false,
    title: "First Note",
    content: "This is my first note",
    date: new Date().toISOString(),
    user_id: "user-1",
    tags: [1, 2],
    lastSaveAt: new Date().toISOString()
  }
])
```

---

## Option 2: Installation avec Docker (Recommandé)

### Prérequis
- **Docker** ([Télécharger](https://www.docker.com/products/docker-desktop))
- **Docker Compose** (inclus avec Docker Desktop)

### Étapes

#### 1. Cloner le repository
```bash
cd /home/moi/Documents/GitHub/silvernote_db
```

#### 2. Lancer les conteneurs
```bash
docker-compose up -d
```

Ou en mode watch:
```bash
docker-compose up
```

L'application est accessible à: **http://localhost:3000**

MongoDB est accessible à: **mongodb://root:password@localhost:27017**

#### 3. Arrêter les conteneurs
```bash
docker-compose down
```

#### 4. Voir les logs
```bash
docker-compose logs -f app
docker-compose logs -f mongodb
```

---

## Option 3: Build de Production

### Étapes

#### 1. Build
```bash
npm run build
```

#### 2. Lancer le serveur
```bash
npm start
```

Accessible à: **http://localhost:3000**

---

## 🔍 Vérification de l'Installation

### Endpoints à tester

```bash
# Test 1: Récupérer les notes
curl http://localhost:3000/api/notes

# Test 2: Récupérer les tags
curl http://localhost:3000/api/tags

# Test 3: Créer un tag
curl -X POST http://localhost:3000/api/tags \
  -H "Content-Type: application/json" \
  -d '{
    "uuid": "test-tag",
    "id": 99,
    "active": true,
    "name": "Test",
    "color": "#000000",
    "user_id": "user-1"
  }'
```

---

## 🐛 Troubleshooting

### MongoDB ne démarre pas
```bash
# Vérifier le statut
sudo systemctl status mongod

# Redémarrer
sudo systemctl restart mongod

# Logs
tail -f /var/log/mongodb/mongod.log
```

### Port 3000 déjà utilisé
```bash
# Trouver le process
lsof -i :3000

# Tuer le process
kill -9 <PID>

# Ou utiliser un port différent
PORT=3001 npm run dev
```

### Port 27017 (MongoDB) déjà utilisé
```bash
# Lancer sur un autre port
mongod --port 27018
```

### Erreur modules manquants
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
```

### Erreur TypeScript
```bash
# Générer les types Next.js
npm run build

# Ou vérifier les types
npx tsc --noEmit
```

---

## 📊 Monitoring

### Vérifier MongoDB
```javascript
mongosh
> show dbs
> use silvernote
> db.notes.find()
> db.tags.find()
```

### Vérifier les indexes
```javascript
db.notes.getIndexes()
db.tags.getIndexes()
```

### Statistiques
```javascript
db.notes.stats()
db.tags.stats()
```

---

## 🔐 Sécurité (Production)

### Variables d'environnement sensibles
```bash
# Ne JAMAIS committer .env.local
echo ".env.local" >> .gitignore
```

### MongoDB Atlas (Recommandé pour production)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/silvernote
```

---

## 📚 Documentation Additionnelle

- [Next.js Setup](https://nextjs.org/docs)
- [MongoDB Connection String](https://www.mongodb.com/docs/manual/reference/connection-string/)
- [Zod Validation](https://zod.dev/)

---

**Besoin d'aide?** Consultez les logs ou vérifiez que tous les services sont lancés!
