import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  COURSE_LEVELS,
  ALL_UNIFIED_CROSSINGS,
  ALL_UNIFIED_LESSON_IDS,
  getLessonIdsForLevel,
  INITIAL_COMPLETED_IDS,
} from '../data/courseData';

const STORAGE_KEY = 'danibridge_progress_v1';

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.completedIds) && Array.isArray(parsed.playedAnimations)) {
        return {
          completedIds: parsed.completedIds,
          playedAnimations: parsed.playedAnimations,
          completedActivities: parsed.completedActivities || {},
          streak: typeof parsed.streak === 'number' ? parsed.streak : 5,
        };
      }
    }
  } catch {
    // Fallback to default test state
  }
  return {
    completedIds: [...INITIAL_COMPLETED_IDS],
    playedAnimations: [...INITIAL_COMPLETED_IDS],
    completedActivities: {},
    streak: 5,
  };
}

/**
 * Hook de progreso unificado para los 28 Crossings (280 clases) con Neblina de Desbloqueo por nivel.
 */
export function useCourseProgress() {
  const [state, setState] = useState(loadInitialState);
  const [fogCleared, setFogCleared] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const completedSet = useMemo(() => new Set(state.completedIds), [state.completedIds]);
  const playedSet = useMemo(() => new Set(state.playedAnimations), [state.playedAnimations]);

  // Clase activa global: la primera clase en orden aún no completada a lo largo de los 28 Crossings
  const activeLessonId = useMemo(() => {
    const next = ALL_UNIFIED_LESSON_IDS.find((id) => !completedSet.has(id));
    return next || null;
  }, [completedSet]);

  const activeLesson = useMemo(() => {
    if (!activeLessonId) return null;
    for (const crossing of ALL_UNIFIED_CROSSINGS) {
      const found = crossing.lessons.find((l) => l.id === activeLessonId);
      if (found) return found;
    }
    return null;
  }, [activeLessonId]);

  const activeCrossing = useMemo(() => {
    if (activeLesson) {
      return (
        ALL_UNIFIED_CROSSINGS.find((c) => c.id === activeLesson.crossingId) ||
        ALL_UNIFIED_CROSSINGS[0]
      );
    }
    return ALL_UNIFIED_CROSSINGS[ALL_UNIFIED_CROSSINGS.length - 1];
  }, [activeLesson]);

  // Índice máximo de nivel desbloqueado naturalmente según el progreso del estudiante
  const unlockedLevelIndex = useMemo(() => {
    let maxIdx = 0; // Starter Kit siempre desbloqueado
    for (let i = 0; i < COURSE_LEVELS.length - 1; i += 1) {
      const ids = getLessonIdsForLevel(COURSE_LEVELS[i].id);
      const allDone = ids.length > 0 && ids.every((id) => completedSet.has(id));
      if (allDone) {
        maxIdx = i + 1;
      } else {
        break;
      }
    }
    return maxIdx;
  }, [completedSet]);

  const isLevelUnlocked = useCallback(
    (levelId) => {
      if (fogCleared) return true;
      const idx = COURSE_LEVELS.findIndex((l) => l.id === levelId);
      return idx <= unlockedLevelIndex;
    },
    [fogCleared, unlockedLevelIndex]
  );

  const getLessonStatus = useCallback(
    (lessonId) => {
      if (completedSet.has(lessonId)) return 'completed';
      if (lessonId === activeLessonId) return 'active';
      return 'locked';
    },
    [completedSet, activeLessonId]
  );

  const getCrossingStats = useCallback(
    (crossing) => {
      const total = crossing.lessons.length;
      const completed = crossing.lessons.filter((l) => completedSet.has(l.id)).length;
      const percent = Math.round((completed / total) * 100);
      const isCompleted = completed === total;
      const isActive = crossing.lessons.some((l) => l.id === activeLessonId);
      return { completed, total, percent, isCompleted, isActive };
    },
    [completedSet, activeLessonId]
  );

  const getLevelStats = useCallback(
    (levelId) => {
      const ids = getLessonIdsForLevel(levelId);
      const completed = ids.filter((id) => completedSet.has(id)).length;
      const total = ids.length;
      const percent = Math.round((completed / total) * 100);
      const unlocked = isLevelUnlocked(levelId);
      return { completed, total, percent, isCompleted: completed === total, unlocked };
    },
    [completedSet, isLevelUnlocked]
  );

  const markActivityCompleted = useCallback((lessonId, activityId) => {
    setState((prev) => {
      const existing = prev.completedActivities?.[lessonId] || [];
      if (existing.includes(activityId)) return prev;
      return {
        ...prev,
        completedActivities: {
          ...(prev.completedActivities || {}),
          [lessonId]: [...existing, activityId],
        },
      };
    });
  }, []);

  const markLessonCompleted = useCallback((lessonId) => {
    setState((prev) => {
      if (prev.completedIds.includes(lessonId)) return prev;
      return {
        ...prev,
        completedIds: [...prev.completedIds, lessonId],
      };
    });
  }, []);

  const markAnimationPlayed = useCallback((lessonId) => {
    setState((prev) => {
      if (prev.playedAnimations.includes(lessonId)) return prev;
      return {
        ...prev,
        playedAnimations: [...prev.playedAnimations, lessonId],
      };
    });
  }, []);

  const hasAnimationPlayed = useCallback(
    (lessonId) => playedSet.has(lessonId),
    [playedSet]
  );

  const startFreshFromClassOne = useCallback(() => {
    setState((prev) => ({
      ...prev,
      completedIds: [],
      playedAnimations: [],
    }));
    setFogCleared(false);
  }, []);

  const unlockEntireLevel = useCallback((levelId) => {
    const targetIdx = COURSE_LEVELS.findIndex((l) => l.id === levelId);
    if (targetIdx < 0) return;
    const idsToUnlock = [];
    for (let i = 0; i <= targetIdx; i += 1) {
      idsToUnlock.push(...getLessonIdsForLevel(COURSE_LEVELS[i].id));
    }
    setState((prev) => {
      const mergedCompleted = Array.from(new Set([...prev.completedIds, ...idsToUnlock]));
      const mergedPlayed = Array.from(new Set([...prev.playedAnimations, ...idsToUnlock]));
      return {
        ...prev,
        completedIds: mergedCompleted,
        playedAnimations: mergedPlayed,
      };
    });
  }, []);

  const completeUpToLesson = useCallback((lessonId) => {
    const targetIdx = ALL_UNIFIED_LESSON_IDS.indexOf(lessonId);
    if (targetIdx < 0) return;
    const idsUpToTarget = ALL_UNIFIED_LESSON_IDS.slice(0, targetIdx + 1);
    setState((prev) => ({
      ...prev,
      completedIds: idsUpToTarget,
      playedAnimations: idsUpToTarget,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState({
      completedIds: [...INITIAL_COMPLETED_IDS],
      playedAnimations: [...INITIAL_COMPLETED_IDS],
      completedActivities: {},
      streak: 5,
    });
    setFogCleared(false);
  }, []);

  return {
    levels: COURSE_LEVELS,
    crossings: ALL_UNIFIED_CROSSINGS,
    levelLessonIds: ALL_UNIFIED_LESSON_IDS,
    completedIds: state.completedIds,
    completedSet,
    completedActivities: state.completedActivities || {},
    activeLessonId,
    activeLesson,
    activeCrossing,
    unlockedLevelIndex,
    fogCleared,
    setFogCleared,
    isLevelUnlocked,
    streak: state.streak,
    getLessonStatus,
    getCrossingStats,
    getLevelStats,
    markActivityCompleted,
    markLessonCompleted,
    markAnimationPlayed,
    hasAnimationPlayed,
    startFreshFromClassOne,
    unlockEntireLevel,
    completeUpToLesson,
    resetProgress,
  };
}
