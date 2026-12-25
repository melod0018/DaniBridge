import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase, DIRECTOR_GOOGLE_EMAIL } from '../lib/supabase';

const PORTAL_TOKEN_KEY = 'danibridge_portal_token_v1';
const PORTAL_ROLE_KEY = 'danibridge_portal_role_v1';

function readStored(key) {
  try {
    return window.sessionStorage.getItem(key) || window.localStorage.getItem(key) || null;
  } catch {
    return null;
  }
}

function writeStored(key, value) {
  try {
    if (value) {
      window.sessionStorage.setItem(key, value);
      window.localStorage.setItem(key, value);
    } else {
      window.sessionStorage.removeItem(key);
      window.localStorage.removeItem(key);
    }
  } catch {
    // ignore storage errors
  }
}

/**
 * Hook seguro de conexión con Supabase:
 * - Director: autenticado por Google OAuth (RLS is_director()).
 * - Estudiantes y Profesores: autenticados exclusivamente en servidor mediante
 *   RPCs SECURITY DEFINER con bcrypt, anti-fuerza bruta y tokens SHA-256.
 * - NUNCA descarga tablas completas ni contraseñas en el navegador.
 */
export function useSupabaseBridge() {
  const [directorSession, setDirectorSession] = useState(null);
  const [directorAuthError, setDirectorAuthError] = useState('');
  const [portalToken, setPortalToken] = useState(() => readStored(PORTAL_TOKEN_KEY));
  const [portalRole, setPortalRole] = useState(() => readStored(PORTAL_ROLE_KEY));

  const [sbTeachers, setSbTeachers] = useState([]);
  const [sbGroups, setSbGroups] = useState([]);
  const [sbStudents, setSbStudents] = useState([]);
  const [sbSessions, setSbSessions] = useState([]);
  const [sbAttendance, setSbAttendance] = useState([]);
  const [sbPromotions, setSbPromotions] = useState([]);

  const directorRef = useRef(null);
  directorRef.current = directorSession;

  const clearPortalData = useCallback(() => {
    setSbTeachers([]);
    setSbGroups([]);
    setSbStudents([]);
    setSbSessions([]);
    setSbAttendance([]);
    setSbPromotions([]);
  }, []);

  const refreshData = useCallback(
    async (overrideToken = undefined, overrideRole = undefined) => {
      // 1. Si el Director está autenticado con Google OAuth -> RLS director_all_*
      if (directorRef.current) {
        const [tRes, gRes, sRes, csRes, aRes, pRes] = await Promise.all([
          supabase.from('teachers').select('*').order('created_at', { ascending: true }),
          supabase.from('groups').select('*').order('level').order('group_number'),
          supabase.from('students').select('*').order('created_at', { ascending: true }),
          supabase.from('class_sessions').select('*'),
          supabase.from('attendance').select('*'),
          supabase.from('level_promotions').select('*').order('created_at', { ascending: false }),
        ]);
        if (!tRes.error) setSbTeachers(tRes.data || []);
        if (!gRes.error) setSbGroups(gRes.data || []);
        if (!sRes.error) setSbStudents(sRes.data || []);
        if (!csRes.error) setSbSessions(csRes.data || []);
        if (!aRes.error) setSbAttendance(aRes.data || []);
        if (!pRes.error) setSbPromotions(pRes.data || []);
        return { ok: true };
      }

      // 2. Si hay token de Estudiante o Profesor -> RPC scoped (solo sus propios datos, sin contraseñas)
      const tok = overrideToken !== undefined ? overrideToken : portalToken;
      const role = overrideRole !== undefined ? overrideRole : portalRole;
      if (!tok || !role) {
        clearPortalData();
        return { ok: false };
      }

      if (role === 'student') {
        const { data, error } = await supabase.rpc('get_student_portal_data', { p_token: tok });
        if (error) return { ok: false, error: error.message };
        if (!data?.ok) {
          if (data?.revoked) {
            writeStored(PORTAL_TOKEN_KEY, null);
            writeStored(PORTAL_ROLE_KEY, null);
            setPortalToken(null);
            setPortalRole(null);
            clearPortalData();
            return { ok: false, revoked: true, status: data.status };
          }
          return { ok: false };
        }
        setSbStudents(data.student ? [data.student] : []);
        setSbAttendance(Array.isArray(data.attendance) ? data.attendance : []);
        setSbSessions(Array.isArray(data.sessions) ? data.sessions : []);
        setSbTeachers([]);
        setSbGroups([]);
        setSbPromotions([]);
        return { ok: true, student: data.student };
      }

      if (role === 'teacher') {
        const { data, error } = await supabase.rpc('get_teacher_portal_data', { p_token: tok });
        if (error) return { ok: false, error: error.message };
        if (!data?.ok) {
          if (data?.revoked) {
            writeStored(PORTAL_TOKEN_KEY, null);
            writeStored(PORTAL_ROLE_KEY, null);
            setPortalToken(null);
            setPortalRole(null);
            clearPortalData();
            return { ok: false, revoked: true };
          }
          return { ok: false };
        }
        setSbTeachers(data.teacher ? [data.teacher] : []);
        setSbGroups(Array.isArray(data.groups) ? data.groups : []);
        setSbStudents(Array.isArray(data.students) ? data.students : []);
        setSbSessions(Array.isArray(data.sessions) ? data.sessions : []);
        setSbAttendance(Array.isArray(data.attendance) ? data.attendance : []);
        setSbPromotions(Array.isArray(data.promotions) ? data.promotions : []);
        return { ok: true, teacher: data.teacher };
      }

      return { ok: false };
    },
    [portalToken, portalRole, clearPortalData]
  );

  const checkGoogleDirector = useCallback(async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.user) {
      directorRef.current = null;
      setDirectorSession(null);
      return false;
    }
    const email = (session.user.email || '').toLowerCase();
    if (email !== DIRECTOR_GOOGLE_EMAIL) {
      await supabase.auth.signOut();
      directorRef.current = null;
      setDirectorSession(null);
      setDirectorAuthError(
        'Acceso denegado. Esta cuenta no está autorizada para ingresar.'
      );
      return false;
    }
    setDirectorAuthError('');
    const dir = {
      role: 'director',
      name: 'Dirección DaniBridge',
      email,
      code: 'DB-DIR-GOOGLE',
      avatarConfigured: true,
    };
    directorRef.current = dir;
    setDirectorSession(dir);
    return true;
  }, []);

  useEffect(() => {
    (async () => {
      await checkGoogleDirector();
      await refreshData();
    })();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async () => {
      await checkGoogleDirector();
      await refreshData();
    });
    return () => subscription.unsubscribe();
  }, [checkGoogleDirector, refreshData]);

  const loginPortalUser = useCallback(
    async (rawIdentifier, rawPassword, expectedRole = 'student') => {
      const role = expectedRole === 'teacher' ? 'teacher' : 'student';
      const { data, error } = await supabase.rpc('login_portal_user', {
        p_identifier: String(rawIdentifier || '').trim(),
        p_password: String(rawPassword || '').trim(),
        p_role: role,
      });

      if (error) {
        return {
          ok: false,
          error: 'No se pudo validar tu acceso en este momento. Intenta de nuevo en unos segundos.',
        };
      }

      if (!data?.ok) {
        return {
          ok: false,
          status: data?.status,
          error: data?.error || 'Correo, código o contraseña incorrectos.',
        };
      }

      writeStored(PORTAL_TOKEN_KEY, data.token);
      writeStored(PORTAL_ROLE_KEY, role);
      setPortalToken(data.token);
      setPortalRole(role);
      await refreshData(data.token, role);
      return { ok: true, user: data.user, token: data.token };
    },
    [refreshData]
  );

  const logoutPortalUser = useCallback(async () => {
    const tok = portalToken || readStored(PORTAL_TOKEN_KEY);
    writeStored(PORTAL_TOKEN_KEY, null);
    writeStored(PORTAL_ROLE_KEY, null);
    setPortalToken(null);
    setPortalRole(null);
    clearPortalData();
    if (tok) {
      try {
        await supabase.rpc('logout_portal_user', { p_token: tok });
      } catch {
        // ignore network error on logout
      }
    }
  }, [portalToken, clearPortalData]);

  const loginDirectorWithGoogle = useCallback(async () => {
    setDirectorAuthError('');
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo,
        queryParams: { prompt: 'select_account' },
      },
    });
    if (error) setDirectorAuthError(error.message);
  }, []);

  const logoutDirectorGoogle = useCallback(async () => {
    await supabase.auth.signOut();
    window.sessionStorage.clear();
    directorRef.current = null;
    setDirectorSession(null);
    clearPortalData();
  }, [clearPortalData]);

  const confirmPromotion = useCallback(
    async (promo, targetGroupId) => {
      if (!directorRef.current) return;
      await supabase
        .from('students')
        .update({ level: promo.to_level, group_id: targetGroupId || null })
        .eq('id', promo.student_id);
      await supabase
        .from('level_promotions')
        .update({
          status: 'confirmed',
          target_group_id: targetGroupId || null,
          confirmed_at: new Date().toISOString(),
        })
        .eq('id', promo.id);
      await refreshData();
    },
    [refreshData]
  );

  const saveStudentAvatarRemote = useCallback(
    async (name, avatarConfig) => {
      const tok = portalToken || readStored(PORTAL_TOKEN_KEY);
      if (!tok) return;
      await supabase.rpc('student_save_avatar', {
        p_token: tok,
        p_name: name || '',
        p_avatar_config: avatarConfig || {},
      });
      await refreshData(tok, 'student');
    },
    [portalToken, refreshData]
  );

  const clearPendingCelebrations = useCallback(async () => {
    const tok = portalToken || readStored(PORTAL_TOKEN_KEY);
    if (!tok) return;
    await supabase.rpc('student_clear_pending', {
      p_token: tok,
      p_kind: 'celebration',
    });
    await refreshData(tok, 'student');
  }, [portalToken, refreshData]);

  const clearPendingMissed = useCallback(async () => {
    const tok = portalToken || readStored(PORTAL_TOKEN_KEY);
    if (!tok) return;
    await supabase.rpc('student_clear_pending', {
      p_token: tok,
      p_kind: 'missed',
    });
    await refreshData(tok, 'student');
  }, [portalToken, refreshData]);

  const markClassWatched = useCallback(
    async (_studentRow, lessonId, watchedSeconds) => {
      const tok = portalToken || readStored(PORTAL_TOKEN_KEY);
      if (!tok || !lessonId) return;
      await supabase.rpc('student_mark_class_watched', {
        p_token: tok,
        p_lesson_id: lessonId,
        p_watched_seconds: watchedSeconds || 0,
      });
      await refreshData(tok, 'student');
    },
    [portalToken, refreshData]
  );

  return {
    directorSession,
    directorAuthError,
    portalToken,
    portalRole,
    sbTeachers,
    sbGroups,
    sbStudents,
    sbSessions,
    sbAttendance,
    sbPromotions,
    refreshData,
    loginPortalUser,
    logoutPortalUser,
    loginDirectorWithGoogle,
    logoutDirectorGoogle,
    confirmPromotion,
    saveStudentAvatarRemote,
    clearPendingCelebrations,
    clearPendingMissed,
    markClassWatched,
  };
}
