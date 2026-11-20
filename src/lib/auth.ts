import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";

const databasePath = process.env.DATABASE_PATH || "./data/database.sqlite";

mkdirSync(dirname(databasePath), { recursive: true });

const database = new DatabaseSync(databasePath);

database.exec("PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL;");

export const auth = betterAuth({
    database,
    emailAndPassword: {
        enabled: true,
        disableSignUp: process.env.DISABLE_SIGN_UP === "true",
    },
    rateLimit: {
        enabled: true,
    },
    plugins: [nextCookies()],
});
