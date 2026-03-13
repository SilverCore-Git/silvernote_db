# 🚀 Deployment Checklist - SilverNote Admin

## Pre-Deployment Check

### ✅ Code Quality
- [ ] All tests passing: `npm run build`
- [ ] No TypeScript errors: `npx tsc --noEmit`
- [ ] No console errors/warnings in dev
- [ ] Code reviewed and approved
- [ ] All dependencies are up to date
- [ ] No security vulnerabilities: `npm audit`

### ✅ Database
- [ ] MongoDB connection tested
- [ ] All indexes created
- [ ] Database backups taken
- [ ] Migration scripts tested (if any)
- [ ] Rollback plan documented

### ✅ Environment
- [ ] All environment variables defined
- [ ] `.env.production.local` configured
- [ ] API URLs correct
- [ ] MongoDB URI correct
- [ ] Secrets not hardcoded
- [ ] Rate limiting configured (if needed)

### ✅ Security
- [ ] No credentials in code/git
- [ ] No debug modes enabled
- [ ] CORS properly configured (if needed)
- [ ] Input validation in place
- [ ] Error messages don't leak info
- [ ] HTTPS enforced (if needed)

---

## Deployment Options

### Option 1: Vercel (Recommended)

#### Pre-deployment
```bash
# 1. Build locally to verify
npm run build

# 2. Push to GitHub
git add .
git commit -m "Deploy to production"
git push origin main

# 3. Connect to Vercel
# https://vercel.com/new

# 4. Configure environment variables in Vercel dashboard:
MONGODB_URI=mongodb+srv://...
MONGODB_DB=silvernote
NEXT_PUBLIC_API_URL=https://yourdomain.com
```

#### Deployment
```bash
# Auto-deploy when you push to main
# Or manual deploy via Vercel CLI
npm install -g vercel
vercel --prod
```

#### Post-deployment
- [ ] Test production URL
- [ ] Check all API endpoints
- [ ] Verify database connection
- [ ] Monitor logs: Vercel Dashboard → Logs
- [ ] Test critical user flows

---

### Option 2: Heroku

#### Pre-deployment
```bash
# 1. Install Heroku CLI
npm install -g heroku

# 2. Login
heroku login

# 3. Create app
heroku create silvernote-admin

# 4. Set environment variables
heroku config:set MONGODB_URI="mongodb+srv://..."
heroku config:set MONGODB_DB="silvernote"
heroku config:set NEXT_PUBLIC_API_URL="https://silvernote-admin.herokuapp.com"

# 5. Set buildpack
heroku buildpacks:set heroku/nodejs

# 6. Create Procfile
echo "web: npm start" > Procfile
```

#### Deployment
```bash
# Deploy
git push heroku main

# Or
heroku deploy:git
```

#### Post-deployment
```bash
# View logs
heroku logs --tail

# Check status
heroku ps

# Test
curl https://silvernote-admin.herokuapp.com/api/notes
```

---

### Option 3: AWS EC2

#### Pre-deployment
```bash
# 1. Create EC2 instance
# - AMI: Ubuntu 22.04
# - Instance type: t3.micro or t3.small
# - Security group: Allow ports 22, 80, 443, 3000

# 2. Connect via SSH
ssh -i key.pem ubuntu@your-instance-ip

# 3. Setup instance
sudo apt update
sudo apt upgrade -y
sudo apt install -y curl wget git

# 4. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# 5. Install MongoDB
sudo apt install -y mongodb
sudo systemctl start mongod
sudo systemctl enable mongod

# 6. Install Nginx (reverse proxy)
sudo apt install -y nginx
```

#### Deployment
```bash
# 1. Clone repo
git clone https://github.com/your-repo.git
cd silvernote-admin

# 2. Install dependencies
npm install

# 3. Create .env.production
nano .env.production
# MONGODB_URI=mongodb://localhost:27017
# MONGODB_DB=silvernote
# NEXT_PUBLIC_API_URL=https://yourdomain.com

# 4. Build
npm run build

# 5. Start with PM2 (process manager)
sudo npm install -g pm2
pm2 start "npm start" --name "silvernote"
pm2 startup
pm2 save

# 6. Configure Nginx
sudo nano /etc/nginx/sites-available/default
# Add:
# upstream silvernote {
#   server localhost:3000;
# }
# server {
#   listen 80;
#   server_name yourdomain.com;
#   location / {
#     proxy_pass http://silvernote;
#   }
# }

# 7. Test Nginx
sudo nginx -t

# 8. Restart Nginx
sudo systemctl restart nginx

# 9. Enable HTTPS (Let's Encrypt)
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

#### Post-deployment
```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs silvernote

# Monitor
pm2 monit

# Test
curl https://yourdomain.com/api/notes
```

---

### Option 4: Docker (Generic Hosting)

#### Pre-deployment
```bash
# 1. Build Docker image
docker build -t silvernote-admin:latest .

# 2. Tag for registry (e.g., Docker Hub)
docker tag silvernote-admin:latest myuser/silvernote-admin:latest

# 3. Push to registry
docker login
docker push myuser/silvernote-admin:latest
```

#### Deployment
```bash
# Using docker-compose in production
docker-compose -f docker-compose.yml up -d

