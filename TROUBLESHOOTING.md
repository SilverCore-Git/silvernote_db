# 🔧 Troubleshooting - SilverNote Admin

## 🚨 Problèmes Courants et Solutions

### 1. ❌ "Cannot connect to MongoDB"

#### Symptômes
- Erreur: `connect ECONNREFUSED 127.0.0.1:27017`
- Page blanche ou erreur 500

#### Solutions

**Option A: MongoDB n'est pas lancé**
```bash
# Vérifier si MongoDB est lancé
mongosh

# Si ça ne marche pas, lancer MongoDB
mongod

# Ou avec Homebrew (macOS)
brew services start mongodb-community

# Ou avec systemctl (Linux)
sudo systemctl start mongod

# Vérifier le statut
sudo systemctl status mongod
```

**Option B: Vérifier la connection string**
```bash
# Vérifier .env.local
cat .env.local | grep MONGODB_URI

# Doit être: mongodb://localhost:27017
# Ou: mongodb+srv://username:password@cluster.mongodb.net
```

**Option C: MongoDB sur un autre port**
```bash
# Vérifier le port dans .env.local
# Lancer mongod sur un port spécifique
mongod --port 27017

# Si en utilisant Docker Compose, vérifier ports mappés
docker-compose ps
```

---

### 2. ❌ "Port 3000 already in use"

#### Symptômes
- Erreur: `listen EADDRINUSE: address already in use :::3000`
- Impossible de lancer l'app

#### Solutions

**Option A: Tuer le process**
```bash
# Trouver quel process utilise le port 3000
lsof -i :3000

# Linux/macOS: Tuer le process
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Option B: Utiliser un autre port**
```bash
# Linux/macOS
PORT=3001 npm run dev

# Windows (PowerShell)
$env:PORT=3001; npm run dev

# Ou modifier .env.local
echo "PORT=3001" >> .env.local
npm run dev
```

**Option C: Tuer tous les processus Node**
```bash
# macOS/Linux
killall node

# Puis relancer
npm run dev
```

---

### 3. ❌ "Module not found" ou "Cannot find module"

#### Symptômes
- Erreur: `Module not found: Can't resolve 'module-name'`
- Erreur TypeScript: `Cannot find name 'React'`

#### Solutions

```bash
# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install

# Ou avec Yarn
rm -rf node_modules yarn.lock
yarn install

# Vérifier que package.json a les dépendances
cat package.json | grep "@radix-ui"
```

---

### 4. ❌ "TypeScript errors"

#### Symptômes
- Erreur: `Type 'unknown' is not assignable to type 'Note'`
- Red squiggles dans VS Code

#### Solutions

```bash
# Régenérer les types Next.js
npm run build

# Ou nettoyer les caches
rm -rf .next
npm run dev

# Vérifier tsconfig.json
cat tsconfig.json | grep strict
```

---

### 5. ❌ "API returns 404"

#### Symptômes
- Erreur: `POST /api/notes 404`
- API endpoints ne répondent pas

#### Solutions

**Vérifier l'URL**
```bash
# Vérifier que l'endpoint existe
curl http://localhost:3000/api/notes

# Vérifier la route existe
ls -la app/api/notes/
ls -la app/api/notes/\[id\]/
```

**Vérifier les fichiers**
```bash
# Fichiers attendus:
# - app/api/notes/route.ts
# - app/api/notes/[id]/route.ts
# - app/api/tags/route.ts
# - app/api/tags/[id]/route.ts

find app/api -name "*.ts" | sort
```

**Redémarrer le serveur**
```bash
# Tuer le serveur (Ctrl+C)
# Relancer
npm run dev
```

---

### 6. ❌ "Next.js shows blank page"

#### Symptômes
- Page blanche, rien ne s'affiche
- Console a des erreurs

#### Solutions

**Vérifier les logs**
```bash
# Terminal show les logs Next.js
npm run dev
# Chercher les erreurs rouges

# Browser DevTools: F12 → Console
# Chercher red error messages
```

**Problèmes courants**
```bash
# 1. CSS n'est pas chargé
# Vérifier que globals.css est importé → app/layout.tsx

# 2. Composant n'est pas importé
# Vérifier les imports
# Vérifier que fichier existe

# 3. Erreur lors du build
# Nettoyer et rebuild
rm -rf .next
npm run build
```

**Forcer le rechargement**
```bash
# Hard refresh du navigateur
Ctrl+Shift+R (ou Cmd+Shift+R)

# Ou nettoyer le cache Next.js
rm -rf .next
npm run dev
```

---

### 7. ❌ "Erreur "ENOENT: no such file"

#### Symptômes
- Erreur: `ENOENT: no such file or directory`
- API retourne 500

#### Solutions

**Vérifier la structure**
```bash
# Vérifier que app/ existe
ls -la app/

# Vérifier que components/ existe
ls -la components/

# Vérifier que lib/ existe
ls -la lib/

# Vérifier que types/ existe
ls -la types/
```

**Recréer les dossiers**
```bash
mkdir -p app/api/notes
mkdir -p app/api/notes/\[id\]
mkdir -p app/api/tags
mkdir -p app/api/tags/\[id\]
mkdir -p app/admin/notes
mkdir -p app/admin/tags
mkdir -p components/ui
mkdir -p lib
mkdir -p types
mkdir -p public
```

---

