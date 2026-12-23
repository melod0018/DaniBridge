import React from 'react';
import {
  TILE_WIDTH,
  TILE_IMAGE_WIDTH,
  WORLD_HEIGHT,
  LOCAL_NODES,
  REVEAL_X_BY_COUNT,
} from '../data/mapGeometry';
import { DynamicFoliageLayer } from './DynamicFoliageLayer';

/**
 * Letrero plano de madera para CROSSING 2 en adelante:
 * Posicionado arriba y a la derecha sobre el césped verde claro (sin chocar con el camino ni el arco),
 * con el poste desplazado hacia la derecha tal como la referencia del usuario.
 */
function CrossingSignpost({ x, y, label }) {
  return (
    <g transform={`translate(${x}, ${y})`} pointerEvents="none">
      {/* Poste plantado en el césped a la derecha de la curva */}
      <rect x="10" y="6" width="6.5" height="28" rx="2.5" fill="#8A5D3B" />
      <rect x="-54" y="-14" width="108" height="23" rx="4.5" fill="#DDA15B" />
      <rect x="-54" y="4" width="108" height="5" rx="2" fill="#B87D3D" />
      <text
        x="0"
        y="1"
        textAnchor="middle"
        fill="#2A1B0E"
        fontSize="10.8"
        fontWeight="800"
        letterSpacing="0.05em"
        fontFamily="Inter, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

/**
 * Neblina de Desbloqueo (Fog of War) Flat 2D gris-oscura sobre niveles aún no desbloqueados.
 */
function LevelFogOverlay({ crossing, prevLevelName }) {
  return (
    <g className="db-fog-layer" pointerEvents="all" style={{ cursor: 'grab' }}>
      {/* Velo oscuro gris-azulado que oculta casi todo el nivel futuro */}
      <rect x="0" y="0" width={TILE_IMAGE_WIDTH + 1} height={WORLD_HEIGHT} fill="#0F1928" opacity="0.76" />

      {/* Bancos de neblina gris mate Flat 2D */}
      <g fill="#475569" opacity="0.48">
        <ellipse cx="220" cy="180" rx="290" ry="110" />
        <ellipse cx="740" cy="230" rx="340" ry="125" />
        <ellipse cx="1220" cy="190" rx="310" ry="115" />
        <ellipse cx="380" cy="480" rx="350" ry="130" />
        <ellipse cx="980" cy="510" rx="370" ry="135" />
        <ellipse cx="180" cy="690" rx="280" ry="110" />
        <ellipse cx="760" cy="710" rx="360" ry="115" />
        <ellipse cx="1290" cy="670" rx="290" ry="120" />
      </g>

      <g fill="#64748B" opacity="0.28">
        <ellipse cx="480" cy="340" rx="260" ry="85" />
        <ellipse cx="1050" cy="360" rx="290" ry="90" />
        <ellipse cx="620" cy="590" rx="310" ry="95" />
      </g>

      {/* Placa elegante de nivel bloqueado al inicio de cada nivel cubierto por neblina */}
      {crossing.isFirstInLevel && (
        <g transform="translate(720, 395)">
          <rect
            x="-215"
            y="-64"
            width="430"
            height="128"
            rx="18"
            fill="#101E33"
            fillOpacity="0.92"
            stroke={crossing.levelAccent || '#64748B'}
            strokeWidth="2"
            strokeOpacity="0.65"
          />
          {/* Candado minimalista */}
          <g transform="translate(0, -34)">
            <path
              d="M -7 0 V -6 A 7 7 0 0 1 7 -6 V 0"
              fill="none"
              stroke={crossing.levelAccent || '#94A3B8'}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <rect x="-11" y="0" width="22" height="16" rx="4" fill={crossing.levelAccent || '#94A3B8'} />
            <circle cx="0" cy="8" r="2.2" fill="#101E33" />
          </g>
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fill="#F4F8FC"
            fontSize="19"
            fontWeight="800"
            letterSpacing="0.04em"
            fontFamily="Inter, sans-serif"
          >
            {crossing.levelLabel.toUpperCase()} · {crossing.bridgeStyleName}
          </text>
          <text
            x="0"
            y="34"
            textAnchor="middle"
            fill="#A6BDD4"
            fontSize="13"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            Completa {prevLevelName} para despejar la neblina
          </text>
        </g>
      )}
    </g>
  );
}

/**
 * Grúa amarilla Flat 2D sobre la clase activa / en construcción, con chispas animadas.
 */
function ConstructionCrane({ x, y, isHovered }) {
  return (
    <g
      transform={`translate(${x - 28}, ${y - 82})`}
      className={`db-crane ${isHovered ? 'db-crane--hovered' : ''}`}
      pointerEvents="none"
    >
      <rect x="-12" y="64" width="24" height="7" rx="2" fill="#B88326" />
      <rect x="-4" y="0" width="8" height="65" fill="#EBB63E" />
      <line x1="-4" y1="10" x2="4" y2="20" stroke="#C79227" strokeWidth="2" />
      <line x1="4" y1="20" x2="-4" y2="32" stroke="#C79227" strokeWidth="2" />
      <line x1="-4" y1="32" x2="4" y2="44" stroke="#C79227" strokeWidth="2" />
      <line x1="4" y1="44" x2="-4" y2="56" stroke="#C79227" strokeWidth="2" />
      <rect x="-9" y="10" width="18" height="12" rx="2" fill="#F5C95B" />
      <rect x="-4" y="13" width="9" height="6" rx="1" fill="#2A4A66" />
      <polygon points="-24,6 68,6 64,0 -20,0" fill="#EBB63E" />
      <rect x="-26" y="4" width="12" height="9" rx="1.5" fill="#7D8C9B" />
      <line x1="48" y1="6" x2="48" y2="46" stroke="#F8E2A6" strokeWidth="1.8" />
      <path
        d="M 45 46 L 51 46 L 50 52 Q 48 56 45 53"
        fill="none"
        stroke="#F5B041"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <g transform="translate(52, 54)" className="db-sparks">
        <circle cx="0" cy="0" r="3.8" fill="#FFF8D6" />
        <line x1="0" y1="-13" x2="0" y2="-5" stroke="#FFE27A" strokeWidth="2.3" strokeLinecap="round" />
        <line x1="0" y1="5" x2="0" y2="12" stroke="#FFE27A" strokeWidth="2.3" strokeLinecap="round" />
        <line x1="-12" y1="0" x2="-5" y2="0" stroke="#FFE27A" strokeWidth="2.3" strokeLinecap="round" />
        <line x1="5" y1="0" x2="12" y2="0" stroke="#FFE27A" strokeWidth="2.3" strokeLinecap="round" />
        <line x1="-8" y1="-8" x2="-4" y2="-4" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="8" y1="-8" x2="4" y2="-4" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="-8" y1="8" x2="-4" y2="4" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="8" y1="8" x2="4" y2="4" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
      </g>
    </g>
  );
}

/**
 * Andamio en blueprint blanco en el borde de construcción entre la clase activa y el siguiente tramo.
 */
function BlueprintScaffolding({ x, y }) {
  return (
    <g transform={`translate(${x}, ${y})`} opacity="0.9" pointerEvents="none">
      <line x1="-14" y1="-44" x2="-14" y2="44" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="14" y1="-44" x2="14" y2="44" stroke="#FFFFFF" strokeWidth="1.5" />
      <line x1="-14" y1="-32" x2="14" y2="-32" stroke="#FFFFFF" strokeWidth="1.25" />
      <line x1="-14" y1="-8" x2="14" y2="-8" stroke="#FFFFFF" strokeWidth="1.25" />
      <line x1="-14" y1="16" x2="14" y2="16" stroke="#FFFFFF" strokeWidth="1.25" />
      <line x1="-14" y1="38" x2="14" y2="38" stroke="#FFFFFF" strokeWidth="1.25" />
      <line x1="-14" y1="-32" x2="14" y2="-8" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="14" y1="-32" x2="-14" y2="-8" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="-14" y1="16" x2="14" y2="38" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="14" y1="16" x2="-14" y2="38" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 2" />
    </g>
  );
}

/**
 * Módulo maestro Híbrido (Arte Ilustrado 1:1 en Capas + Interactividad SVG Flat 2D).
 * - Capa base: crossing-blueprint.jpg (100% blueprint blanco sobre el paisaje ilustrado).
 * - Capa construida: crossing-built.jpg exactamente alineada y revelada progresivamente
 *   por tramo conforme el estudiante avanza en sus 10 clases.
 * - Fundido lateral suave en x=0..44 para bucle horizontal sin costuras entre Crossings.
 */
export function CrossingTile({
  crossing,
  crossingIndex,
  isFogged = false,
  fogCleared = false,
  isTeacher = false,
  prevLevelName = 'el nivel anterior',
  getLessonStatus,
  hoveredLessonId,
  selectedLessonId,
  fadedLessonId = null,
  animState,
  onNodeHover,
  onNodeLeave,
  onNodeClick,
}) {
  const offsetX = crossingIndex * TILE_WIDTH;
  const isFirstInLevel = crossing.isFirstInLevel;

  // Calcular cuántas clases están construidas o en obra en este Crossing
  let builtCount = 0;
  for (let i = 0; i < crossing.lessons.length; i += 1) {
    const st = getLessonStatus(crossing.lessons[i].id);
    if (st === 'completed' || st === 'active') {
      builtCount = i + 1;
    }
  }

  // En modo Profesor o con "Despejar neblina" activo, se muestran TODOS los puentes
  // (incluyendo Starter Kit y A1–B2) 100% pintados y completos, sin delineado blanco.
  const isPreviewBuilt = isTeacher || fogCleared;
  const lesson10Status = getLessonStatus(crossing.lessons[9].id);
  const effectiveBuiltCount = isPreviewBuilt
    ? 10
    : builtCount === 10 && lesson10Status !== 'completed'
    ? 9
    : builtCount;

  const revealX = REVEAL_X_BY_COUNT[effectiveBuiltCount] ?? 0;

  const activeLessonInCrossing = crossing.lessons.find(
    (l) => getLessonStatus(l.id) === 'active'
  );
  const isCrossingCelebrating = animState?.crossingCompleteId === crossing.id;
  const isWaveHere =
    animState?.phase === 'wave' &&
    animState?.nextLessonId?.startsWith(`${crossing.id}-`);

  const clipId = `db-clip-built-${crossing.id}`;

  const checkpointLesson = crossing.lessons[4];
  const bridgeCheckLesson = crossing.lessons[9];

  return (
    <g transform={`translate(${offsetX}, 0)`}>
      <defs>
        {/* Máscara progresiva que revela la versión construida del puente tramo a tramo */}
        <clipPath id={clipId}>
          <rect
            x="0"
            y="0"
            width={revealX === TILE_IMAGE_WIDTH ? TILE_IMAGE_WIDTH + 1 : revealX}
            height={WORLD_HEIGHT}
            style={{ transition: 'width 520ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
        </clipPath>
      </defs>

      {/* ============================================================
          CAPA 1 Y 2: ARTE ILUSTRADO PIXEL-ALIGNED (SIN NUBES, 100% SEAMLESS)
      ============================================================ */}
      <g className={isCrossingCelebrating ? 'db-bridge-celebrate' : ''}>
        {/* Base: Paisaje + Puente 100% Blueprint blanco */}
        <image
          href={crossing.blueprintAsset || '/assets/crossing-blueprint.jpg?v=3'}
          x="0"
          y="0"
          width={TILE_IMAGE_WIDTH + 1}
          height={WORLD_HEIGHT}
          preserveAspectRatio="none"
        />

        {/* Capa revelada: Paisaje + Puente Construido del nivel (Starter Kit -> A1 -> A2 -> B1 -> B2) */}
        {revealX > 0 && (
          <image
            href={crossing.builtAsset || '/assets/crossing-built.jpg?v=4'}
            x="0"
            y="0"
            width={TILE_IMAGE_WIDTH + 1}
            height={WORLD_HEIGHT}
            preserveAspectRatio="none"
            clipPath={`url(#${clipId})`}
          />
        )}
      </g>

      {/* ============================================================
          CAPA 2B: VEGETACIÓN ALEATORIA (PINOS, ÁRBOLES Y ARBUSTOS ORIGINALES)
      ============================================================ */}
      <DynamicFoliageLayer crossingIndex={crossingIndex} />

      {/* Onda de luz plana al revelar un tramo nuevo */}
      {isWaveHere && revealX > 0 && revealX < TILE_IMAGE_WIDTH && (
        <rect
          x={revealX - 38}
          y="290"
          width="48"
          height="280"
          rx="18"
          fill="#9FF0EB"
          className="db-light-wave"
          pointerEvents="none"
        />
      )}

      {/* Pulso luminoso sobre el sendero curvo derecho al completar el Crossing (Clase 10) */}
      {isCrossingCelebrating && (
        <path
          d="M 1296 356 C 1384 352, 1416 404, 1364 468 C 1314 530, 1344 556, 1440 554"
          fill="none"
          stroke="#7CF2EB"
          strokeWidth="12"
          strokeLinecap="round"
          className="db-path-pulse"
          pointerEvents="none"
        />
      )}

      {/* ============================================================
          CAPA 3: HITOS FIJOS Y CARTELES DEL ESCENARIO
      ============================================================ */}
      {isFirstInLevel && (
        <g pointerEvents="none">
          <text
            x="78"
            y="547"
            textAnchor="middle"
            fill="#2B2115"
            fontSize="12"
            fontWeight="800"
            letterSpacing="0.05em"
            fontFamily="Inter, sans-serif"
          >
            CROSSING 1
          </text>
          <text
            x="78"
            y="562"
            textAnchor="middle"
            fill="#5D472E"
            fontSize="11"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            {crossing.levelIndex === 0 ? 'Inicio' : crossing.levelLabel}
          </text>
        </g>
      )}

      {/* Cartel de madera del siguiente Crossing subido y a la derecha sobre el césped verde claro */}
      {crossing.nextLabel && (
        <CrossingSignpost x={1380} y={276} label={crossing.nextLabel} />
      )}

      {/* Etiquetas fijas solo para los hitos grandes (centradas bajo la Torre y el Gran Arco) */}
      <g pointerEvents="none">
        <text
          x="720"
          y="558"
          textAnchor="middle"
          fill="#F4FBFC"
          fontSize="12.5"
          fontWeight="700"
          letterSpacing="0.02em"
          fontFamily="Inter, sans-serif"
          opacity={effectiveBuiltCount >= 5 ? 0.96 : 0.8}
        >
          Checkpoint
        </text>
        <text
          x="1156"
          y="498"
          textAnchor="middle"
          fill="#F4FBFC"
          fontSize="12.5"
          fontWeight="700"
          letterSpacing="0.02em"
          fontFamily="Inter, sans-serif"
          opacity={effectiveBuiltCount >= 10 ? 0.96 : 0.8}
        >
          Bridge Check
        </text>
      </g>

      {/* ============================================================
          CAPA 4: ZONAS INTERACTIVAS DE TORRE Y ARCO + GRÚA + ANDAMIO
      ============================================================ */}
      {/* Hitbox invisible sobre toda la Torre Checkpoint para hover/click */}
      <rect
        x="678"
        y="308"
        width="84"
        height="210"
        fill="transparent"
        style={{ cursor: 'pointer' }}
        onMouseEnter={() => onNodeHover(checkpointLesson, crossingIndex)}
        onMouseLeave={onNodeLeave}
        onClick={(e) => {
          e.stopPropagation();
          onNodeClick(checkpointLesson, crossingIndex);
        }}
      />

      {/* Hitbox invisible sobre el Gran Arco Bridge Check para hover/click */}
      <rect
        x="1108"
        y="255"
        width="136"
        height="205"
        fill="transparent"
        style={{ cursor: 'pointer' }}
        onMouseEnter={() => onNodeHover(bridgeCheckLesson, crossingIndex)}
        onMouseLeave={onNodeLeave}
        onClick={(e) => {
          e.stopPropagation();
          onNodeClick(bridgeCheckLesson, crossingIndex);
        }}
      />

      {/* Andamio en blueprint blanco justo en el borde de construcción (oculto en vista completa de profesor) */}
      {!isPreviewBuilt && activeLessonInCrossing && activeLessonInCrossing.number < 10 && (
        <BlueprintScaffolding
          x={revealX}
          y={LOCAL_NODES[activeLessonInCrossing.number - 1].y - 6}
        />
      )}

      {/* Grúa flat sobre la clase activa / en construcción (oculta en vista completa de profesor) */}
      {!isPreviewBuilt && activeLessonInCrossing && (
        <ConstructionCrane
          x={LOCAL_NODES[activeLessonInCrossing.number - 1].x}
          y={LOCAL_NODES[activeLessonInCrossing.number - 1].y}
          isHovered={hoveredLessonId === activeLessonInCrossing.id}
        />
      )}

      {/* ============================================================
          CAPA 5: NODOS CIRCULARES 100% PLANOS (SOLO NÚMERO DENTRO)
      ============================================================ */}
      <g>
        {crossing.lessons.map((lesson, idx) => {
          const node = LOCAL_NODES[idx];
          const status = getLessonStatus(lesson.id);
          const isHovered = hoveredLessonId === lesson.id;
          const isSelected = selectedLessonId === lesson.id;
          const isJustCompleted =
            animState?.completedLessonId === lesson.id && animState?.phase === 'node-close';

          const scaleFactor = isHovered || isSelected ? 1.1 : 1;

          let fill = 'rgba(24, 96, 125, 0.36)';
          let stroke = 'rgba(255, 255, 255, 0.88)';
          let strokeWidth = 2;
          let textColor = '#FFFFFF';

          if (status === 'completed' || isJustCompleted) {
            fill = '#25B8B0';
            stroke = isHovered || isSelected ? '#A6F4EF' : 'none';
            strokeWidth = isHovered || isSelected ? 3 : 0;
            textColor = '#FFFFFF';
          } else if (status === 'active') {
            fill = '#F29F38';
            stroke = isHovered || isSelected ? '#FFE0A3' : 'none';
            strokeWidth = isHovered || isSelected ? 3 : 0;
            textColor = '#13233A';
          } else {
            fill = isHovered || isSelected
              ? 'rgba(37, 184, 176, 0.32)'
              : 'rgba(22, 92, 120, 0.42)';
            stroke = isHovered || isSelected ? '#FFFFFF' : 'rgba(255, 255, 255, 0.86)';
            strokeWidth = isHovered || isSelected ? 2.4 : 1.85;
            textColor = '#FFFFFF';
          }

          const isFadedByWalker = fadedLessonId === lesson.id;

          return (
            <g
              key={lesson.id}
              transform={`translate(${node.x}, ${node.y})`}
              style={{
                cursor: 'pointer',
                opacity: isFadedByWalker ? 0.2 : 1,
                transition: 'opacity 260ms ease',
              }}
              onMouseEnter={() => onNodeHover(lesson, crossingIndex)}
              onMouseLeave={onNodeLeave}
              onClick={(e) => {
                e.stopPropagation();
                onNodeClick(lesson, crossingIndex);
              }}
            >
              {/* Pulso plano tranquilo para clase activa en reposo (se pausa en hover) */}
              {status === 'active' && !isHovered && (
                <circle
                  cx="0"
                  cy="0"
                  r={node.radius}
                  fill="none"
                  stroke="#F5B041"
                  strokeWidth="2.5"
                  className="db-active-pulse"
                />
              )}

              {/* Anillo plano fino en hover o selección */}
              {(isHovered || isSelected) && (
                <circle
                  cx="0"
                  cy="0"
                  r={node.radius + 6}
                  fill="none"
                  stroke={
                    status === 'completed'
                      ? '#9FF0EB'
                      : status === 'active'
                      ? '#FFD479'
                      : '#FFFFFF'
                  }
                  strokeWidth="2"
                  opacity="0.92"
                />
              )}

              {/* Círculo 100% plano + solo el número dentro */}
              <g
                transform={`scale(${scaleFactor})`}
                style={{ transition: 'transform 160ms ease-out' }}
              >
                <circle
                  cx="0"
                  cy="0"
                  r={node.radius}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
                <text
                  x="0"
                  y="1"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={textColor}
                  fontSize={node.number >= 10 ? '15' : '16'}
                  fontWeight="800"
                  fontFamily="Inter, sans-serif"
                  style={{ userSelect: 'none' }}
                >
                  {lesson.number}
                </text>
              </g>
            </g>
          );
        })}
      </g>

      {/* ============================================================
          CAPA 6: NEBLINA DE DESBLOQUEO (FOG OF WAR) EN NIVELES FUTUROS
      ============================================================ */}
      {isFogged && (
        <LevelFogOverlay crossing={crossing} prevLevelName={prevLevelName} />
      )}
    </g>
  );
}
