import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  TILE_WIDTH,
  BRIDGE_START,
  BRIDGE_END,
  LOCAL_NODES,
  REVEAL_X_BY_COUNT,
  getLessonWorldPosition,
} from '../data/mapGeometry';
import { DaniAvatar } from './DaniAvatar';

/**
 * Posición de espera sobre la calzada del puente DETRÁS del círculo "En construcción".
 * Sigue la pendiente real del puente (dy ≈ +0.175 * dx hacia la izquierda) para que
 * los pies/ruedas apoyen directamente sobre el tablero de madera/acero, nunca encima del círculo.
 */
function getStandingPoint(crossingIndex, lessonNumber) {
  const wp = getLessonWorldPosition(crossingIndex, lessonNumber);
  const baseX = crossingIndex * TILE_WIDTH;

  // Clase 1 en construcción: espera en el camino de arena firme justo antes de entrar al puente
  if (lessonNumber === 1) {
    return { x: baseX + 148, y: 548 };
  }

  // Clase 6 en construcción: espera DENTRO de la Torre Checkpoint (opacidad 0)
  if (lessonNumber === 6) {
    return { x: baseX + 728, y: wp.y + 18 };
  }

  // Clases 2..5 y 7..10: SIEMPRE sobre el puente YA construido (nunca delante del corte en delineado blanco)
  const localNode = LOCAL_NODES[lessonNumber - 1];
  const maxBuiltLocalX = (REVEAL_X_BY_COUNT[lessonNumber - 1] ?? localNode.x) - 10;
  const idealLocalX = localNode.x - 46;
  const localX = Math.min(idealLocalX, maxBuiltLocalX);
  const dxBack = localNode.x - localX;
  const deckY = localNode.y + 8 + dxBack * 0.175;

  return { x: baseX + localX, y: deckY };
}

/**
 * Punto exacto sobre la calzada del puente a la altura de un círculo (al caminar a través de él).
 */
function getDeckPointAtLesson(crossingIndex, lessonNumber) {
  const wp = getLessonWorldPosition(crossingIndex, lessonNumber);
  return { x: wp.x, y: wp.y + 8 };
}

/**
 * Construye la ruta de caminata sobre la calzada del puente (y por el camino de arena entre Crossings).
 */
function buildWalkPath(from, to) {
  const start = getStandingPoint(from.crossingIndex, from.lessonNumber);
  const passThroughFrom = getDeckPointAtLesson(from.crossingIndex, from.lessonNumber);
  const end = getStandingPoint(to.crossingIndex, to.lessonNumber);

  // Salto de Clase 10 de un Crossing a Clase 1 del siguiente siguiendo PÍXEL A PÍXEL el camino de arena amarillo
  if (to.crossingIndex === from.crossingIndex + 1 && from.lessonNumber === 10 && to.lessonNumber === 1) {
    const c = from.crossingIndex;
    const nextC = to.crossingIndex;
    return [
      start,
      passThroughFrom,
      // Salida del puente hacia el camino amarillo superior
      { x: c * TILE_WIDTH + 1298, y: 356 },
      { x: c * TILE_WIDTH + 1358, y: 354 },
      { x: c * TILE_WIDTH + 1396, y: 382 },
      // Curva en S bajando por la arena
      { x: c * TILE_WIDTH + 1386, y: 416 },
      { x: c * TILE_WIDTH + 1352, y: 452 },
      { x: c * TILE_WIDTH + 1322, y: 490 },
      { x: c * TILE_WIDTH + 1318, y: 516 },
      // Curva inferior hacia el borde derecho (y=556)
      { x: c * TILE_WIDTH + 1344, y: 544 },
      { x: c * TILE_WIDTH + 1395, y: 556 },
      { x: c * TILE_WIDTH + 1440, y: 556 },
      // Tramo recto de arena entrando al siguiente Crossing hasta la entrada del puente
      { x: nextC * TILE_WIDTH + 60, y: 554 },
      { x: nextC * TILE_WIDTH + 120, y: 550 },
      { x: nextC * TILE_WIDTH + 158, y: 548 },
      end,
    ];
  }

  return [start, passThroughFrom, end];
}

function samplePolyline(points, t) {
  if (points.length <= 1) return points[0] || { x: 0, y: 0 };
  const segLengths = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i += 1) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }
  if (total === 0) return points[points.length - 1];

  const targetDist = Math.max(0, Math.min(1, t)) * total;
  let acc = 0;
  for (let i = 0; i < segLengths.length; i += 1) {
    const len = segLengths[i];
    if (acc + len >= targetDist || i === segLengths.length - 1) {
      const localT = len > 0 ? (targetDist - acc) / len : 1;
      return {
        x: points[i].x + (points[i + 1].x - points[i].x) * localT,
        y: points[i].y + (points[i + 1].y - points[i].y) * localT,
      };
    }
    acc += len;
  }
  return points[points.length - 1];
}

/**
 * Calcula la opacidad del personaje al atravesar por DENTRO de la Torre Checkpoint (x ≈ 672..778):
 * entra -> opacidad 0 (y espera adentro si la Clase 6 está en construcción) -> reaparece a la salida.
 * En las Clases 9 y 10 se mantiene siempre con opacidad 100%.
 */
