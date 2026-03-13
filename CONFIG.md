# Environment Configuration Guide

## 🌍 Environnements Disponibles

### Development (.env.development.local)
```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=silvernote_dev

# API
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

### Production (.env.production.local)
```env
# MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/silvernote
MONGODB_DB=silvernote

# API
NEXT_PUBLIC_API_URL=https://admin.silvernote.com
NODE_ENV=production

# Security
NEXT_PUBLIC_API_KEY=your-api-key-here
```

### Staging (.env.staging.local)
```env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@staging-cluster.mongodb.net/silvernote_staging
MONGODB_DB=silvernote_staging

# API
NEXT_PUBLIC_API_URL=https://staging-admin.silvernote.com
NODE_ENV=staging
```

## 🔧 Variables d'Environnement

| Variable | Description | Exemple |
|----------|-------------|---------|
| MONGODB_URI | URI de connexion MongoDB | mongodb://localhost:27017 |
| MONGODB_DB | Nom de la base de données | silvernote |
| NEXT_PUBLIC_API_URL | URL de base de l'API | http://localhost:3000 |
| NODE_ENV | Environnement | development, production, staging |

## ☁️ MongoDB Atlas Setup

### 1. Créer un cluster
```
1. Aller sur mongodb.com/cloud
2. Sign up et créer un projet
3. Créer un cluster M0 (gratuit)
4. Attendre ~10 minutes
```

### 2. Créer un utilisateur
```
1. Database Access → Add New Database User
2. Username: admin
3. Password: [Générer un mot de passe fort]
4. Built-in Role: Atlas admin
```

### 3. Configurer IP Whitelist
```
1. Network Access → Add IP Address
2. Ajouter 0.0.0.0/0 pour tous (développement)
3. Ou votre IP spécifique (production)
```

### 4. Connection String
```
1. Clusters → Connect
2. Choose: "Connect your application"
3. Driver: Node.js
4. Copier la connection string
5. Remplacer <password> par votre mot de passe
```

Connection String Format:
```
mongodb+srv://username:password@cluster-name.mongodb.net/database_name?retryWrites=true&w=majority
```

## 🔐 Bonnes Pratiques

### Development
- ✅ Utiliser MongoDB local
- ✅ Logs verbeux
- ✅ Hot reload activé
- ❌ Pas de validation stricte en production

### Production
- ✅ MongoDB Atlas pour la haute disponibilité
- ✅ IP whitelist restrictif
- ✅ Authentification forte
- ✅ Backup automatique
- ✅ Monitoring activé
- ❌ Pas de credentials en hardcoded

### Credentials
```bash
# NE JAMAIS commit .env files
echo ".env.local" >> .gitignore
echo ".env.*.local" >> .gitignore

# Utiliser .env.example publiquement
cat .env.local | grep = | sed 's/=.*/=/' > .env.example
```

## 🚀 Déploiement

### Vercel
```bash
# Ajouter les variables
vercel env add MONGODB_URI
vercel env add MONGODB_DB
vercel env add NEXT_PUBLIC_API_URL

# Deployer
vercel deploy --prod
```

### Heroku
```bash
# Créer app
heroku create silvernote-admin

# Ajouter variables
heroku config:set MONGODB_URI="mongodb+srv://..."
heroku config:set MONGODB_DB="silvernote"

# Deployer
git push heroku main
```

### AWS EC2
```bash
# SSH into instance
ssh ec2-user@your-instance

# Clone repo
git clone ...
cd silvernote-admin

# Install & run
npm install
npm run build
NODE_ENV=production npm start
```

## 📊 Monitoring

### Vérifier la connexion MongoDB
```javascript
mongosh
> use admin
> db.auth("username", "password")
> db.serverStatus()
```

### Vérifier les variables
```bash
# Node
node -e "console.log(process.env)"

# Next.js
npm run dev -- --log TRACE
```

## 🐛 Troubleshooting

### Erreur: "MONGODB_URI is not defined"
```bash
# Vérifier .env.local existe
cat .env.local

# Vérifier variables
grep MONGODB .env.local
```

### Erreur: "Atlas server returned an error"
1. Vérifier IP whitelisted
2. Vérifier credentials corrects
3. Vérifier cluster en running state

### Timeout de connexion
1. Augmenter timeout dans mongodb.ts
2. Vérifier vitesse réseau
3. Vérifier statut MongoDB Atlas

## 📈 Performance

### Optimization
```env
# Connection pooling
MONGODB_POOL_SIZE=10
MONGODB_MIN_POOL_SIZE=2

# Query timeout
MONGODB_QUERY_TIMEOUT=30000
```

### Monitoring MongoDB
```javascript
// Voir les requêtes lentes
db.setProfilingLevel(1, { slowms: 100 })
db.system.profile.find().pretty()

// Statistiques
db.stats()
db.collection.stats()
```

---

Pour plus d'infos: https://www.mongodb.com/docs/manual/
