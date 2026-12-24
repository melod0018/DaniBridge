import { useState, useEffect, useCallback } from 'react';
import { supabase, DIRECTOR_GOOGLE_EMAIL } from '../lib/supabase';

const LEVELS = ['STARTER KIT', 'A1', 'A2', 'B1', 'B2'];
const LEVEL_CROSSING_RANGES = {
  'STARTER KIT': [1, 2],
  A1: [3, 8],
  A2: [9, 14],
  B1: [15, 21],
  B2: [22, 28],
};

function getLessonIdsForLevel(level) {
  const [start, end] = LEVEL_CROSSING_RANGES[level] || [1, 2];
  const ids = [];
  for (let c = start; c <= end; c += 1) {
    for (let l = 1; l <= 10; l += 1) ids.push(`c${c}-l${l}`);
  }
  return ids;
}

function nextLevelOf(level) {
  const idx = LEVELS.indexOf(level);
  return idx >= 0 && idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
}

export function useSupabaseBridge() {
  const [directorSession, setDirectorSession] = useState(null);
  const [directorAuthError, setDirectorAuthError] = useState('');
  const [sbTeachers, setSbTeachers] = useState([]);
  const [sbGroups, setSbGroups] = useState([]);
  const [sbStudents, setSbStudents] = useState([]);
  const [sbSessions, setSbSessions] = useState([]);
  const [sbAttendance, setSbAttendance] = useState([]);
  const [sbPromotions, setSbPromotions] = useState([]);

  const refreshData = useCallback(async () => {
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
  }, []);

  const checkGoogleDirector = useCallback(async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.user) {
      setDirectorSession(null);
      return;
    }
    const email = (session.user.email || '').toLowerCase();
    if (email !== DIRECTOR_GOOGLE_EMAIL) {
      await supabase.auth.signOut();
      setDirectorSession(null);
      setDirectorAuthError(
        `Acceso denegado para "${email}". Solo se permite ${DIRECTOR_GOOGLE_EMAIL}.`
      );
      return;
    }
    setDirectorAuthError('');
    setDirectorSession({
      role: 'director',
      name: 'Dirección DaniBridge',
      email,
      code: 'DB-DIR-GOOGLE',
      avatarConfigured: true,
    });
  }, []);

  useEffect(() => {
    refreshData();
    checkGoogleDirector();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      checkGoogleDirector();
      refreshData();
    });
    return () => subscription.unsubscribe();
  }, [refreshData, checkGoogleDirector]);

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
    setDirectorSession(null);
  }, []);

  const confirmPromotion = useCallback(
    async (promo, targetGroupId) => {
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

  const clearPendingCelebrations = useCallback(async (studentId) => {
    if (!studentId) return;
    await supabase
      .from('students')
      .update({ pending_celebration_lessons: [] })
      .eq('id', studentId);
  }, []);

  const clearPendingMissed = useCallback(async (studentId) => {
    if (!studentId) return;
    await supabase
      .from('students')
      .update({ pending_missed_lessons: [] })
      .eq('id', studentId);
  }, []);

  const markClassWatched = useCallback(
    async (studentRow, lessonId, watchedSeconds) => {
      if (!studentRow?.id) return;
      await supabase.from('attendance').upsert(
        {
          student_id: studentRow.id,
          lesson_id: lessonId,
          status: 'watched',
          watched_seconds: watchedSeconds || 0,
          completed_at: new Date().toISOString(),
        },
        { onConflict: 'student_id,lesson_id' }
      );

      const completed = new Set(Array.isArray(studentRow.completed_ids) ? studentRow.completed_ids : []);
      completed.add(lessonId);
      const pendingMiss = (Array.isArray(studentRow.pending_missed_lessons)
        ? studentRow.pending_missed_lessons
        : []
      ).filter((id) => id !== lessonId);

      await supabase
        .from('students')
        .update({
          completed_ids: Array.from(completed),
          pending_missed_lessons: pendingMiss,
        })
        .eq('id', studentRow.id);

      // Regla de ascenso: cuando falten <= 2 clases para terminar el nivel
      const lvlLessons = getLessonIdsForLevel(studentRow.level);
      const remaining = lvlLessons.filter((id) => !completed.has(id)).length;
      const nextLvl = nextLevelOf(studentRow.level);
      if (nextLvl && remaining <= 2) {
        await supabase.from('level_promotions').upsert(
          {
            student_id: studentRow.id,
            from_level: studentRow.level,
            to_level: nextLvl,
            status: 'pending',
          },
          { onConflict: 'student_id,from_level,to_level' }
        );
      }

      await refreshData();
    },
    [refreshData]
  );

  return {
    directorSession,
    directorAuthError,
    sbTeachers,
    sbGroups,
    sbStudents,
    sbSessions,
    sbAttendance,
    sbPromotions,
    refreshData,
    loginDirectorWithGoogle,
    logoutDirectorGoogle,
    confirmPromotion,
    clearPendingCelebrations,
    clearPendingMissed,
    markClassWatched,
  };
}
