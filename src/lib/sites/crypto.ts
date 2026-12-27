import "server-only";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const SCRYPT_KEY_LENGTH = 64;

/**
 * Hashes a passcode with a random 16-byte salt using Node's built-in scrypt.
 * Format: scrypt$<saltHex>$<derivedHex>
 */
export function hashPasscode(passcode: string): string {
  const salt = randomBytes(16);
  const derived = scryptSync(passcode, salt, SCRYPT_KEY_LENGTH);
  return `scrypt$${salt.toString("hex")}$${derived.toString("hex")}`;
}

/**
 * Constant-time verification of a passcode against a stored scrypt hash.
 */
export function verifyPasscode(passcode: string, storedHash: string): boolean {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;

  const saltHex = parts[1];
  const expectedHex = parts[2];
  if (!saltHex || !expectedHex) return false;

  try {
    const salt = Buffer.from(saltHex, "hex");
    const expected = Buffer.from(expectedHex, "hex");
    const derived = scryptSync(passcode, salt, expected.length);
    if (derived.length !== expected.length) return false;
    return timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function getUnlockCookieName(siteId: string): string {
  return `rangat_unlock_${siteId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

function getSigningSecret(): string {
  return (
    process.env.FIREBASE_PRIVATE_KEY ??
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ??
    "rangat-local-fallback-key"
  );
}

/**
 * Creates an HMAC token bound to both siteId and passcodeHash so changing
 * or removing the passcode automatically invalidates previous unlock cookies.
 */
export function createUnlockToken(siteId: string, passcodeHash: string): string {
  return createHmac("sha256", getSigningSecret())
    .update(`${siteId}:${passcodeHash}`)
    .digest("hex");
}

export function verifyUnlockToken(
  token: string,
  siteId: string,
  passcodeHash: string,
): boolean {
  const expected = createUnlockToken(siteId, passcodeHash);
  const tokenBuf = Buffer.from(token, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (tokenBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(tokenBuf, expectedBuf);
}

/**
 * Generates a clean, hard-to-guess random slug suffix (lowercase alphanumeric).
 */
export function generateRandomSlug(prefix: string): string {
  const cleanPrefix = prefix
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 20);
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  const bytes = randomBytes(8);
  let suffix = "";
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += alphabet[bytes[i]! % alphabet.length];
  }
  return cleanPrefix ? `${cleanPrefix}-${suffix}` : suffix;
}
