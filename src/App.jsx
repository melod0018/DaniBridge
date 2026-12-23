import React, { useState, useCallback, useRef, useEffect } from 'react';
import { AlertTriangle, Save, LogOut as ExitIcon, X } from 'lucide-react';
import { LEVEL_START_INDEX } from './data/courseData';
import { getLessonWorldPosition, getCrossingWorldCenter } from './data/mapGeometry';
import { useCourseProgress } from './hooks/useCourseProgress';
import { useStudentSession } from './hooks/useStudentSession';
import { TopBar } from './components/TopBar';
import { BottomBar } from './components/BottomBar';
import { BridgeMap } from './components/BridgeMap';
import { LessonModal } from './components/LessonModal';
import { LoginScreen } from './components/LoginScreen';
import { AvatarCreator } from './components/AvatarCreator';
import { VocabularyVault } from './components/VocabularyVault';
import { QuickPractice } from './components/QuickPractice';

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

  const isTeacher = currentStudent?.role === 'teacher';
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
  if (!currentStudent) {
    return (
      <LoginScreen
        accounts={accounts}
        onLoginStudent={loginStudent}
        onVerifyDirector={verifyDirector}
        onCreateStudentAccount={createStudentAccount}
        onDeleteStudentAccount={deleteStudentAccount}
      />
    );
  }

  // 2. Primer ingreso del estudiante -> Estudio de Creación de Personaje
  if (needsOnboarding) {
    return (
      <div className="db-app">
        <AvatarCreator
          student={currentStudent}
          initialConfig={currentAvatar}
          isOnboarding={true}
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
        userName={currentStudent.name}
        avatarConfig={currentAvatar}
      />

      {activeTab === 'puente' ? (
        <BridgeMap
          crossings={crossings}
          activeLesson={activeLesson}
          avatarConfig={currentAvatar}
          isLevelUnlocked={isLevelUnlocked}
          fogCleared={fogCleared}
          isTeacher={isTeacher && teacherMode === 'full'}
          isTeacherSimulating={isTeacher && teacherMode === 'simulate'}
          onTeacherQuickBuild={handleCompleteLesson}
          studentTestAccept={!isTeacher && studentTestAccept}
          onStudentQuickAccept={() => activeLesson && handleCompleteLesson(activeLesson)}
          studentTestJump={!isTeacher && studentTestJump}
          onStudentJumpComplete={(lesson) => {
            setSelectedLesson(null);
            completeUpToLesson(lesson.id);
          }}
          onCenteredLevelChange={setViewedLevelId}
          getLessonStatus={getLessonStatus}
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
              logoutStudent();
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
        isCompleted={modalLesson ? getLessonStatus(modalLesson.id) === 'completed' : false}
        canCompleteLesson={isTeacher || studentTestAccept}
        completedActivityIds={modalLesson ? completedActivities[modalLesson.id] || [] : []}
        onCompleteActivity={markActivityCompleted}
        onClose={() => setModalLesson(null)}
        onComplete={handleCompleteLesson}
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
