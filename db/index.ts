import { drizzle } from "drizzle-orm/node-postgres";

// DATABASE_URL vient du fichier .env (en local) ou de docker-compose.yml
// (dans le conteneur). Le ?? "" évite un plantage pendant "npm run build"
// dans Docker, où la variable n'existe pas encore.
export const db = drizzle(process.env.DATABASE_URL ?? "");