# Or individual containers
docker run -d \
  --name mongodb \
  -e MONGO_INITDB_ROOT_USERNAME=root \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  -p 27017:27017 \
  mongo:latest

docker run -d \
  --name silvernote-app \
  -e MONGODB_URI=mongodb://root:password@mongodb:27017/silvernote \
  -e MONGODB_DB=silvernote \
  -p 3000:3000 \
  myuser/silvernote-admin:latest
```

---

## Post-Deployment Steps

### ✅ Immediate Checks (First 5 minutes)
```bash
# 1. Check application loads
curl https://yourdomain.com/

# 2. Check API endpoints
curl https://yourdomain.com/api/notes
curl https://yourdomain.com/api/tags

# 3. Check database connection
# Should see data from MongoDB

# 4. Monitor error logs
# Check for any errors
```

### ✅ Functional Testing (First hour)
- [ ] Login works (if auth implemented)
- [ ] Can view notes list
- [ ] Can search notes
- [ ] Can create new note
- [ ] Can edit note
- [ ] Can delete note
- [ ] Can view tags
- [ ] Can create new tag
- [ ] Can edit tag
- [ ] Can delete tag

### ✅ Performance Check
```bash
# Check response times
time curl https://yourdomain.com/api/notes?limit=100

# Should take < 1 second

# Monitor memory usage
# Check CPU usage
# Check disk space
```

### ✅ Security Check
- [ ] HTTPS working
- [ ] No console errors
- [ ] No sensitive data in logs
- [ ] Rate limiting working (if configured)
- [ ] CORS properly configured

### ✅ Monitoring Setup
- [ ] Error tracking enabled (e.g., Sentry)
- [ ] Performance monitoring enabled (e.g., Datadog)
- [ ] Uptime monitoring configured
- [ ] Alerts configured
- [ ] Log aggregation setup

---

## Rollback Plan

If deployment fails:

### Quick Rollback
```bash
# Vercel
vercel rollback

# Heroku
heroku releases
heroku rollback v{N-1}

# EC2/PM2
pm2 restart silvernote
# Or redeploy previous version

# Docker
docker-compose down
docker pull previous-image
docker-compose up -d
```

### Database Rollback
```bash
# Restore from backup
mongorestore --archive=backup.archive

# Or
mongosh < backup.js
```

---

## Production Monitoring

### Critical Metrics
- [ ] Application uptime
- [ ] API response time (target: < 500ms)
- [ ] Database connection stability
- [ ] Error rate (target: < 0.1%)
- [ ] Memory usage (target: < 512MB)
- [ ] CPU usage (target: < 30%)

### Alerting Rules
```
- Error rate > 1% → Alert
- Response time > 2s → Warning
- Memory > 80% → Warning
- Uptime < 99% → Alert
- Database connection failed → Critical Alert
```

### Log Aggregation
```
# Setup centralized logging:
- Datadog
- Splunk
- ELK Stack
- CloudWatch

# Always log:
- API requests/responses
- Database queries
- Errors and exceptions
- User actions
```

---

## Deployment Troubleshooting

### ❌ Deployment fails
1. Check build logs
2. Verify environment variables
3. Test locally: `npm run build && npm start`
4. Check database connectivity
5. Review recent code changes

### ❌ Application crashes after deployment
1. Check error logs
2. Verify environment variables
3. Check database connection
4. Roll back to previous version
5. Review deployment

### ❌ Database connection issues
1. Verify MONGODB_URI
2. Check database status
3. Verify IP whitelist
4. Check credentials
5. Restart services

---

## Version Control

### Tag releases
```bash
git tag -a v1.0.0 -m "Release 1.0.0"
git push origin v1.0.0

# List tags
git tag -l
```

### Maintain changelog
Keep `CHANGELOG.md`:
```markdown
## [1.0.0] - 2024-01-25
### Added
- Initial release
- Notes dashboard
- Tags management

### Fixed
- API response times

### Changed
- Updated MongoDB driver
```

---

## Maintenance Schedule

### Daily
- [ ] Monitor error logs
- [ ] Check uptime
- [ ] Verify database health

### Weekly
- [ ] Review performance metrics
- [ ] Check for failed requests
- [ ] Update dependencies (if needed)

### Monthly
- [ ] Security audit
- [ ] Database optimization
- [ ] Performance review
- [ ] Backup verification
- [ ] Disaster recovery drill

### Quarterly
- [ ] Major version upgrades
- [ ] Infrastructure review
- [ ] Capacity planning
- [ ] Security penetration test

---

## Deployment Success Criteria

✅ All checks passed
✅ No critical errors in logs
✅ All API endpoints responding
✅ Database accessible
✅ Response times < 500ms
✅ Uptime > 99.9%
✅ All critical user flows working
✅ Monitoring alerts configured
✅ Team notified
✅ Documentation updated

---

**Deployment Date**: ___________
**Deployed By**: ___________
**Version**: ___________
**Status**: ✅ Success / ❌ Failed / ⚠️ Partial

**Notes**:
_________________________________________________________________________

---

For issues during deployment, refer to TROUBLESHOOTING.md
