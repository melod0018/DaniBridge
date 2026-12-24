import React, { useState, useCallback, useRef, useEffect } from 'react';
import { AlertTriangle, Save, LogOut as ExitIcon, X } from 'lucide-react';
import { LEVEL_START_INDEX } from './data/courseData';
import { getLessonWorldPosition, getCrossingWorldCenter } from './data/mapGeometry';
import { useCourseProgress } from './hooks/useCourseProgress';
import { useStudentSession } from './hooks/useStudentSession';
import { useSupabaseBridge } from './hooks/useSupabaseBridge';
import { supabase } from './lib/supabase';
import { DirectorSidebar } from './components/DirectorSidebar';
import { TopBar } from './components/TopBar';
import { BottomBar } from './components/BottomBar';
import { BridgeMap } from './components/BridgeMap';
import { LessonModal } from './components/LessonModal';
import { LoginScreen } from './components/LoginScreen';
import { AvatarCreator } from './components/AvatarCreator';
import { VocabularyVault } from './components/VocabularyVault';
import { QuickPractice } from './components/QuickPractice';
import { SpotlightTutorial } from './components/SpotlightTutorial';

const MAP_TUTORIAL_STEPS = [
  {
    id: 'map-welcome',
    targetSelector: null,
    title: '¡Este es tu primer puente!',
    body: 'Todo empieza aquí, en Starter Kit · Crossing 1. Cada puente tiene 10 clases. Al principio lo ves en planos blancos porque apenas lo vas a construir… ¡paso a paso!',
  },
  {
    id: 'map-attendance',
    targetSelector: null,
    title: '¿Cómo construyes tu puente? (Asistencia y clases perdidas)',
    body: 'Cada vez que asistes a tu clase en DaniCall, tu teacher marca tu asistencia: el tramo del puente se pinta a todo color y tu personaje camina solito hacia la siguiente clase. ¿Y si un día faltas? ¡Sin drama! La clase queda En construcción y puedes desbloquearla viendo la clase grabada.',
  },
  {
    id: 'map-class-preview',
    targetSelector: null,
    wide: true,
    extra: 'class-preview',
    title: 'Mira lo que desbloqueas al completar cada clase',
    body: 'Cuando tu clase pase a turquesa (Completada), toca su círculo para abrir Repasar clase: tendrás el video grabado, resúmenes visuales con audio, tarjetas de vocabulario y juegos interactivos.',
  },
  {
    id: 'map-milestones',
    targetSelector: null,
    title: 'Las dos paradas épicas de cada puente',
    body: 'En la Clase 5 (Checkpoint) cruzas la torre central con un mini-repaso de mitad de camino. En la Clase 10 (Bridge Check) demuestras tus 4 habilidades para terminar el puente y seguir por el camino de arena hacia el siguiente Crossing.',
  },
  {
    id: 'map-levels',
    targetSelector: '[data-tour="top-level"]',
    shape: 'circle',
    placement: 'bottom',
    title: 'Tu mapa completo hasta B2',
    body: 'Los próximos niveles (A1, A2, B1 y B2) están cubiertos por una neblina misteriosa. Cada vez que completes un nivel entero, la neblina se despeja y desbloqueas un puente con diseño nuevo.',
  },
  {
    id: 'map-controls',
    targetSelector: '[data-tour="map-controls"]',
    placement: 'top',
    title: 'Muévete libremente por el mundo',
    body: 'Arrastra el mapa para explorar (en celular o tablet puedes hacer zoom con dos dedos), salta entre Crossings con estos botones, y si te alejas mucho, usa "Volver a mi clase" arriba para regresar al instante.',
  },
  {
    id: 'map-nav',
    targetSelector: '[data-tour="top-nav"]',
    placement: 'bottom',
    title: 'Tus superpoderes de memoria',
    body: 'En Práctica tienes un repaso relámpago de 3 minutos con lo que ya viste. En Vocabulario (Mi Baúl de Palabras) se guardan automáticamente todas las palabras que desbloqueas con su audio real.',
  },
  {
    id: 'map-profile',
    targetSelector: '[data-tour="top-profile"]',
    placement: 'bottom',
    title: '¡Todo listo, nos vemos en clase!',
    body: 'Aquí ves tu progreso del Crossing, tu racha y tu perfil para cambiar de ropa o pose cuando quieras. ¡Toca el círculo 1 para ver tu primera clase y a romperla en DaniBridge!',
    nextLabel: '¡A cruzar el puente!',
  },
];

