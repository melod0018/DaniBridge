/**
 * Códigos de acceso de estudiantes y credenciales de Director de academia.
 * En producción se sincroniza con Supabase/backend; en esta fase persiste en localStorage.
 */

export const DIRECTOR_CREDENTIALS = {
  code: 'DIR-2026',
  password: 'admin2026',
};

export const INITIAL_STUDENT_ACCOUNTS = [
  {
    code: 'DB-001',
    password: 'dani2026',
    name: 'Dani',
    role: 'student',
    level: 'Starter Kit',
    avatarConfigured: false,
  },
  {
    code: 'DB-002',
    password: 'bridge2026',
    name: 'Sofía',
    role: 'student',
    level: 'Starter Kit',
    avatarConfigured: false,
  },
  {
    code: 'DB-003',
    password: 'english2026',
    name: 'Mateo',
    role: 'student',
    level: 'A1',
    avatarConfigured: false,
  },
];

export const INITIAL_TEACHER_ACCOUNTS = [
  {
    code: 'PROF-01',
    password: 'profe2026',
    name: 'Prof. Dani',
    role: 'teacher',
    level: 'Todos los niveles',
    avatarConfigured: false,
  },
  {
    code: 'PROF-02',
    password: 'teacher2026',
    name: 'Prof. Laura',
    role: 'teacher',
    level: 'A1 – B2',
    avatarConfigured: false,
  },
];
