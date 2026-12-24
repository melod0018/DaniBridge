import { useState, useEffect, useCallback } from 'react';
import {
  INITIAL_STUDENT_ACCOUNTS,
  INITIAL_TEACHER_ACCOUNTS,
  DIRECTOR_CREDENTIALS,
} from '../data/authData';
import { DEFAULT_AVATAR_CONFIG } from '../data/avatarOptions';

const ACCOUNTS_KEY = 'danibridge_student_accounts_v2';
const SESSION_KEY = 'danibridge_active_session_v2';
const AVATARS_KEY = 'danibridge_student_avatars_v1';

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return fallback;
}

/**
 * Gestiona la sesión del estudiante mediante Código + Contraseña del Director,
 * el registro local de códigos del Director y el Avatar personalizado por estudiante.
 */
export function useStudentSession() {
  const [accounts, setAccounts] = useState(() => {
    const saved = loadJSON(ACCOUNTS_KEY, null);
    if (!saved) {
      return [...INITIAL_STUDENT_ACCOUNTS, ...INITIAL_TEACHER_ACCOUNTS];
    }
    const normalized = saved.map((acc) => ({
      role: 'student',
      ...acc,
    }));
    const hasTeacher = normalized.some((acc) => acc.role === 'teacher');
    if (!hasTeacher) {
      return [...normalized, ...INITIAL_TEACHER_ACCOUNTS];
    }
    return normalized;
  });
  const [avatarsByCode, setAvatarsByCode] = useState(() =>
    loadJSON(AVATARS_KEY, {})
  );
  const [activeCode, setActiveCode] = useState(() =>
    loadJSON(SESSION_KEY, null)
  );

  useEffect(() => {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch {
      // ignore
    }
  }, [accounts]);

  useEffect(() => {
    try {
      localStorage.setItem(AVATARS_KEY, JSON.stringify(avatarsByCode));
    } catch {
      // ignore
    }
  }, [avatarsByCode]);

  useEffect(() => {
    try {
      if (activeCode) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(activeCode));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore
    }
  }, [activeCode]);

  const currentStudent =
    accounts.find((a) => a.code.toUpperCase() === (activeCode || '').toUpperCase()) ||
    null;

  const currentAvatar = currentStudent
    ? { ...DEFAULT_AVATAR_CONFIG, ...(avatarsByCode[currentStudent.code] || {}) }
    : DEFAULT_AVATAR_CONFIG;

  const needsOnboarding = Boolean(currentStudent && !currentStudent.avatarConfigured);

  const loginStudent = useCallback(
    (rawIdentifier, rawPassword, expectedRole = 'student', remoteAccounts = []) => {
      const idTrim = rawIdentifier.trim();
      const idUpper = idTrim.toUpperCase();
      const idLower = idTrim.toLowerCase();
      const pass = rawPassword.trim();
      const merged = [...remoteAccounts, ...accounts];
      const found = merged.find(
        (acc) =>
          (String(acc.code || '').toUpperCase() === idUpper ||
            (acc.email && acc.email.toLowerCase() === idLower)) &&
          acc.password === pass
      );
      if (!found) {
        return {
          ok: false,
          error:
            expectedRole === 'teacher'
              ? 'Correo, código o contraseña de profesor incorrectos. Verifica los datos entregados por dirección.'
              : 'Correo, código o contraseña incorrectos. Verifica los datos entregados por tu director.',
        };
      }
      const accRole = found.role || 'student';
      if (expectedRole && accRole !== expectedRole) {
        return {
          ok: false,
          error:
            accRole === 'teacher'
              ? 'Esta cuenta es de profesor. Ingresa desde la pestaña "Soy Profesor".'
              : 'Esta cuenta es de estudiante. Ingresa desde la pestaña "Soy Estudiante".',
        };
      }
      if (accRole === 'student' && found.status === 'paused') {
        return {
          ok: false,
          status: 'paused',
          error:
            'Tu cuenta se encuentra actualmente en pausa. Todo tu progreso sigue guardado de forma segura; si deseas retomar tus clases y volver a ingresar a la plataforma, comunícate con tu profesor o con dirección para reactivar tu acceso.',
        };
      }
      if (accRole === 'student' && found.status === 'retired') {
        return {
          ok: false,
          status: 'retired',
          error:
            'Gracias por haber sido parte de DaniBridge Academy y por todo el camino que recorriste con nosotros. Actualmente tu cuenta se encuentra inactiva, pero las puertas de nuestra academia siempre estarán abiertas cuando decidas volver a continuar tu proceso.',
        };
      }
      if (accRole === 'teacher' && found.active === false) {
        return {
          ok: false,
          status: 'teacher_retired',
          error:
            'Gracias por tu dedicación, compromiso y por todo el impacto positivo que dejaste en nuestros estudiantes durante tu paso por DaniBridge Academy. Actualmente tu acceso como docente se encuentra desactivado. Te deseamos mucho éxito en tus próximos proyectos.',
        };
      }
      // Asegurar que exista en accounts locales para mantener sesión y avatar
      setAccounts((prev) => {
        if (prev.some((a) => a.code.toUpperCase() === found.code.toUpperCase())) return prev;
        return [...prev, { avatarConfigured: false, ...found }];
      });
      setActiveCode(found.code);
      return { ok: true, student: found };
    },
    [accounts]
  );

  const logoutStudent = useCallback(() => {
    setActiveCode(null);
  }, []);

  const saveStudentAvatar = useCallback(
    (avatarConfig, updatedName) => {
      if (!currentStudent) return;
      const code = currentStudent.code;
      setAvatarsByCode((prev) => ({
        ...prev,
        [code]: { ...DEFAULT_AVATAR_CONFIG, ...avatarConfig },
      }));
      setAccounts((prev) =>
        prev.map((acc) =>
          acc.code === code
            ? {
                ...acc,
                name: updatedName?.trim() || acc.name,
                avatarConfigured: true,
              }
            : acc
        )
      );
    },
    [currentStudent]
  );

  const verifyDirector = useCallback((identifier, password) => {
    const idTrim = identifier.trim();
    const matchesId =
      idTrim.toUpperCase() === DIRECTOR_CREDENTIALS.code.toUpperCase() ||
      idTrim.toLowerCase() === DIRECTOR_CREDENTIALS.email.toLowerCase();
    return matchesId && password.trim() === DIRECTOR_CREDENTIALS.password;
  }, []);

  const createStudentAccount = useCallback(
    ({ code, email, password, name, level, role = 'student' }) => {
      const cleanCode = code.trim().toUpperCase();
      const cleanEmail = (email || '').trim().toLowerCase();
      const cleanPass = password.trim();
      const cleanName = name.trim();
      if (!cleanCode || !cleanEmail || !cleanPass || !cleanName) {
        return { ok: false, error: 'Completa nombre, correo, código y contraseña.' };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: 'Ingresa un correo electrónico válido.' };
      }
      if (accounts.some((a) => a.code.toUpperCase() === cleanCode)) {
        return { ok: false, error: `El código ${cleanCode} ya existe.` };
      }
      if (
        cleanEmail === DIRECTOR_CREDENTIALS.email.toLowerCase() ||
        accounts.some((a) => (a.email || '').toLowerCase() === cleanEmail)
      ) {
        return { ok: false, error: `El correo ${cleanEmail} ya está registrado.` };
      }
      const next = {
        code: cleanCode,
        email: cleanEmail,
        password: cleanPass,
        name: cleanName,
        role: role === 'teacher' ? 'teacher' : 'student',
        level: role === 'teacher' ? level || 'Todos los niveles' : level || 'Starter Kit',
        avatarConfigured: false,
      };
      setAccounts((prev) => [...prev, next]);
      return { ok: true, account: next };
    },
    [accounts]
  );

  const deleteStudentAccount = useCallback(
    (code) => {
      setAccounts((prev) => prev.filter((a) => a.code !== code));
      if (activeCode === code) setActiveCode(null);
    },
    [activeCode]
  );

  return {
    accounts,
    currentStudent,
    currentAvatar,
    needsOnboarding,
    loginStudent,
    logoutStudent,
    saveStudentAvatar,
    verifyDirector,
    createStudentAccount,
    deleteStudentAccount,
  };
}
