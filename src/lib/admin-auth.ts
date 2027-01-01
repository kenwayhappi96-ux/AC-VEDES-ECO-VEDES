import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getSupabaseAdmin } from "./supabase-server";

const isProd = process.env.NODE_ENV === "production";

export const SESSION_COOKIE_NAME = isProd
  ? "__Host-acvedes_admin"
  : "acvedes_admin";
export const CSRF_COOKIE_NAME = isProd
  ? "__Host-acvedes_csrf"
  : "acvedes_csrf";

const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

// Ephemeral fallback strictly for local dev when ADMIN_SESSION_SECRET is not set.
let ephemeralDevSecret: string | null = null;

function getSessionSecret(): string | null {
  const fromEnv = process.env.ADMIN_SESSION_SECRET?.trim();
  if (fromEnv && fromEnv.length >= 32) {
    return fromEnv;
  }
  if (isProd) {
    // Fail closed in production if secret is missing.
    return null;
  }
  if (!ephemeralDevSecret) {
    console.warn(
      "[AC-VEDES] ADMIN_SESSION_SECRET non défini : génération d'une clé éphémère pour le développement local uniquement."
    );
    ephemeralDevSecret = crypto.randomBytes(32).toString("hex");
  }
  return ephemeralDevSecret;
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

function safeEqualString(a: string, b: string): boolean {
  return crypto.timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_EMAIL?.trim() &&
      process.env.ADMIN_PASSWORD &&
      getSessionSecret()
  );
}

/**
 * Hashes a password with Node's built-in scrypt + random 16-byte salt.
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

export function verifyPasswordHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(hashHex, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

/**
 * Fetches current admin auth credentials from Supabase (email + optional password_hash),
 * falling back cleanly to ADMIN_EMAIL / ADMIN_PASSWORD env vars when not yet overridden in DB.
 */
async function getEffectiveAdminAuth(): Promise<{
  email: string | null;
  passwordHash: string | null;
  envPassword: string | null;
}> {
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? null;
  const envPassword = process.env.ADMIN_PASSWORD ?? null;
  const sb = getSupabaseAdmin();
  if (!sb) {
    return { email: envEmail, passwordHash: null, envPassword };
  }
  try {
    const { data } = await sb
      .from("admin_profile")
      .select("email, password_hash")
      .eq("id", "main")
      .maybeSingle();

    const dbEmail =
      typeof data?.email === "string" && data.email.trim()
        ? data.email.trim().toLowerCase()
        : null;
    const dbHash =
      typeof data?.password_hash === "string" && data.password_hash.startsWith("scrypt$")
        ? data.password_hash
        : null;

    return {
      email: dbEmail ?? envEmail,
      passwordHash: dbHash,
      envPassword,
    };
  } catch {
    return { email: envEmail, passwordHash: null, envPassword };
  }
}

export async function verifyCurrentAdminPassword(password: string): Promise<boolean> {
  if (!password) return false;
  const auth = await getEffectiveAdminAuth();
  if (auth.passwordHash) {
    return verifyPasswordHash(password, auth.passwordHash);
  }
  if (!auth.envPassword) return false;
  return safeEqualString(password, auth.envPassword);
}

/**
 * Verifies admin credentials (DB-backed email & scrypt hash when updated in /admin,
 * with automatic fallback to ADMIN_EMAIL / ADMIN_PASSWORD env vars).
 */
export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const auth = await getEffectiveAdminAuth();
  if (!auth.email) return false;
  const emailOk = safeEqualString(email.trim().toLowerCase(), auth.email);
  const passwordOk = auth.passwordHash
    ? verifyPasswordHash(password, auth.passwordHash)
    : Boolean(auth.envPassword && safeEqualString(password, auth.envPassword));
  return emailOk && passwordOk;
}

export interface AdminSession {
  email: string;
  role: "admin";
  exp: number;
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(email: string): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const payload: AdminSession = {
    email: email.trim().toLowerCase(),
    role: "admin",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const secret = getSessionSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return null;

  const expectedSig = signPayload(payloadB64, secret);
  if (sig.length !== expectedSig.length) return null;
  const validSig = crypto.timingSafeEqual(
    Buffer.from(sig, "utf8"),
    Buffer.from(expectedSig, "utf8")
  );
  if (!validSig) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as AdminSession;
    if (
      !parsed ||
      typeof parsed.email !== "string" ||
      parsed.role !== "admin" ||
      typeof parsed.exp !== "number"
    ) {
      return null;
    }
    if (parsed.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isProd,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export function getCsrfCookieOptions() {
  return {
    name: CSRF_COOKIE_NAME,
    httpOnly: false,
    sameSite: "lax" as const,
    secure: isProd,
    path: "/",
    maxAge: 60 * 60 * 2,
  };
}

export function generateCsrfToken(): string {
  return crypto.randomBytes(24).toString("hex");
}

export async function validateCsrfRequest(req: Request): Promise<boolean> {
  const cookieStore = await cookies();
  const cookieToken = cookieStore.get(CSRF_COOKIE_NAME)?.value;
  const headerToken = req.headers.get("x-csrf-token");
  if (!cookieToken || !headerToken) return false;
  return safeEqualString(cookieToken, headerToken);
}

// Simple in-memory rate limiter for login attempts (per IP, 8 attempts / 15 min)
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 15 * 60 * 1000;

export function checkLoginRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_ATTEMPTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

export function clearLoginRateLimit(ip: string): void {
  loginAttempts.delete(ip);
}