function computeTowerOpacity(worldX) {
  const localX = ((worldX % TILE_WIDTH) + TILE_WIDTH) % TILE_WIDTH;
  const z = { fadeOutStart: 672, hiddenStart: 696, hiddenEnd: 752, fadeInEnd: 778 };

  if (localX >= z.hiddenStart && localX <= z.hiddenEnd) return 0;
  if (localX > z.fadeOutStart && localX < z.hiddenStart) {
    return 1 - (localX - z.fadeOutStart) / (z.hiddenStart - z.fadeOutStart);
  }
  if (localX > z.hiddenEnd && localX < z.fadeInEnd) {
    return (localX - z.hiddenEnd) / (z.fadeInEnd - z.hiddenEnd);
  }
  return 1;
}

/**
 * Detecta si el personaje está pasando justo debajo/encima de algún círculo numérico
 * para bajar suavemente la opacidad de ese círculo.
 */
function findOverlappedLessonId(worldX, crossings) {
  const cIdx = Math.floor(worldX / TILE_WIDTH);
  const crossing = crossings[cIdx];
  if (!crossing) return null;
  const localX = worldX - cIdx * TILE_WIDTH;
  for (let i = 0; i < LOCAL_NODES.length; i += 1) {
    const node = LOCAL_NODES[i];
    if (Math.abs(localX - node.x) <= 36) {
      return crossing.lessons[i]?.id || null;
    }
  }
  return null;
}

/**
 * Personaje animado del estudiante que camina sobre la calzada del puente y el camino de arena:
 * - Espera detrás del círculo "En construcción".
 * - Pone suavemente en transparente cada círculo cuando pasa por debajo.
 * - Se desvanece (opacity 0 -> 1) al atravesar el interior de cada torre/arco.
 */
export function MapWalkerAvatar({
  avatarConfig,
  crossings,
  activeLesson,
  onNearLessonChange,
}) {
  const targetInfo = useMemo(() => {
    if (!activeLesson || !crossings.length) return null;
    const cIdx = crossings.findIndex((c) => c.id === activeLesson.crossingId);
    if (cIdx < 0) return null;
    return {
      crossingIndex: cIdx,
      lessonNumber: activeLesson.number,
      globalOrder: cIdx * 10 + activeLesson.number,
    };
  }, [activeLesson, crossings]);

  const [pos, setPos] = useState(() =>
    targetInfo ? getStandingPoint(targetInfo.crossingIndex, targetInfo.lessonNumber) : null
  );
  const [isWalking, setIsWalking] = useState(false);

  const prevTargetRef = useRef(targetInfo);
  const lastNearRef = useRef(null);
  const rafRef = useRef(null);

  const reportNearLesson = (nearId) => {
    if (lastNearRef.current !== nearId) {
      lastNearRef.current = nearId;
      onNearLessonChange?.(nearId);
    }
  };

  useEffect(() => {
    if (!targetInfo) return undefined;

    const prev = prevTargetRef.current;
    prevTargetRef.current = targetInfo;

    if (!prev) {
      setPos(getStandingPoint(targetInfo.crossingIndex, targetInfo.lessonNumber));
      setIsWalking(false);
      reportNearLesson(null);
      return undefined;
    }

    const stepDiff = targetInfo.globalOrder - prev.globalOrder;

    // Si es la misma clase o un salto grande (reset / desbloquear nivel entero), posicionar directo
    if (stepDiff === 0 || stepDiff < 0 || stepDiff > 2) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setPos(getStandingPoint(targetInfo.crossingIndex, targetInfo.lessonNumber));
      setIsWalking(false);
      reportNearLesson(null);
      return undefined;
    }

    // Avance real de clase: caminar sobre la calzada del puente o por el camino de arena
    const path = buildWalkPath(prev, targetInfo);
    const isCrossingSand = targetInfo.crossingIndex > prev.crossingIndex;
    const isPassingTower = prev.lessonNumber === 5 && targetInfo.lessonNumber === 6;
    const duration = isCrossingSand ? 3600 : isPassingTower ? 1850 : 1350;
    const startTime = performance.now();

    setIsWalking(true);

    const tick = (now) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      const easedT = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2;
      const nextPos = samplePolyline(path, easedT);
      setPos(nextPos);
      reportNearLesson(findOverlappedLessonId(nextPos.x, crossings));

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setIsWalking(false);
        reportNearLesson(null);
        rafRef.current = null;
      }
    };

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [targetInfo, crossings]);

  useEffect(() => () => reportNearLesson(null), []);

  if (!pos || !avatarConfig) return null;

  const avatarW = 72;
  const avatarH = 90;
  const towerOpacity = computeTowerOpacity(pos.x);

  return (
    <g
      transform={`translate(${pos.x}, ${pos.y})`}
      opacity={towerOpacity}
      pointerEvents="none"
      className="db-map-walker"
    >
      {/* Sombra de contacto sobre la calzada del puente o el camino de arena */}
      <ellipse cx="0" cy="3" rx="18" ry="5.5" fill="#0F172A" opacity="0.28" />

      <g transform={`translate(${-avatarW / 2}, ${-avatarH + 5})`}>
        <foreignObject x="0" y="0" width={avatarW} height={avatarH} style={{ overflow: 'visible' }}>
          <div style={{ width: `${avatarW}px`, height: `${avatarH}px`, overflow: 'visible' }}>
            <DaniAvatar
              config={avatarConfig}
              mode="full"
              isWalking={isWalking}
              className="db-map-walker__svg"
            />
          </div>
        </foreignObject>
      </g>
    </g>
  );
}
