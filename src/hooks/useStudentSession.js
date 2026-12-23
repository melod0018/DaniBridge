import { useState, useEffect, useCallback } from 'react';
import {
  INITIAL_STUDENT_ACCOUNTS,
  INITIAL_TEACHER_ACCOUNTS,
  DIRECTOR_CREDENTIALS,
} from '../data/authData';
import { DEFAULT_AVATAR_CONFIG } from '../data/avatarOptions';

const ACCOUNTS_KEY = 'danibridge_student_accounts_v1';
const SESSION_KEY = 'danibridge_active_session_v1';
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
    (rawCode, rawPassword, expectedRole = 'student') => {
      const code = rawCode.trim().toUpperCase();
      const pass = rawPassword.trim();
      const found = accounts.find(
        (acc) => acc.code.toUpperCase() === code && acc.password === pass
      );
      if (!found) {
        return {
          ok: false,
          error:
            expectedRole === 'teacher'
              ? 'Código o contraseña de profesor incorrectos. Verifica los datos entregados por dirección.'
              : 'Código o contraseña incorrectos. Verifica los datos entregados por tu director.',
        };
      }
      const accRole = found.role || 'student';
      if (expectedRole && accRole !== expectedRole) {
        return {
          ok: false,
          error:
            accRole === 'teacher'
              ? 'Este código es de profesor. Ingresa desde la pestaña "Soy Profesor".'
              : 'Este código es de estudiante. Ingresa desde la pestaña "Soy Estudiante".',
        };
      }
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

  const verifyDirector = useCallback((code, password) => {
    return (
      code.trim().toUpperCase() === DIRECTOR_CREDENTIALS.code &&
      password.trim() === DIRECTOR_CREDENTIALS.password
    );
  }, []);

  const createStudentAccount = useCallback(
    ({ code, password, name, level, role = 'student' }) => {
      const cleanCode = code.trim().toUpperCase();
      const cleanPass = password.trim();
      const cleanName = name.trim();
      if (!cleanCode || !cleanPass || !cleanName) {
        return { ok: false, error: 'Completa nombre, código y contraseña.' };
      }
      if (accounts.some((a) => a.code.toUpperCase() === cleanCode)) {
        return { ok: false, error: `El código ${cleanCode} ya existe.` };
      }
      const next = {
        code: cleanCode,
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