export function App() {
  const {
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
  } = useStudentSession();

  const {
    levels,
    crossings,
    levelLessonIds,
    completedIds,
    completedSet,
    completedActivities,
    activeLesson,
    activeCrossing,
    fogCleared,
    setFogCleared,
    isLevelUnlocked,
    streak,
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
  } = useCourseProgress();

  const {
    directorSession,
    directorAuthError,
    sbTeachers,
    sbGroups,
    sbStudents,
    sbSessions,
    sbAttendance,
    sbPromotions,
    loginDirectorWithGoogle,
    logoutDirectorGoogle,
    confirmPromotion,
    clearPendingCelebrations,
    clearPendingMissed,
    markClassWatched,
  } = useSupabaseBridge();

  const isDirector = Boolean(directorSession);
  const activeUser = directorSession || currentStudent;
  const isTeacher = activeUser?.role === 'teacher' || isDirector;

  // Fila remota del estudiante actual en Supabase (si existe)
  const sbStudentRow = !isDirector && currentStudent?.role === 'student'
    ? sbStudents.find((s) => String(s.code || '').toUpperCase() === String(currentStudent.code || '').toUpperCase()) || null
    : null;

  const missedLessonIds = React.useMemo(() => {
    if (!sbStudentRow) return new Set();
    return new Set(
      sbAttendance
        .filter((a) => a.student_id === sbStudentRow.id && a.status === 'absent')
        .map((a) => a.lesson_id)
    );
  }, [sbStudentRow, sbAttendance]);

  const effectiveCompletedSet = React.useMemo(() => {
    if (isDirector) return new Set(levelLessonIds);
    // Si el estudiante existe en Supabase, Supabase es la única fuente de verdad (no mezclar localStorage viejo)
    if (sbStudentRow) {
      const remote = new Set(
        Array.isArray(sbStudentRow.completed_ids) ? sbStudentRow.completed_ids : []
      );
      missedLessonIds.forEach((id) => remote.delete(id));
      return remote;
    }
    return new Set(completedSet);
  }, [isDirector, levelLessonIds, completedSet, sbStudentRow, missedLessonIds]);

  const effectiveActiveLessonId = React.useMemo(() => {
    if (isDirector) return activeLesson?.id || null;
    if (sbStudentRow) {
      return levelLessonIds.find((id) => !effectiveCompletedSet.has(id)) || null;
    }
    return activeLesson?.id || null;
  }, [isDirector, sbStudentRow, levelLessonIds, effectiveCompletedSet, activeLesson]);

  const effectiveActiveLesson = React.useMemo(() => {
    if (!effectiveActiveLessonId) return activeLesson;
    for (const crossing of crossings) {
      const found = crossing.lessons.find((l) => l.id === effectiveActiveLessonId);
      if (found) return found;
    }
    return activeLesson;
  }, [effectiveActiveLessonId, crossings, activeLesson]);

  const getEffectiveLessonStatus = useCallback(
    (lessonId) => {
      if (isDirector) return 'completed';
      if (missedLessonIds.has(lessonId)) return 'active';
      if (effectiveCompletedSet.has(lessonId)) return 'completed';
      if (lessonId === effectiveActiveLessonId) return 'active';
      return 'locked';
    },
    [isDirector, missedLessonIds, effectiveCompletedSet, effectiveActiveLessonId]
  );

  // Si un estudiante ya tenía sesión abierta y fue marcado como Pausado o Retirado en DaniCenter,
  // cerrar sesión y recargar automáticamente la página para llevarlo al inicio de sesión.
  useEffect(() => {
    if (sbStudentRow && (sbStudentRow.status === 'paused' || sbStudentRow.status === 'retired')) {
      logoutStudent();
      window.location.reload();
    }
  }, [sbStudentRow, logoutStudent]);

  // Vigilar en vivo (cada 8s y al volver a la pestaña) si al estudiante activo lo pusieron en Pausado o Retirado
  useEffect(() => {
    if (!sbStudentRow?.id || isDirector) return undefined;
    let cancelled = false;
    const checkStatus = async () => {
      const { data } = await supabase
        .from('students')
        .select('status')
        .eq('id', sbStudentRow.id)
        .maybeSingle();
      if (!cancelled && data && (data.status === 'paused' || data.status === 'retired')) {
        logoutStudent();
        window.location.reload();
      }
    };
    const interval = setInterval(checkStatus, 8000);
    const onFocus = () => checkStatus();
    window.addEventListener('focus', onFocus);
    return () => {
      cancelled = true;
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [sbStudentRow?.id, isDirector, logoutStudent]);

  // Vigilar en vivo (cada 8s y al volver a la pestaña) si al docente activo lo retiraron en DaniCenter
  const sbTeacherRow = !isDirector && currentStudent?.role === 'teacher'
    ? sbTeachers.find((t) => String(t.code || '').toUpperCase() === String(currentStudent.code || '').toUpperCase()) || null
    : null;

  useEffect(() => {
    if (sbTeacherRow && sbTeacherRow.active === false) {
      logoutStudent();
      window.location.reload();
    }
  }, [sbTeacherRow, logoutStudent]);

  useEffect(() => {
    if (!sbTeacherRow?.id || isDirector) return undefined;
    let cancelled = false;
    const checkTeacher = async () => {
      const { data } = await supabase
        .from('teachers')
        .select('active')
        .eq('id', sbTeacherRow.id)
        .maybeSingle();
      if (!cancelled && data && data.active === false) {
        logoutStudent();
        window.location.reload();
      }
    };
    const interval = setInterval(checkTeacher, 8000);
    const onFocus = () => checkTeacher();
    window.addEventListener('focus', onFocus);
    return () => {
      cancelled = true;
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [sbTeacherRow?.id, isDirector, logoutStudent]);

  // Pop-ups diferidos al iniciar sesión (asistió vs no asistió)
  const [loginPopup, setLoginPopup] = useState(null); // { type: 'celebration'|'missed', lessonIds: [] }
  const checkedLoginRef = useRef(null);

  useEffect(() => {
    if (!sbStudentRow?.id) return;
    if (checkedLoginRef.current === sbStudentRow.id) return;
    checkedLoginRef.current = sbStudentRow.id;
    const cel = Array.isArray(sbStudentRow.pending_celebration_lessons)
      ? sbStudentRow.pending_celebration_lessons
      : [];
    const miss = Array.isArray(sbStudentRow.pending_missed_lessons)
      ? sbStudentRow.pending_missed_lessons
      : [];
    if (cel.length > 0) {
      setLoginPopup({ type: 'celebration', lessonIds: cel });
    } else if (miss.length > 0) {
      setLoginPopup({ type: 'missed', lessonIds: miss });
    }
  }, [sbStudentRow]);

  const handleLoginWithRemote = useCallback(
    (rawId, rawPass, expectedRole) => {
      const remoteAccounts = [
        ...sbStudents.map((s) => ({ ...s, role: 'student', avatarConfigured: s.avatar_configured })),
        ...sbTeachers.map((t) => ({ ...t, role: 'teacher', level: 'Todos los niveles', avatarConfigured: true })),
      ];
      return loginStudent(rawId, rawPass, expectedRole, remoteAccounts);
    },
    [loginStudent, sbStudents, sbTeachers]
  );
  const [teacherMode, setTeacherMode] = useState('full'); // 'full' | 'simulate'
  const [viewedLevelId, setViewedLevelId] = useState('starter-kit');
  const currentLevel =
    levels.find((l) => l.id === viewedLevelId) || levels[0];

  // Al cambiar de cuenta: si es Profesor arranca viendo puentes completos; si es Estudiante arranca en modo normal
  useEffect(() => {
    if (isTeacher) {
      setTeacherMode('full');
      setFogCleared(true);
    } else {
      setTeacherMode('full');
      setFogCleared(false);
    }
  }, [isTeacher, setFogCleared]);

  const [activeTab, setActiveTab] = useState('puente');
  const [studentTestAccept, setStudentTestAccept] = useState(false);
  const [studentTestJump, setStudentTestJump] = useState(false);
  const [avatarDirty, setAvatarDirty] = useState(false);
  const [pendingExitAction, setPendingExitAction] = useState(null);
  const avatarSaveRef = useRef(null);

  // Tutorial interactivo para estudiantes nuevos (Parte 1: Armario, Parte 2: Mapa)
  const studentTourKey = activeUser && !isTeacher && !isDirector ? (activeUser.code || activeUser.id || 'student') : null;
  const [showAvatarTour, setShowAvatarTour] = useState(false);
  const [showMapTour, setShowMapTour] = useState(false);

  useEffect(() => {
    if (!studentTourKey) {
      setShowAvatarTour(false);
      setShowMapTour(false);
      return;
    }
    if (needsOnboarding) {
      const done = localStorage.getItem(`danibridge_tour_avatar_v1_${studentTourKey}`);
      if (!done) setShowAvatarTour(true);
    } else if (activeTab === 'puente') {
      const done = localStorage.getItem(`danibridge_tour_map_v1_${studentTourKey}`);
      if (!done) setShowMapTour(true);
    }
  }, [studentTourKey, needsOnboarding, activeTab]);

  const finishAvatarTour = useCallback(() => {
    setShowAvatarTour(false);
    if (studentTourKey) {
      try {
        localStorage.setItem(`danibridge_tour_avatar_v1_${studentTourKey}`, '1');
      } catch {}
    }
  }, [studentTourKey]);

  const finishMapTour = useCallback(() => {
    setShowMapTour(false);
    if (studentTourKey) {
      try {
        localStorage.setItem(`danibridge_tour_map_v1_${studentTourKey}`, '1');
      } catch {}
    }
  }, [studentTourKey]);
  const [selectedLesson, setSelectedLesson] = useState(() => activeLesson);

  const guardAvatarExit = useCallback(
    (actionFn) => {
      if ((activeTab === 'perfil' || needsOnboarding) && avatarDirty) {
        setPendingExitAction(() => actionFn);
      } else {
        actionFn();
      }
    },
    [activeTab, needsOnboarding, avatarDirty]
  );

  const handleConfirmSaveAndExit = () => {
    avatarSaveRef.current?.();
    const fn = pendingExitAction;
    setPendingExitAction(null);
    setAvatarDirty(false);
    fn?.();
  };

  const handleConfirmDiscardAndExit = () => {
    const fn = pendingExitAction;
    setPendingExitAction(null);
    setAvatarDirty(false);
    fn?.();
  };
  const [modalLesson, setModalLesson] = useState(null);
  const [externalPanTarget, setExternalPanTarget] = useState(null);
  const [animState, setAnimState] = useState({
    phase: 'idle',
    completedLessonId: null,
    nextLessonId: null,
    crossingCompleteId: null,
  });

  const timersRef = useRef([]);
  const isAnimating = animState.phase !== 'idle';

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const findLessonById = useCallback(
    (lessonId) => {
      for (let cIdx = 0; cIdx < crossings.length; cIdx += 1) {
        const found = crossings[cIdx].lessons.find((l) => l.id === lessonId);
        if (found) return { lesson: found, crossingIndex: cIdx };
      }
      return null;
    },
    [crossings]
  );

  const handleCompleteLesson = useCallback(
    (lesson) => {
      setModalLesson(null);

      const alreadyDone = getLessonStatus(lesson.id) === 'completed';
      if (alreadyDone || hasAnimationPlayed(lesson.id)) {
        return;
      }

      clearTimers();
      setSelectedLesson(null);

      const currentIdx = levelLessonIds.indexOf(lesson.id);
      const nextLessonId =
        currentIdx >= 0 && currentIdx + 1 < levelLessonIds.length
          ? levelLessonIds[currentIdx + 1]
          : null;

      const finishedInfo = findLessonById(lesson.id);
      const nextInfo = nextLessonId ? findLessonById(nextLessonId) : null;
      const isCrossingClosing = lesson.number === 10;

      if (finishedInfo) {
        const wp = getLessonWorldPosition(finishedInfo.crossingIndex, lesson.number);
        setExternalPanTarget({ worldX: wp.x, duration: 320 });
      }
      setAnimState({
        phase: 'node-close',
        completedLessonId: lesson.id,
        nextLessonId,
        crossingCompleteId: isCrossingClosing ? lesson.crossingId : null,
      });

      timersRef.current.push(
        setTimeout(() => {
          markLessonCompleted(lesson.id);
          markAnimationPlayed(lesson.id);
          setAnimState({
            phase: 'beams',
            completedLessonId: lesson.id,
            nextLessonId,
            crossingCompleteId: isCrossingClosing ? lesson.crossingId : null,
          });
        }, 320)
      );

      timersRef.current.push(
        setTimeout(() => {
          setAnimState({
            phase: 'planks',
            completedLessonId: lesson.id,
            nextLessonId,
            crossingCompleteId: isCrossingClosing ? lesson.crossingId : null,
          });
        }, 620)
      );

      timersRef.current.push(
        setTimeout(() => {
          setAnimState({
            phase: 'wave',
            completedLessonId: lesson.id,
            nextLessonId,
            crossingCompleteId: isCrossingClosing ? lesson.crossingId : null,
          });
        }, 980)
      );

      const finishDelay = isCrossingClosing ? 1550 : 1320;
      timersRef.current.push(
        setTimeout(() => {
          setAnimState({
            phase: 'idle',
            completedLessonId: null,
            nextLessonId: null,
            crossingCompleteId: null,
          });
          if (nextInfo) {
            const nextPos = getLessonWorldPosition(
              nextInfo.crossingIndex,
              nextInfo.lesson.number
            );
            setExternalPanTarget({
              worldX: nextPos.x,
              duration: isCrossingClosing ? 850 : 520,
            });
            if (!(isTeacher && teacherMode === 'simulate')) {
              setSelectedLesson(nextInfo.lesson);
            }
          }
        }, finishDelay)
      );
    },
    [
      isTeacher,
      teacherMode,
      levelLessonIds,
      getLessonStatus,
      hasAnimationPlayed,
      clearTimers,
      findLessonById,
      markLessonCompleted,
      markAnimationPlayed,
    ]
  );

  const handleSelectLevel = useCallback(
    (nextLevelId) => {
      clearTimers();
      setAnimState({
        phase: 'idle',
        completedLessonId: null,
        nextLessonId: null,
        crossingCompleteId: null,
      });
      setModalLesson(null);
      setSelectedLesson(null);
      setViewedLevelId(nextLevelId);
      const startIdx = LEVEL_START_INDEX[nextLevelId] ?? 0;
      const worldX = getCrossingWorldCenter(startIdx);
      setExternalPanTarget({ worldX, duration: 750 });
    },
    [clearTimers]
  );

  const handleSetTeacherMode = useCallback(
    (nextMode) => {
      clearTimers();
      setAnimState({
        phase: 'idle',
        completedLessonId: null,
        nextLessonId: null,
        crossingCompleteId: null,
      });
      setModalLesson(null);
      setSelectedLesson(null);
      setTeacherMode(nextMode);

      if (nextMode === 'simulate') {
        startFreshFromClassOne();
        setViewedLevelId('starter-kit');
        const wp = getLessonWorldPosition(0, 1);
        setExternalPanTarget({ worldX: wp.x, duration: 650 });
        setActiveTab('puente');
      } else {
        setFogCleared(true);
      }
    },
    [clearTimers, startFreshFromClassOne, setFogCleared]
  );

  const handleTeacherStartFromClassOne = useCallback(() => {
    clearTimers();
    setAnimState({
      phase: 'idle',
      completedLessonId: null,
      nextLessonId: null,
      crossingCompleteId: null,
    });
    setSelectedLesson(null);
    startFreshFromClassOne();
    setViewedLevelId('starter-kit');
    const wp = getLessonWorldPosition(0, 1);
    setExternalPanTarget({ worldX: wp.x, duration: 650 });
  }, [clearTimers, startFreshFromClassOne]);

  const handleTeacherUnlockCurrentLevel = useCallback(() => {
    clearTimers();
    setAnimState({
      phase: 'idle',
      completedLessonId: null,
      nextLessonId: null,
      crossingCompleteId: null,
    });
    setSelectedLesson(null);
    unlockEntireLevel(viewedLevelId);
  }, [clearTimers, unlockEntireLevel, viewedLevelId]);

  const handleReset = useCallback(() => {
    clearTimers();
    setAnimState({
      phase: 'idle',
      completedLessonId: null,
      nextLessonId: null,
      crossingCompleteId: null,
    });
    resetProgress();
    setViewedLevelId('starter-kit');
    const wp = getLessonWorldPosition(1, 4);
    setExternalPanTarget({ worldX: wp.x, duration: 650 });
    setActiveTab('puente');
  }, [clearTimers, resetProgress]);

  // 1. Si no hay estudiante autenticado -> Pantalla de ingreso por Código + Contraseña (y Panel Director)
  if (!activeUser) {
    return (
      <LoginScreen
        accounts={accounts}
        onLoginStudent={handleLoginWithRemote}
        onDirectorGoogleLogin={loginDirectorWithGoogle}
        directorAuthError={directorAuthError}
      />
    );
  }

  // 2. Primer ingreso del estudiante -> Estudio de Creación de Personaje
  if (!isDirector && needsOnboarding) {
    return (
      <div className="db-app">
        <AvatarCreator
          student={currentStudent}
          initialConfig={currentAvatar}
          isOnboarding={true}
          showTutorial={showAvatarTour}
          onFinishTutorial={finishAvatarTour}
          onDirtyChange={setAvatarDirty}
          saveRef={avatarSaveRef}
          onSave={(cfg, name) => {
            saveStudentAvatar(cfg, name);
            setActiveTab('puente');
          }}
          onLogout={() => guardAvatarExit(logoutStudent)}
        />

        {pendingExitAction && (
          <div
            className="db-modal-backdrop"
            onClick={() => setPendingExitAction(null)}
            data-camera-ignore="true"
          >
            <div
              className="db-modal db-unsaved-modal"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <button
                type="button"
                className="db-modal__close db-unsaved-modal__close"
                onClick={() => setPendingExitAction(null)}
                aria-label="Cerrar"
              >
                <X size={18} />
              </button>
              <div className="db-unsaved-modal__icon">
                <AlertTriangle size={28} color="#F59E0B" />
              </div>
              <h3>¿Estás seguro de salir?</h3>
              <p>Aún no has guardado los cambios de tu personaje. Si sales ahora, se perderán.</p>
              <div className="db-unsaved-modal__actions">
                <button
                  type="button"
                  className="db-btn db-btn--primary db-btn--full"
                  onClick={handleConfirmSaveAndExit}
                >
                  <Save size={15} />
                  <span>Guardar y salir</span>
                </button>
                <button
                  type="button"
                  className="db-btn db-btn--danger-outline db-btn--full"
                  onClick={handleConfirmDiscardAndExit}
                >
                  <ExitIcon size={15} />
                  <span>Salir sin guardar</span>
                </button>
                <button
                  type="button"
                  className="db-btn db-btn--outline db-btn--full"
                  onClick={() => setPendingExitAction(null)}
                >
                  Seguir editando
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  const activeCrossingStats = getCrossingStats(activeCrossing);

  return (
    <div className="db-app">
      <TopBar
        activeTab={activeTab}
        onSelectTab={(nextTab) => {
          if (nextTab === activeTab) return;
          guardAvatarExit(() => setActiveTab(nextTab));
        }}
        levels={levels}
        currentLevel={currentLevel}
        onSelectLevel={(lvl) =>
          guardAvatarExit(() => {
            handleSelectLevel(lvl);
            setActiveTab('puente');
          })
        }
        getLevelStats={getLevelStats}
        activeCrossing={activeCrossing}
        activeCrossingStats={activeCrossingStats}
        streak={streak}
        userName={activeUser.name}
        avatarConfig={currentAvatar}
      />

      {isDirector && activeTab === 'puente' && (
        <DirectorSidebar
          teachers={sbTeachers}
          groups={sbGroups}
          students={sbStudents}
          promotions={sbPromotions}
          viewedLevelId={viewedLevelId}
          onSelectLevel={(lvlId) => {
            const found = levels.find((l) => l.id === lvlId);
            if (found) handleSelectLevel(found);
          }}
          onConfirmPromotion={confirmPromotion}
        />
      )}

      {activeTab === 'puente' ? (
        <BridgeMap
          crossings={crossings}
          activeLesson={effectiveActiveLesson}
          avatarConfig={currentAvatar}
          isLevelUnlocked={isLevelUnlocked}
          fogCleared={fogCleared}
          isTeacher={isTeacher && teacherMode === 'full'}
          isTeacherSimulating={isTeacher && teacherMode === 'simulate'}
          onTeacherQuickBuild={handleCompleteLesson}
          studentTestAccept={false}
          studentTestJump={false}
          onCenteredLevelChange={setViewedLevelId}
          getLessonStatus={getEffectiveLessonStatus}
          getCrossingStats={getCrossingStats}
          animState={animState}
          isAnimating={isAnimating}
          selectedLesson={selectedLesson}
          onSelectLesson={setSelectedLesson}
          onStartLesson={(lesson) => setModalLesson(lesson)}
          onOpenVocabulary={() => setActiveTab('vocabulario')}
          externalPanTarget={externalPanTarget}
          onConsumeExternalPan={() => setExternalPanTarget(null)}
        />
      ) : activeTab === 'vocabulario' ? (
        <VocabularyVault
          completedSet={completedSet}
          currentLevelId={viewedLevelId}
          onGoToPractice={() => setActiveTab('practica')}
          onGoToBridge={() => setActiveTab('puente')}
        />
      ) : activeTab === 'practica' ? (
        <QuickPractice
          completedSet={completedSet}
          onGoToBridge={() => setActiveTab('puente')}
          onGoToVocab={() => setActiveTab('vocabulario')}
        />
      ) : activeTab === 'perfil' ? (
        <AvatarCreator
          student={currentStudent}
          initialConfig={currentAvatar}
          isOnboarding={false}
          onDirtyChange={setAvatarDirty}
          saveRef={avatarSaveRef}
          onSave={(cfg, name) => saveStudentAvatar(cfg, name)}
          onLogout={() =>
            guardAvatarExit(() => {
              if (isDirector) {
                logoutDirectorGoogle();
              } else {
                logoutStudent();
              }
              setActiveTab('puente');
            })
          }
        />
      ) : (
        <QuickPractice
          completedSet={completedSet}
          onGoToBridge={() => setActiveTab('puente')}
          onGoToVocab={() => setActiveTab('vocabulario')}
        />
      )}

      <BottomBar
        onOpenTab={(nextTab) => {
          if (nextTab === activeTab) return;
          guardAvatarExit(() => setActiveTab(nextTab));
        }}
        onResetProgress={() => guardAvatarExit(handleReset)}
        fogCleared={fogCleared}
        onToggleFog={() => setFogCleared((v) => !v)}
        studentTestAccept={studentTestAccept}
        onToggleStudentTestAccept={() => setStudentTestAccept((v) => !v)}
        studentTestJump={studentTestJump}
        onToggleStudentTestJump={() => setStudentTestJump((v) => !v)}
        isTeacher={isTeacher}
        teacherMode={teacherMode}
        currentLevelCode={currentLevel.code}
        onSetTeacherMode={handleSetTeacherMode}
        onStartFromClassOne={handleTeacherStartFromClassOne}
        onUnlockCurrentLevel={handleTeacherUnlockCurrentLevel}
      />

      <LessonModal
        lesson={modalLesson}
        isCompleted={modalLesson ? getEffectiveLessonStatus(modalLesson.id) === 'completed' : false}
        isMissed={modalLesson ? missedLessonIds.has(modalLesson.id) : false}
        classSession={
          modalLesson && sbStudentRow
            ? sbSessions.find(
                (cs) => cs.group_id === sbStudentRow.group_id && cs.lesson_id === modalLesson.id
              ) || null
            : null
        }
        onMarkClassWatched={async (lesson, watchedSecs) => {
          if (sbStudentRow) {
            await markClassWatched(sbStudentRow, lesson.id, watchedSecs);
          }
          handleCompleteLesson(lesson);
        }}
        canCompleteLesson={isTeacher}
        completedActivityIds={modalLesson ? completedActivities[modalLesson.id] || [] : []}
        onCompleteActivity={markActivityCompleted}
        onClose={() => setModalLesson(null)}
        onComplete={handleCompleteLesson}
      />

      {/* Pop-up diferido al iniciar sesión: Asistió (celebración) o No asistió (clase grabada) */}
      {loginPopup && (
        <div
          className="db-modal-backdrop"
          onClick={async () => {
            const pop = loginPopup;
            setLoginPopup(null);
            if (sbStudentRow?.id) {
              if (pop.type === 'celebration') {
                await clearPendingCelebrations(sbStudentRow.id);
                const lastId = pop.lessonIds[pop.lessonIds.length - 1];
                const info = findLessonById(lastId);
                if (info?.lesson) handleCompleteLesson(info.lesson);
              } else {
                await clearPendingMissed(sbStudentRow.id);
              }
            }
          }}
          data-camera-ignore="true"
        >
          <div
            className="db-modal db-unsaved-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            style={{ textAlign: 'center', maxWidth: 420 }}
          >
            <h3 style={{ marginBottom: 10 }}>
              {loginPopup.type === 'celebration'
                ? '🎉 ¡Lo lograste! ¡Completaste la clase!'
                : '📹 No pudiste asistir a tu última clase'}
            </h3>
            <p style={{ lineHeight: 1.55, marginBottom: 18 }}>
              {loginPopup.type === 'celebration'
                ? '¡Cada vez estás más cerca de completar el puente final! Tus juegos de repaso ya están desbloqueados.'
                : '¡No pasa nada! Puedes desbloquearla viendo la clase grabada. Solo haz clic en el número de la clase en construcción y ahí te aparecerá para verla.'}
            </p>
            <button
              type="button"
              className="db-btn db-btn--primary db-btn--full"
              onClick={async () => {
                const pop = loginPopup;
                setLoginPopup(null);
                if (sbStudentRow?.id) {
                  if (pop.type === 'celebration') {
                    await clearPendingCelebrations(sbStudentRow.id);
                    const lastId = pop.lessonIds[pop.lessonIds.length - 1];
                    const info = findLessonById(lastId);
                    if (info?.lesson) handleCompleteLesson(info.lesson);
                  } else {
                    await clearPendingMissed(sbStudentRow.id);
                  }
                }
              }}
            >
              {loginPopup.type === 'celebration' ? '¡Vamos al puente!' : 'Entendido, ir a ver la clase'}
            </button>
          </div>
        </div>
      )}

      {/* Tutorial interactivo del Mapa para estudiantes nuevos */}
      <SpotlightTutorial
        steps={MAP_TUTORIAL_STEPS}
        active={showMapTour && activeTab === 'puente' && !loginPopup}
        onComplete={finishMapTour}
        onSkip={finishMapTour}
      />

      {/* Pop-up de confirmación al intentar salir del editor de personaje sin guardar */}
      {pendingExitAction && (
        <div
          className="db-modal-backdrop"
          onClick={() => setPendingExitAction(null)}
          data-camera-ignore="true"
        >
          <div
            className="db-modal db-unsaved-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              className="db-modal__close db-unsaved-modal__close"
              onClick={() => setPendingExitAction(null)}
              aria-label="Cerrar"
            >
              <X size={18} />
            </button>
            <div className="db-unsaved-modal__icon">
              <AlertTriangle size={28} color="#F59E0B" />
            </div>
            <h3>¿Estás seguro de salir?</h3>
            <p>Aún no has guardado los cambios de tu personaje. Si sales ahora, se perderán.</p>
            <div className="db-unsaved-modal__actions">
              <button
                type="button"
                className="db-btn db-btn--primary db-btn--full"
                onClick={handleConfirmSaveAndExit}
              >
                <Save size={15} />
                <span>Guardar y salir</span>
              </button>
              <button
                type="button"
                className="db-btn db-btn--danger-outline db-btn--full"
                onClick={handleConfirmDiscardAndExit}
              >
                <ExitIcon size={15} />
                <span>Salir sin guardar</span>
              </button>
              <button
                type="button"
                className="db-btn db-btn--outline db-btn--full"
                onClick={() => setPendingExitAction(null)}
              >
                Seguir editando
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
