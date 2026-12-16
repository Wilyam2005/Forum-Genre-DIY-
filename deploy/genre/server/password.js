import crypto from 'node:crypto';

const KEY_LENGTH = 64;
const SCRYPT_OPTIONS = { N: 16384, r: 8, p: 1 };

export function hashPassword(plainText) {
  if (typeof plainText !== 'string' || plainText.length < 8) {
    throw new Error('Kata sandi admin minimal 8 karakter.');
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(plainText, salt, KEY_LENGTH, SCRYPT_OPTIONS).toString('hex');
  return `scrypt$${salt}$${derivedKey}`;
}

export function verifyPassword(plainText, storedHash) {
  if (typeof plainText !== 'string' || typeof storedHash !== 'string') return false;
  const parts = storedHash.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const expected = Buffer.from(expectedHex, 'hex');
  const actual = crypto.scryptSync(plainText, salt, expected.length || KEY_LENGTH, SCRYPT_OPTIONS);
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

export function digestEnvPassword(plainText, secret) {
  return crypto.createHmac('sha256', secret).update(plainText).digest('hex');
}
