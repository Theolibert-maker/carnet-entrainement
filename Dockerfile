FROM node:lts
EXPOSE 3000

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Au démarrage : crée/met à jour les tables (drizzle-kit push), puis lance Next.js
CMD ["sh", "-c", "npx drizzle-kit push --force && npm start"]
