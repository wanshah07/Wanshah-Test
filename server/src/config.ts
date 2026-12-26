import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

// Paths resolve from this file, not the working directory, so `npm start`
// from the repository root and `node dist/index.js` from server/ agree.
const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..", "..");

function readDotEnv(): void {
  // Minimal .env loader so the app needs no dotenv dependency. Values already
  // in the environment win.
  for (const p of [path.resolve(process.cwd(), ".env"), path.resolve(repoRoot, ".env")]) {
    if (!fs.existsSync(p)) continue;
    for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m || line.trim().startsWith("#")) continue;
      let v = m[2];
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
      if (process.env[m[1]] === undefined) process.env[m[1]] = v;
    }
    break;
  }
}
readDotEnv();

const authMode = (process.env.AUTH_MODE || "off") as "off" | "local";

const dataDir = path.resolve(process.env.DATA_DIR || path.join(repoRoot, "data"));

export const config = {
  port: Number(process.env.PORT || 8787),
  /** With login off, everyone who reaches the port is the owner, so the default is this machine only. */
  host: process.env.HOST || (authMode === "off" ? "127.0.0.1" : "0.0.0.0"),
  dataDir,
  dbPath: path.join(dataDir, "slidecraft.sqlite"),
  mediaDir: path.join(dataDir, "media"),
  sourcesDir: path.join(dataDir, "sources"),
  appSecret: process.env.APP_SECRET || "",
  authMode,
  /** The person running it says the port is kept private some other way (docker-compose.yml publishes it on 127.0.0.1). */
  allowNoLogin: process.env.ALLOW_NO_LOGIN === "1",
  openaiKey: process.env.OPENAI_API_KEY || "",
  openaiModel: process.env.OPENAI_MODEL || "gpt-4.1",
  openaiImageModel: process.env.OPENAI_IMAGE_MODEL || "gpt-image-1",
  openaiBase: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
  /** The models a person may choose from ("id=Label, id2"); empty allows any. */
  aiModels: process.env.AI_MODELS || "",
  /** A quicker model for the steps that only read and sort (planning, condensing long sources); unset uses the writer model. */
  fastModel: process.env.AI_FAST_MODEL || "",
  mockLlm: process.env.MOCK_LLM === "1",
  /** Pause inside a mock generation, so progress is visible and a second request can be refused. */
  mockDelayMs: Number(process.env.MOCK_LLM_DELAY_MS || 0),
  /** Characters of source text sent to the writer in one call before condensing kicks in. */
  sourceBudget: Number(process.env.SOURCE_BUDGET || 90000),
  maxUploadBytes: Number(process.env.MAX_UPLOAD_MB || 40) * 1024 * 1024,
  webDist: path.join(repoRoot, "web", "dist"),
  secure: process.env.COOKIE_SECURE === "1",
};

export function ensureDirs(): void {
  for (const d of [config.dataDir, config.mediaDir, config.sourcesDir]) fs.mkdirSync(d, { recursive: true });
}

const LOOPBACK = /^(localhost|127(\.\d{1,3}){3}|::1|\[::1\])$/i;

/** Why the server must not start listening, or "" when it may: no login, in production, on an address others can reach. */
export function unsafeListen(c: { authMode: string; host: string; allowNoLogin: boolean }, nodeEnv = process.env.NODE_ENV): string {
  if (nodeEnv !== "production" || c.authMode !== "off" || c.allowNoLogin || LOOPBACK.test(c.host)) return "";
  return (
    `Slidecraft will not start: login is off (AUTH_MODE=${c.authMode}) and it would listen on ${c.host}, so anyone who reaches the port could read and delete every deck and spend your AI key. ` +
    "Set AUTH_MODE=local and add an account with npm run user:add, or set HOST=127.0.0.1. " +
    "If the port is already kept private some other way, set ALLOW_NO_LOGIN=1."
  );
}

export function requireSecret(): string {
  if (!config.appSecret || config.appSecret.length < 16 || config.appSecret === "change-me-to-a-long-random-string") {
    if (process.env.NODE_ENV === "production") throw new Error("APP_SECRET must be set to a long random string in production");
    return "dev-only-secret-not-for-production-use";
  }
  return config.appSecret;
}
