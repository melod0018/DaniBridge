/**
 * Utilidades de generación de códigos y contraseñas para DaniBridge.
 * SEGURIDAD: No se almacena ninguna credencial ni contraseña en el código del frontend.
 * Toda autenticación se valida exclusivamente en los servidores de Supabase (pgcrypto + RLS).
 */

export const INITIAL_STUDENT_ACCOUNTS = [];
export const INITIAL_TEACHER_ACCOUNTS = [];

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const PASS_UPPER = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const PASS_LOWER = 'abcdefghjkmnpqrstuvwxyz';
const PASS_NUMS = '23456789';

function pickRandom(charset, length) {
  let out = '';
  for (let i = 0; i < length; i += 1) {
    out += charset[Math.floor(Math.random() * charset.length)];
  }
  return out;
}

export function generateRandomAccessCode(role = 'student', existingCodes = []) {
  const prefix = role === 'teacher' ? 'DB-P26' : 'DB-E26';
  const taken = new Set(existingCodes.map((c) => String(c || '').toUpperCase()));
  for (let tries = 0; tries < 50; tries += 1) {
    const candidate = `${prefix}-${pickRandom(CODE_CHARS, 4)}`;
    if (!taken.has(candidate)) return candidate;
  }
  return `${prefix}-${pickRandom(CODE_CHARS, 5)}`;
}

export function generateRandomPassword(role = 'student') {
  const tag = role === 'teacher' ? 'Prof' : 'Db';
  return `${tag}#${pickRandom(PASS_NUMS, 2)}${pickRandom(PASS_UPPER, 1)}${pickRandom(PASS_LOWER, 2)}!26`;
}

export function buildTeacherEmailFromName(fullName) {
  const clean = String(fullName || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (clean.length === 0) return '';
  return `teacher.${clean.join('.')}.danibridge@gmail.com`;
}
