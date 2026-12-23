/**
 * Cuentas oficiales de DaniBridge (correo único + código único + contraseña).
 * En esta fase persiste en localStorage; listo para sincronizarse con Supabase/backend.
 */

export const DIRECTOR_CREDENTIALS = {
  name: 'Dirección DaniBridge',
  email: 'director.danibridge@gmail.com',
  code: 'DB-DIR-9X4M',
  password: 'Dir#94Kx!26',
};

export const INITIAL_STUDENT_ACCOUNTS = [
  {
    code: 'DB-E26-5K8R',
    email: 'karen.alvarado@gmail.com',
    password: 'Est#58Ka!26',
    name: 'Karen Alvarado',
    role: 'student',
    level: 'Starter Kit',
    avatarConfigured: false,
  },
  {
    code: 'DB-E26-3T9W',
    email: 'prueba.danibridge@gmail.com',
    password: 'Test#39Db!26',
    name: 'Prueba',
    role: 'student',
    level: 'Starter Kit',
    avatarConfigured: false,
  },
];

export const INITIAL_TEACHER_ACCOUNTS = [
  {
    code: 'DB-P26-7M4K',
    email: 'teacher.daniel.melo.danibridge@gmail.com',
    password: 'Prof#74Dm!26',
    name: 'Daniel Melo',
    role: 'teacher',
    level: 'Todos los niveles',
    avatarConfigured: false,
  },
];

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

/**
 * Genera un código único aleatorio por rol (sin 0/O/1/I para evitar confusiones).
 * - Estudiante: DB-E26-XXXX
 * - Profesor:   DB-P26-XXXX
 */
export function generateRandomAccessCode(role = 'student', existingCodes = []) {
  const prefix = role === 'teacher' ? 'DB-P26' : 'DB-E26';
  const taken = new Set(existingCodes.map((c) => String(c || '').toUpperCase()));
  for (let tries = 0; tries < 50; tries += 1) {
    const candidate = `${prefix}-${pickRandom(CODE_CHARS, 4)}`;
    if (!taken.has(candidate)) return candidate;
  }
  return `${prefix}-${pickRandom(CODE_CHARS, 5)}`;
}

/**
 * Genera una contraseña aleatoria segura y fácil de leer.
 */
export function generateRandomPassword(role = 'student') {
  const tag = role === 'teacher' ? 'Prof' : 'Db';
  return `${tag}#${pickRandom(PASS_NUMS, 2)}${pickRandom(PASS_UPPER, 1)}${pickRandom(PASS_LOWER, 2)}!26`;
}

/**
 * Sugiere el correo institucional de profesor: teacher.nombre.apellido.danibridge@gmail.com
 */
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
