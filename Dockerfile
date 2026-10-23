# SilverNote DB - Node + Express devant MongoDB
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json .swcrc ./
COPY src ./src
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
# Le code écrit à côté de lui-même : index des fichiers (dist/src/file_db.json,
# renvoyé vers le volume /app/data) et fichiers envoyés
# (dist/src/routes/db_file.json/, monté en volume par docker-compose).
RUN mkdir -p data dist/src/routes/db_file.json dist/src/routes/temp \
 && ln -s /app/data/file_db.json dist/src/file_db.json \
 && chown -R node:node /app
USER node
EXPOSE 4587
CMD ["node", "dist/src/app.js"]
