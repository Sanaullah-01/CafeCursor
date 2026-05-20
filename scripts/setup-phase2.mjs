import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const envPath = join(root, ".env");
const examplePath = join(root, ".env.example");

const PLACEHOLDER_PATTERNS = [
  /USER:PASSWORD/i,
  /ep-xxx/i,
  /your-auth-secret-here/i,
  /^postgresql:\/\/USER/i,
];

function parseEnv(content) {
  const vars = {};
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    vars[key] = value;
  }
  return vars;
}

function serializeEnv(vars) {
  const lines = [
    "# Blog platform — Phase 2 (auto-managed by scripts/setup-phase2.mjs)",
    "",
    "# Neon PostgreSQL pooled connection (?sslmode=require)",
    `DATABASE_URL=${formatValue(vars.DATABASE_URL)}`,
    "",
    "# Neon direct connection (for prisma db push / migrate)",
    `DIRECT_URL=${formatValue(vars.DIRECT_URL)}`,
    "",
    "# Auth.js",
    `AUTH_SECRET=${formatValue(vars.AUTH_SECRET)}`,
    `AUTH_URL=${formatValue(vars.AUTH_URL ?? "http://localhost:3000")}`,
    "",
    "# Google OAuth (optional)",
    `GOOGLE_CLIENT_ID=${formatValue(vars.GOOGLE_CLIENT_ID)}`,
    `GOOGLE_CLIENT_SECRET=${formatValue(vars.GOOGLE_CLIENT_SECRET)}`,
    "",
  ];
  return lines.join("\n");
}

function formatValue(value) {
  if (value === undefined || value === "") return '""';
  if (/[\s#]/.test(value)) return `"${value.replace(/"/g, '\\"')}"`;
  return value;
}

function isPlaceholderDatabaseUrl(url) {
  if (!url) return true;
  return PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(url));
}

function isNeonPostgresUrl(url) {
  return url.startsWith("postgresql://") || url.startsWith("postgres://");
}

function generateAuthSecret() {
  return randomBytes(32).toString("base64");
}

// --- Load existing / example ---
let vars = {};
if (existsSync(envPath)) {
  vars = parseEnv(readFileSync(envPath, "utf8"));
} else if (existsSync(examplePath)) {
  vars = parseEnv(readFileSync(examplePath, "utf8"));
}

// Preserve non-comment DATABASE_URL from legacy .env (single-key files)
if (!vars.DATABASE_URL && existsSync(envPath)) {
  const raw = readFileSync(envPath, "utf8");
  const match = raw.match(/^DATABASE_URL=(.+)$/m);
  if (match) vars.DATABASE_URL = match[1].replace(/^["']|["']$/g, "");
}

// Defaults
vars.AUTH_URL = vars.AUTH_URL || "http://localhost:3000";
vars.GOOGLE_CLIENT_ID = vars.GOOGLE_CLIENT_ID ?? "";
vars.GOOGLE_CLIENT_SECRET = vars.GOOGLE_CLIENT_SECRET ?? "";
vars.DIRECT_URL = vars.DIRECT_URL ?? "";

const needsSecret =
  !vars.AUTH_SECRET ||
  vars.AUTH_SECRET === "your-auth-secret-here" ||
  vars.AUTH_SECRET === "dev-secret-change-in-production";

if (needsSecret) {
  try {
    vars.AUTH_SECRET = generateAuthSecret();
    console.log("[setup] Generated AUTH_SECRET");
  } catch {
    console.error("[setup] Failed to generate AUTH_SECRET (openssl required)");
    process.exit(1);
  }
}

// Clear URLs that are not usable PostgreSQL connection strings
if (vars.DATABASE_URL && !isNeonPostgresUrl(vars.DATABASE_URL)) {
  console.warn(
    `[setup] Clearing invalid DATABASE_URL (${vars.DATABASE_URL.split(":")[0]}:)`
  );
  vars.DATABASE_URL = "";
}
if (vars.DIRECT_URL && !isNeonPostgresUrl(vars.DIRECT_URL)) {
  vars.DIRECT_URL = "";
}

writeFileSync(envPath, serializeEnv(vars), "utf8");
console.log(`[setup] Wrote ${envPath}`);

// --- Database URL validation ---
const databaseUrl = vars.DATABASE_URL?.trim() ?? "";

if (!databaseUrl) {
  console.error("\n[STOP] DATABASE_URL is empty.");
  console.error("Paste your Neon pooled connection string into .env:");
  console.error('  DATABASE_URL="postgresql://...@ep-xxx-pooler....neon.tech/neondb?sslmode=require"');
  process.exit(2);
}

if (isPlaceholderDatabaseUrl(databaseUrl)) {
  console.error("\n[STOP] DATABASE_URL is still a placeholder.");
  console.error("Paste your real Neon connection string into .env (DATABASE_URL).");
  process.exit(2);
}

if (!isNeonPostgresUrl(databaseUrl)) {
  console.error("\n[STOP] DATABASE_URL is not a PostgreSQL connection string.");
  console.error(`Current value starts with: ${databaseUrl.split(":")[0]}:`);
  console.error(
    "This project requires a Neon `postgresql://` URL. Replace DATABASE_URL in .env."
  );
  console.error(
    "(The prisma+postgres:// URL from Prisma init is not compatible with this app.)"
  );
  process.exit(2);
}

console.log("[setup] DATABASE_URL looks like a valid PostgreSQL URL");
process.exit(0);