### 8. ❌ "Erreur "EADDRINUSE" sur 27017 (MongoDB)"

#### Symptômes
- Erreur: `bind: permission denied` ou `EADDRINUSE`
- MongoDB ne démarre pas

#### Solutions

```bash
# Trouver quel process utilise le port
lsof -i :27017

# Tuer le process
kill -9 <PID>

# Ou utiliser un autre port
mongod --port 27018

# Et mettre à jour .env.local
MONGODB_URI=mongodb://localhost:27018
```

---

### 9. ❌ "Erreur Zod validation"

#### Symptômes
- Erreur: `ZodError: Invalid input`
- API retourne 500 avec message validation

#### Solutions

**Voir l'erreur détaillée**
```bash
# Dans le terminal, chercher l'erreur Zod
# Exemple: "title is required"

# Vérifier les données envoyées
# Chercher le champ manquant

# Vérifier le schéma dans lib/schemas.ts
cat lib/schemas.ts
```

**Fixer les données**
```javascript
// Avant
{ title: "" } // ❌ Title vide

// Après
{ title: "My Note" } // ✅ Title rempli
```

---

### 10. ❌ "Page /admin/notes est vide"

#### Symptômes
- Dashboard Notes ouvre mais pas de données
- Pas de tableau, message "Loading..."

#### Solutions

**Vérifier les données en BD**
```bash
# Ouvrir mongosh
mongosh

# Vérifier notes existent
> use silvernote
> db.notes.find().count()

# Si 0, importer les données
> exit
mongosh silvernote < data.js
```

**Vérifier les filtres**
```
// Vérifier le filtre "user_id"
// Par défaut: pas de filtre
// Ajouter un user_id peut aider
```

**Vérifier l'API**
```bash
# Tester directement
curl http://localhost:3000/api/notes

# Doit retourner: { "success": true, "data": { "notes": [...] } }
```

---

### 11. ❌ "Erreur lors de la création d'une note"

#### Symptômes
- Bouton "New Note" ne marche pas
- Modal ne s'ouvre pas
- Erreur lors de save

#### Solutions

**Vérifier les données**
```bash
# Tous les champs requis?
# Selon NoteSchema dans lib/schemas.ts:
# - uuid: ✅ (généré)
# - title: ✅ (requis)
# - content: ✅ (requis)
# - user_id: ✅ (requis)
# - date: ✅ (généré)
```

**Tester l'API**
```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{
    "uuid": "test",
    "title": "Test",
    "content": "Test",
    "user_id": "user-1",
    "tags": [],
    "date": "2024-01-25T10:00:00Z",
    "icon": "📝",
    "pinned": false
  }'
```

**Vérifier les logs**
```bash
# Voir erreur dans terminal Next.js
npm run dev
# Chercher erreurs rouges
```

---

### 12. ❌ "Docker Compose ne marche pas"

#### Symptômes
- `docker-compose: command not found`
- Services ne démarrent pas
- Erreur de connexion entre app et MongoDB

#### Solutions

**Installation Docker Compose**
```bash
# Ubuntu/Debian
sudo apt-get install docker-compose

# macOS (inclus dans Docker Desktop)
# Si pas inclus:
brew install docker-compose

# Vérifier installation
docker-compose --version
```

**Erreurs de services**
```bash
# Voir les logs
docker-compose logs -f

# Voir le statut
docker-compose ps

# Redémarrer
docker-compose down
docker-compose up -d
```

**Connexion MongoDB depuis app**
```bash
# Vérifier que hostname est correct
# Dans docker-compose.yml: mongodb (pas localhost)

# Vérifier .env.local
MONGODB_URI=mongodb://mongodb:27017  # ← Hostname docker

# Redémarrer
docker-compose down
docker-compose up -d
```

---

## 📊 Debug Checklist

Avant de rapporter un bug, vérifier:

- ✅ MongoDB est lancé? (`mongosh`)
- ✅ .env.local existe et est configuré?
- ✅ `npm install` a été executé?
- ✅ `npm run dev` sans erreur?
- ✅ Navigateur affiche http://localhost:3000?
- ✅ Console du navigateur n'a pas d'erreurs? (F12)
- ✅ Terminal Node.js n'a pas d'erreurs rouges?
- ✅ API endpoints répondent? (`curl http://localhost:3000/api/notes`)

---

## 🆘 Forcer un Reset Complet

Si rien ne marche:

```bash
# 1. Arrêter tous les services
npm stop (ou Ctrl+C)
docker-compose down
sudo systemctl stop mongod

# 2. Nettoyer les caches
rm -rf node_modules package-lock.json
rm -rf .next
rm -rf database storage

# 3. Réinstaller tout
npm install
npm run dev

# 4. Importer les données
mongosh silvernote < data.js

# 5. Tester
curl http://localhost:3000/api/notes
```

---

## 📞 Besoin d'aide?

1. **Consulter les logs**: `npm run dev | head -100`
2. **Chercher dans Google**: Erreur message exact
3. **Consulter les docs**: README.md, INSTALLATION.md
4. **Tester avec curl**: `curl -v http://localhost:3000/api/notes`

---

**Votre problème n'est pas listté?**
Créez une issue GitHub avec:
- Exacte message d'erreur
- Output de `npm run dev`
- Output de `npm run build`
- Version Node: `node --version`
- Version MongoDB: `mongod --version`
