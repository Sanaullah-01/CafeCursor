import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const envPath = join(root, ".env");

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

if (!existsSync(envPath)) {
  console.error("[db-push] .env not found. Run: npm run setup:phase2");
  process.exit(1);
}

const vars = parseEnv(readFileSync(envPath, "utf8"));
const databaseUrl = vars.DATABASE_URL?.trim();
const directUrl = vars.DIRECT_URL?.trim();

if (!databaseUrl?.startsWith("postgresql://") && !databaseUrl?.startsWith("postgres://")) {
  console.error("[db-push] DATABASE_URL must be a Neon postgresql:// URL in .env");
  process.exit(2);
}

const pushUrl = directUrl || databaseUrl;
if (directUrl) {
  console.log("[db-push] Using DIRECT_URL for schema push");
}

const result = spawnSync("npx", ["prisma", "db", "push"], {
  cwd: root,
  stdio: "inherit",
  shell: true,
  env: { ...process.env, DATABASE_URL: pushUrl },
});

process.exit(result.status ?? 1);
