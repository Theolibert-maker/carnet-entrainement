# Mon Carnet d'entraînement

Application Next.js + Tailwind CSS + Drizzle ORM + PostgreSQL.

## Lancer avec Docker

```bash
cp .env.example .env   # puis remplacer change_me par un vrai mot de passe
docker compose up --build
```

L'application est disponible sur http://localhost:3000.

## Développement

```bash
docker compose up -d db
npx drizzle-kit push
npm run dev
```
