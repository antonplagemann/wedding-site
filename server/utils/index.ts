import { randomBytes } from "node:crypto";

/**
 * Generates a secure key consisting only of lowercase a–z and 0–9.
 * @returns A securely generated key string in the format: sk-{20 alphanumeric chars}
 */
export function generateSecret(): string {
  // Generate 128 bits of cryptographically secure randomness
  const bytes = randomBytes(16);

  // Convert to a big integer and then to base36 (alphanumeric only)
  // This preserves randomness and produces only [a-z0-9]
  const token = BigInt(`0x${bytes.toString("hex")}`)
    .toString(36)
    .padStart(20, "0")
    .slice(0, 20); // Ensure length is exactly 20 chars

  return `sk-${token}`;
}

/**
 * Validates an secret key against a specific format pattern.
 * This does NOT validate the key against the database.
 * @param key - The secret key string to validate
 * @returns `true` if the key matches the expected format (sk-{env}-{20 alphanumeric chars}), `false` otherwise
 */
export function isValidSecretFormat(key: string): boolean {
  // Fixed length check: prefix + 20 chars
  return /^sk-[a-z0-9]{20}$/.test(key);
}
