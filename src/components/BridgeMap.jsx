import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';
import {
  WORLD_HEIGHT,
  TILE_WIDTH,
  getLessonWorldPosition,
  getCrossingWorldCenter,
  getTotalWorldWidth,
} from '../data/mapGeometry';
import { useCamera } from '../hooks/useCamera';
import { COURSE_LEVELS } from '../data/courseData';
import { CrossingTile } from './CrossingTile';
import { CameraControls } from './CameraControls';
import { NodeTooltip } from './NodeTooltip';
import { NodePopoverCard } from './NodePopoverCard';
import { MapWalkerAvatar } from './MapWalkerAvatar';

export function BridgeMap({
  crossings,
  activeLesson,
  avatarConfig,
  isLevelUnlocked,
  fogCleared,
  isTeacher = false,
  isTeacherSimulating = false,
  onTeacherQuickBuild,
  studentTestAccept = false,
  onStudentQuickAccept,
  studentTestJump = false,
  onStudentJumpComplete,
  onCenteredLevelChange,
  getLessonStatus,
  getCrossingStats,
  animState,
  isAnimating,
  selectedLesson,
  onSelectLesson,
  onStartLesson,
  onOpenVocabulary,
  externalPanTarget,
  onConsumeExternalPan,
}) {
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(null); // { lesson, crossingIndex }
  const [fadedLessonId, setFadedLessonId] = useState(null);
  const totalWorldWidth = getTotalWorldWidth(crossings.length);

  // Coordenada inicial: centrar la clase activa (Clase 4 de Crossing 2)
  const activeWorldPos = useMemo(() => {
    if (!activeLesson) {
      return { x: getCrossingWorldCenter(crossings.length - 1), y: 450 };
    }
    const cIdx = crossings.findIndex((c) => c.id === activeLesson.crossingId);
    return getLessonWorldPosition(Math.max(0, cIdx), activeLesson.number);
  }, [activeLesson, crossings]);

  const handleClearSelection = useCallback(() => {
    onSelectLesson(null);
  }, [onSelectLesson]);

  const focusActiveRef = useRef(null);

  const camera = useCamera({
    containerRef,
    worldWidth: totalWorldWidth,
    initialFocusWorldX: activeWorldPos.x,
    onClearSelection: handleClearSelection,
    onFocusActiveLesson: () => focusActiveRef.current?.(),
  });

  const goToActiveLesson = useCallback(() => {
    camera.panToWorldX(activeWorldPos.x, 700);
    if (activeLesson) {
      onSelectLesson(activeLesson);
    }
  }, [camera, activeWorldPos.x, activeLesson, onSelectLesson]);

  focusActiveRef.current = goToActiveLesson;

  // Ejecutar paneos ordenados desde la secuencia animada en App
  useEffect(() => {
    if (externalPanTarget && typeof externalPanTarget.worldX === 'number') {
      camera.panToWorldX(externalPanTarget.worldX, externalPanTarget.duration || 650);
      onConsumeExternalPan?.();
    }
  }, [externalPanTarget, camera, onConsumeExternalPan]);

  // Calcular qué Crossing y qué Nivel están actualmente centrados en pantalla
  const viewportCenterWorldX = camera.cameraX + camera.visibleWorldWidth / 2;
  const centeredCrossingIndex = useMemo(() => {
    const raw = Math.floor(viewportCenterWorldX / TILE_WIDTH);
    return Math.max(0, Math.min(crossings.length - 1, raw));
  }, [viewportCenterWorldX, crossings.length]);

  const centeredCrossing = crossings[centeredCrossingIndex] || crossings[0];

  useEffect(() => {
    if (centeredCrossing?.levelId) {
      onCenteredLevelChange?.(centeredCrossing.levelId);
    }
  }, [centeredCrossing?.levelId, onCenteredLevelChange]);

  // Virtualización de ventana: renderizar solo los 3–4 Crossings visibles + 1 de margen a cada lado (60 fps con 28 puentes)
  const visibleTileRange = useMemo(() => {
    const start = Math.max(0, Math.floor(camera.cameraX / TILE_WIDTH) - 1);
    const end = Math.min(
      crossings.length - 1,
      Math.ceil((camera.cameraX + camera.visibleWorldWidth) / TILE_WIDTH) + 1
    );
    return { start, end };
  }, [camera.cameraX, camera.visibleWorldWidth, crossings.length]);

  // Crossings del nivel actualmente centrado para mostrar en la píldora inferior (4 en Starter Kit, 6 en A1–B2)
  const currentLevelCrossings = useMemo(() => {
    if (!centeredCrossing) return crossings;
    return crossings.filter((c) => c.levelId === centeredCrossing.levelId);
  }, [crossings, centeredCrossing]);

  // Mostrar el botón "Ir a mi clase" solo cuando el nodo activo está lejos del centro
  const showGoToActive = useMemo(() => {
    if (!activeLesson) return false;
    const dist = Math.abs(viewportCenterWorldX - activeWorldPos.x);
    return dist > camera.visibleWorldWidth * 0.42;
  }, [activeLesson, viewportCenterWorldX, activeWorldPos.x, camera.visibleWorldWidth]);

  const handleJumpToCrossing = useCallback(
    (crossingIdx) => {
      onSelectLesson(null);
      const center = getCrossingWorldCenter(crossingIdx);
      camera.panToWorldX(center, 700);
    },
    [camera, onSelectLesson]
  );

  const handleNodeHover = useCallback(
    (lesson, crossingIndex) => {
      if (isAnimating || camera.isDragging) return;
      setHovered({ lesson, crossingIndex });
    },
    [isAnimating, camera.isDragging]
  );

  const handleNodeLeave = useCallback(() => {
    setHovered(null);
  }, []);

  const handleNodeClick = useCallback(
    (lesson, crossingIndex) => {
      if (isAnimating || camera.wasDragged()) return;

      // En Modo Prueba "Completar hasta aquí": 1 clic en cualquier círculo completa esa clase y todas las anteriores
      if (studentTestJump) {
        onStudentJumpComplete?.(lesson);
        return;
      }

      // En Modo Simulación Profesor: 1 solo clic en el círculo activo construye ese tramo al instante
      if (isTeacherSimulating && getLessonStatus(lesson.id) === 'active') {
        onTeacherQuickBuild?.(lesson);
        return;
      }

      onSelectLesson(lesson);

      // Micro-paneo suave si la tarjeta quedaría recortada contra un borde horizontal
      const pos = getLessonWorldPosition(crossingIndex, lesson.number);
      const screen = camera.worldToScreen(pos.x, pos.y);
      const margin = 175;
      if (screen.x < margin) {
        const deltaWorld = (screen.x - margin) / camera.scale;
        camera.panByWorldDelta(deltaWorld, 280);
      } else if (screen.x > camera.viewport.width - margin) {
        const deltaWorld = (screen.x - (camera.viewport.width - margin)) / camera.scale;
        camera.panByWorldDelta(deltaWorld, 280);
      }
    },
    [isAnimating, camera, studentTestJump, onStudentJumpComplete, isTeacherSimulating, getLessonStatus, onTeacherQuickBuild, onSelectLesson]
  );

  const handleCanvasClick = useCallback(() => {
    if (isAnimating || camera.wasDragged()) return;
    onSelectLesson(null);
  }, [isAnimating, camera, onSelectLesson]);

  // Coordenadas en pantalla para el tooltip y la tarjeta flotante
  const hoveredScreenPos = useMemo(() => {
    if (!hovered || camera.isDragging) return null;
    // Si la tarjeta del nodo ya está abierta, evitar duplicar tooltip encima
    if (selectedLesson && selectedLesson.id === hovered.lesson.id) return null;
    const wp = getLessonWorldPosition(hovered.crossingIndex, hovered.lesson.number);
    return camera.worldToScreen(wp.x, wp.y);
  }, [hovered, camera, selectedLesson]);

  const selectedScreenPos = useMemo(() => {
    if (!selectedLesson || isAnimating) return null;
    const cIdx = crossings.findIndex((c) => c.id === selectedLesson.crossingId);
    if (cIdx < 0) return null;
    const wp = getLessonWorldPosition(cIdx, selectedLesson.number);
    return camera.worldToScreen(wp.x, wp.y);
  }, [selectedLesson, isAnimating, crossings, camera]);

  const translateX = -camera.cameraX * camera.scale;
  const translateY = -camera.cameraY * camera.scale;

  return (
    <main
      ref={containerRef}
      className={`db-canvas ${camera.isDragging ? 'db-canvas--dragging' : ''}`}
      onPointerDown={camera.handlePointerDown}
      onClick={handleCanvasClick}
    >
      {/* Lienzo SVG panorámico desplazable por GPU (60 fps) */}
      <div
        className="db-world-layer"
        style={{
          width: `${totalWorldWidth * camera.scale}px`,
          height: `${WORLD_HEIGHT * camera.scale}px`,
          transform: `translate3d(${translateX}px, ${translateY}px, 0)`,
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${totalWorldWidth} ${WORLD_HEIGHT}`}
          preserveAspectRatio="xMinYMin meet"
          className="db-world-svg"
        >
          {crossings.slice(visibleTileRange.start, visibleTileRange.end + 1).map((crossing) => {
            const idx = crossing.globalIndex;
            const unlocked = isLevelUnlocked ? isLevelUnlocked(crossing.levelId) : true;
            const prevLevel = COURSE_LEVELS[crossing.levelIndex - 1];
            return (
              <CrossingTile
                key={crossing.id}
                crossing={crossing}
                crossingIndex={idx}
                isFogged={!unlocked}
                fogCleared={fogCleared}
                isTeacher={isTeacher}
                prevLevelName={prevLevel ? prevLevel.label : 'el nivel anterior'}
                getLessonStatus={getLessonStatus}
                hoveredLessonId={hovered?.lesson.id || null}
                selectedLessonId={selectedLesson?.id || null}
                fadedLessonId={fadedLessonId}
                animState={animState}
                onNodeHover={handleNodeHover}
                onNodeLeave={handleNodeLeave}
                onNodeClick={handleNodeClick}
              />
            );
          })}
          {/* Personaje del estudiante cruzando el puente y el camino de arena */}
          {avatarConfig && activeLesson && !isTeacher && (
            <MapWalkerAvatar
              avatarConfig={avatarConfig}
              crossings={crossings}
              activeLesson={activeLesson}
              onNearLessonChange={setFadedLessonId}
            />
          )}
        </svg>
      </div>

      {/* Banner discreto cuando el Profesor está en Modo Simulación de Construcción */}
      {isTeacherSimulating && (
        <div className="db-teacher-sim-banner" data-camera-ignore="true">
          <span>
            🔨 <strong>Modo Simulación Profesor:</strong> haz clic directo en el círculo ámbar activo para construir el puente tramo a tramo.
          </span>
        </div>
      )}

      {/* Botón discreto para volver al 100% cuando el usuario hace pinch-to-zoom */}
      {camera.zoom > 1.05 && (
        <button
          type="button"
          className="db-zoom-reset-pill"
          data-camera-ignore="true"
          onClick={camera.resetZoom}
          title="Restablecer zoom al 100%"
        >
          <span>{Math.round(camera.zoom * 100)}%</span>
          <small>· Restablecer</small>
        </button>
      )}

      {/* Banner cuando está encendido el modo prueba "Completar hasta aquí" */}
      {studentTestJump && (
        <div className="db-teacher-sim-banner" data-camera-ignore="true">
          <span>
            ⚡ <strong>Prueba activa:</strong> haz clic en cualquier número en círculo para marcar esa clase y todas las anteriores como completadas.
          </span>
        </div>
      )}

      {/* Botón rápido de prueba (solo cuando el toggle "Prueba: Aceptar clase" está encendido) */}
      {studentTestAccept && !studentTestJump && activeLesson && (
        <div className="db-teacher-sim-banner" data-camera-ignore="true">
          <button
            type="button"
            className="db-btn db-btn--primary db-btn--sm"
            disabled={isAnimating}
            onClick={(e) => {
              e.stopPropagation();
              onStudentQuickAccept?.();
            }}
          >
            <span>✓ Aceptar clase {activeLesson.number} (Prueba)</span>
          </button>
        </div>
      )}

      {/* Tooltip flat al pasar el mouse */}
      {hovered && hoveredScreenPos && (
        <NodeTooltip
          lesson={hovered.lesson}
          status={getLessonStatus(hovered.lesson.id)}
          screenPos={hoveredScreenPos}
        />
      )}

      {/* Tarjeta flotante única del nodo seleccionado */}
      {selectedLesson && selectedScreenPos && (
        <NodePopoverCard
          lesson={selectedLesson}
          status={getLessonStatus(selectedLesson.id)}
          screenPos={selectedScreenPos}
          viewport={camera.viewport}
          onStartLesson={onStartLesson}
          onOpenVocabulary={onOpenVocabulary}
          onGoToActive={goToActiveLesson}
        />
      )}

      {/* Controles flotantes de cámara sobre el agua */}
      <CameraControls
        allCrossings={crossings}
        levelCrossings={currentLevelCrossings}
        centeredCrossingIndex={centeredCrossingIndex}
        getCrossingStats={getCrossingStats}
        showGoToActive={showGoToActive}
        onJumpToCrossing={handleJumpToCrossing}
        onGoToActiveLesson={goToActiveLesson}
      />
    </main>
  );
}
