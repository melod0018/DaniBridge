import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_AVATAR_CONFIG } from '../data/avatarOptions';

const PROFILE_KEY = 'danibridge_portal_profile_v3';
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
 * Gestiona el perfil local NO sensible de la sesión activa (sin almacenar contraseñas
 * ni listas de otros usuarios) y el caché local del avatar personalizado.
 */
export function useStudentSession() {
  const [currentStudent, setCurrentStudent] = useState(() => loadJSON(PROFILE_KEY, null));
  const [avatarsByCode, setAvatarsByCode] = useState(() => loadJSON(AVATARS_KEY, {}));

  // Limpiar cualquier rastro viejo de cuentas con contraseñas en localStorage de versiones anteriores
  useEffect(() => {
    try {
      localStorage.removeItem('danibridge_student_accounts_v1');
      localStorage.removeItem('danibridge_student_accounts_v2');
      localStorage.removeItem('danibridge_active_session_v1');
      localStorage.removeItem('danibridge_active_session_v2');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      if (currentStudent) {
        // Garantizar que jamás se guarde contraseña en localStorage
        const { password: _p, password_hash: _ph, ...safeProfile } = currentStudent;
        localStorage.setItem(PROFILE_KEY, JSON.stringify(safeProfile));
      } else {
        localStorage.removeItem(PROFILE_KEY);
      }
    } catch {
      // ignore
    }
  }, [currentStudent]);

  useEffect(() => {
    try {
      localStorage.setItem(AVATARS_KEY, JSON.stringify(avatarsByCode));
    } catch {
      // ignore
    }
  }, [avatarsByCode]);

  const currentAvatar = currentStudent
    ? {
        ...DEFAULT_AVATAR_CONFIG,
        ...(currentStudent.avatar_config || {}),
        ...(avatarsByCode[currentStudent.code] || {}),
      }
    : DEFAULT_AVATAR_CONFIG;

  const needsOnboarding = Boolean(
    currentStudent &&
      currentStudent.role !== 'teacher' &&
      !currentStudent.avatarConfigured &&
      !currentStudent.avatar_configured
  );

  const setAuthenticatedUser = useCallback((user) => {
    if (!user) {
      setCurrentStudent(null);
      return;
    }
    const { password: _p, password_hash: _ph, ...safe } = user;
    const normalized = {
      ...safe,
      role: safe.role || 'student',
      avatarConfigured: Boolean(safe.avatarConfigured || safe.avatar_configured || safe.role === 'teacher'),
    };
    setCurrentStudent(normalized);
    if (safe.avatar_config && Object.keys(safe.avatar_config).length > 0 && safe.code) {
      setAvatarsByCode((prev) => ({
        ...prev,
        [safe.code]: { ...DEFAULT_AVATAR_CONFIG, ...safe.avatar_config },
      }));
    }
  }, []);

  const logoutStudent = useCallback(() => {
    setCurrentStudent(null);
  }, []);

  const saveStudentAvatar = useCallback(
    (avatarConfig, updatedName) => {
      if (!currentStudent) return;
      const code = currentStudent.code;
      const merged = { ...DEFAULT_AVATAR_CONFIG, ...avatarConfig };
      setAvatarsByCode((prev) => ({
        ...prev,
        [code]: merged,
      }));
      setCurrentStudent((prev) =>
        prev
          ? {
              ...prev,
              name: updatedName?.trim() || prev.name,
              avatarConfigured: true,
              avatar_configured: true,
              avatar_config: merged,
            }
          : prev
      );
    },
    [currentStudent]
  );

  return {
    accounts: [],
    currentStudent,
    currentAvatar,
    needsOnboarding,
    setAuthenticatedUser,
    logoutStudent,
    saveStudentAvatar,
  };
}
