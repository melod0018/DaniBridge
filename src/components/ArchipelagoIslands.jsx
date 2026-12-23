import React from 'react';
import {
  TILE_WIDTH,
  WORLD_HEIGHT,
  END_CAP_WIDTH,
  BRIDGE_START,
  BRIDGE_END,
} from '../data/mapGeometry';

/**
 * Pino Flat 2D con dos tonos de verde (sin delineados oscuros).
 */
export function FlatPine({ x, y, scale = 1, variant = 0 }) {
  const c1 = variant === 1 ? '#297254' : '#2E7E5B';
  const c2 = variant === 1 ? '#215E45' : '#25694B';
  const c3 = variant === 1 ? '#338864' : '#3A946B';
  const c4 = variant === 1 ? '#287253' : '#2F7D59';
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="8" rx="13" ry="4.5" fill="#63A848" opacity="0.55" />
      <rect x="-3" y="-6" width="6" height="14" rx="2" fill="#7B553A" />
      <polygon points="0,-58 -16,-24 16,-24" fill={c1} />
      <polygon points="0,-58 0,-24 16,-24" fill={c2} />
      <polygon points="0,-42 -21,-10 21,-10" fill={c3} />
      <polygon points="0,-42 0,-10 21,-10" fill={c4} />
      <polygon points="0,-24 -24,1 24,1" fill={c1} />
      <polygon points="0,-24 0,1 24,1" fill={c2} />
    </g>
  );
}

/**
 * Árbol plano de copa redonda con follaje en capas.
 */
export function FlatRoundTree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="11" rx="14" ry="4.5" fill="#63A848" opacity="0.5" />
      <rect x="-3.5" y="-6" width="7" height="18" rx="2.5" fill="#7D563B" />
      <circle cx="-10" cy="-16" r="14" fill="#4C9D55" />
      <circle cx="10" cy="-14" r="13" fill="#3E8A48" />
      <circle cx="0" cy="-26" r="16" fill="#5FB566" />
      <circle cx="-5" cy="-29" r="9" fill="#72C476" />
    </g>
  );
}

/**
 * Arbusto pequeño plano.
 */
function FlatBush({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx="-9" cy="0" r="8" fill="#56A854" />
      <circle cx="8" cy="1" r="7" fill="#499648" />
      <circle cx="0" cy="-4" r="9.5" fill="#68BC62" />
    </g>
  );
}

/**
 * Nube plana multicapa.
 */
export function FlatCloud({ x, y, scale = 1, opacity = 0.94 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d="M -56 12 Q -60 -6 -40 -9 Q -32 -32 -4 -30 Q 18 -30 28 -12 Q 52 -14 56 4 Q 58 18 40 18 L -42 18 Q -58 18 -56 12 Z"
        fill="#F5FBFC"
      />
      <path
        d="M -48 11 L 44 11 Q 52 11 54 6 Q 55 18 40 18 L -42 18 Q -52 18 -53 11 Z"
        fill="#D9EDF4"
      />
    </g>
  );
}

/**
 * Letrero plano de madera para CROSSING 2, CROSSING 3, CROSSING 4.
 */
function CrossingSignpost({ x, y, label }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx="0" cy="31" rx="14" ry="4" fill="#63A848" opacity="0.45" />
      <rect x="-3.5" y="7" width="7" height="24" rx="2" fill="#8A5D3B" />
      <rect x="-52" y="-15" width="104" height="25" rx="4" fill="#DDA15B" />
      <rect x="-52" y="4" width="104" height="6" rx="2" fill="#BA7F3E" />
      <circle cx="-43" cy="-5" r="1.8" fill="#8A5D3B" />
      <circle cx="43" cy="-5" r="1.8" fill="#8A5D3B" />
      <text
        x="0"
        y="1.5"
        textAnchor="middle"
        fill="#2A1B0E"
        fontSize="11.5"
        fontWeight="800"
        letterSpacing="0.06em"
        fontFamily="Inter, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

/**
 * Río continuo de una sola pieza para todo el archipiélago (cero costuras).
 */
export function RiverBackdrop({ crossingCount, totalWorldWidth }) {
  return (
    <g>
      <defs>
        <linearGradient id="db-river-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2894B0" />
          <stop offset="48%" stopColor="#217E9D" />
          <stop offset="100%" stopColor="#196684" />
        </linearGradient>
      </defs>

      {/* Fondo de río continuo */}
      <rect x="0" y="0" width={totalWorldWidth} height={WORLD_HEIGHT} fill="url(#db-river-depth)" />

      {/* Bandas y ondas planas repartidas orgánicamente por cada río */}
      {Array.from({ length: crossingCount }).map((_, idx) => {
        const ox = idx * TILE_WIDTH;
        const shift = (idx % 2) * 24;
        return (
          <g key={idx} transform={`translate(${ox}, 0)`} opacity="0.34">
            <rect x={310 + shift} y="82" width="165" height="6" rx="3" fill="#5BC1D6" />
            <rect x={690 - shift} y="138" width="140" height="6" rx="3" fill="#5BC1D6" />
            <rect x={470 + shift} y="218" width="190" height="7" rx="3.5" fill="#46AEC7" />
            <rect x={850 - shift} y="268" width="150" height="6" rx="3" fill="#46AEC7" />
            <rect x={360 + shift} y="328" width="120" height="6" rx="3" fill="#46AEC7" />
            <rect x={340 - shift} y="632" width="210" height="7" rx="3.5" fill="#3294B2" />
            <rect x={760 + shift} y="608" width="175" height="6" rx="3" fill="#3294B2" />
            <rect x={540 - shift} y="712" width="240" height="7" rx="3.5" fill="#13526C" />
            <rect x={920 + shift} y="736" width="160" height="6" rx="3" fill="#3294B2" />
            <rect x={280 + shift} y="766" width="135" height="5" rx="2.5" fill="#3294B2" />
          </g>
        );
      })}
    </g>
  );
}

/**
 * Isla inicial a la izquierda de Crossing 1 (con acantilados facetados, calas y plaza CROSSING 1 - Inicio).
 */
export function StartIsland() {
  return (
    <g>
      {/* Agua somera / espuma costera */}
      <path
        d="M 0 0 L 315 0 C 300 72, 268 128, 254 196 C 242 252, 206 300, 198 358 C 192 410, 260 462, 258 542 C 256 612, 316 670, 326 742 C 330 774, 336 798, 342 820 L 0 820 Z"
        fill="#399FBC"
      />
      <path
        d="M 0 0 L 296 0 C 282 70, 252 126, 238 192 C 228 248, 192 296, 184 354 C 178 408, 246 460, 244 542 C 242 610, 300 668, 310 740 C 314 774, 320 798, 326 820 L 0 820 Z"
        fill="#6BC8DA"
        opacity="0.45"
      />

      {/* Acantilado principal tierra mate */}
      <path
        d="M 0 0 L 284 0 C 270 68, 242 124, 228 190 C 218 246, 182 294, 174 352 C 168 406, 236 458, 234 542 C 232 608, 290 666, 300 738 C 304 772, 310 798, 314 820 L 0 820 Z"
        fill="#B6794F"
      />

      {/* Facetas geométricas de luz y sombra en el acantilado */}
      <polygon points="242,124 270,68 250,62 222,122" fill="#C98D62" />
      <polygon points="182,294 218,246 202,240 166,292" fill="#9A613D" />
      <polygon points="234,542 236,458 216,466 214,542" fill="#9A613D" />
      <polygon points="232,608 290,666 270,676 214,614" fill="#945B38" />
      <polygon points="290,666 300,738 280,742 270,676" fill="#C78A5F" />

      {/* Meseta superior de césped verde mate */}
      <path
        d="M 0 0 L 256 0 C 242 64, 214 118, 200 182 C 190 238, 156 284, 150 342 C 144 396, 220 448, 222 534 C 224 598, 272 652, 280 726 C 284 762, 288 792, 292 820 L 0 820 Z"
        fill="#7CC35C"
      />

      {/* Relieves de césped */}
      <path d="M 0 18 C 86 14, 162 42, 212 104 C 168 134, 84 142, 0 128 Z" fill="#93D272" />
      <path d="M 0 628 C 98 616, 198 656, 266 742 L 274 820 L 0 820 Z" fill="#6BB24E" />

      {/* Plaza de inicio + sendero único hacia BRIDGE_START */}
      <ellipse cx="96" cy="566" rx="72" ry="36" fill="#E3C789" />
      <ellipse cx="96" cy="562" rx="65" ry="30" fill="#F2DFAC" />
      <path
        d={`M 142 556 C 176 551, 202 546, ${BRIDGE_START.x + 4} ${BRIDGE_START.y}`}
        fill="none"
        stroke="#E3C789"
        strokeWidth="36"
        strokeLinecap="round"
      />
      <path
        d={`M 142 556 C 176 551, 202 546, ${BRIDGE_START.x + 4} ${BRIDGE_START.y}`}
        fill="none"
        stroke="#F2DFAC"
        strokeWidth="28"
        strokeLinecap="round"
      />

      {/* Etiqueta fija: CROSSING 1 - Inicio */}
      <text
        x="96"
        y="559"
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
        x="96"
        y="575"
        textAnchor="middle"
        fill="#5D472E"
        fontSize="11"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        Inicio
      </text>

      {/* Vegetación y nubes */}
      <FlatPine x={46} y={108} scale={0.95} />
      <FlatPine x={106} y={96} scale={1.12} variant={1} />
      <FlatRoundTree x={166} y={128} scale={0.92} />
      <FlatPine x={198} y={84} scale={0.85} />
      <FlatBush x={134} y={156} scale={0.9} />

      <FlatPine x={56} y={322} scale={1.06} variant={1} />
      <FlatRoundTree x={112} y={366} scale={0.9} />
      <FlatBush x={78} y={396} scale={0.85} />

      <FlatPine x={58} y={696} scale={1.08} />
      <FlatRoundTree x={128} y={726} scale={0.98} />
      <FlatPine x={198} y={718} scale={1.0} variant={1} />
      <FlatPine x={242} y={774} scale={0.88} />
      <FlatBush x={166} y={766} scale={0.92} />

      <FlatCloud x={84} y={214} scale={0.95} />
      <FlatCloud x={72} y={772} scale={0.78} opacity={0.88} />
    </g>
  );
}

/**
 * Isla divisoria COMPLETA de una sola pieza entre Crossing N y Crossing N+1.
 * Se dibuja centrada en boundaryX = (crossingIndex + 1) * TILE_WIDTH sin ningún corte vertical.
 * Incluye un único sendero curvo continuo en S desde Bridge Check (Clase 10) hasta Clase 1.
 */
export function ConnectorIsland({
  boundaryX,
  nextCrossingLabel,
  isCelebrating,
  variantIndex = 0,
}) {
  // Puntos exactos de conexión del sendero relativos a boundaryX:
  // Salida de Bridge Check del Crossing anterior: (BRIDGE_END.x - TILE_WIDTH, BRIDGE_END.y) = (-234, 388)
  // Entrada a Clase 1 del siguiente Crossing: (BRIDGE_START.x, BRIDGE_START.y) = (+224, 542)
  const pathStartX = BRIDGE_END.x - TILE_WIDTH;
  const pathStartY = BRIDGE_END.y;
  const pathEndX = BRIDGE_START.x;
  const pathEndY = BRIDGE_START.y;

  const continuousSandPath = `M ${pathStartX - 4} ${pathStartY} C ${pathStartX + 95} ${pathStartY - 10}, -60 402, -4 468 C 46 528, 124 552, ${pathEndX + 4} ${pathEndY}`;

  const cloudOffset = (variantIndex % 2) * 18;

  return (
    <g transform={`translate(${boundaryX}, 0)`}>
      {/* ============================================================
          1. AGUA SOMERA Y ESPUMA ALREDEDOR DE TODA LA ISLA COMPLETA
      ============================================================ */}
      <path
        d="M -365 0 L 310 0 C 292 84, 258 148, 246 218 C 236 276, 198 320, 196 382 C 194 438, 258 478, 254 544 C 250 618, 308 678, 318 748 C 322 778, 326 800, 330 820 L -345 820 C -332 752, -296 688, -264 624 C -234 562, -206 492, -208 424 C -210 356, -242 296, -266 232 C -292 162, -334 86, -365 0 Z"
        fill="#399FBC"
      />
      <path
        d="M -348 0 L 292 0 C 276 80, 244 144, 232 214 C 222 272, 184 316, 182 378 C 180 434, 244 474, 240 544 C 236 614, 294 674, 304 744 C 308 776, 312 800, 316 820 L -328 820 C -316 750, -280 686, -250 622 C -220 560, -194 490, -196 422 C -198 354, -228 294, -252 230 C -278 160, -318 84, -348 0 Z"
        fill="#6BC8DA"
        opacity="0.45"
      />

      {/* ============================================================
          2. ACANTILADOS FACETADOS CONTINUOS (UNA SOLA PIEZA SIN CORTE)
      ============================================================ */}
      <path
        d="M -334 0 L 278 0 C 262 78, 232 142, 220 212 C 210 270, 174 314, 172 376 C 170 432, 234 472, 230 544 C 226 612, 284 672, 294 742 C 298 774, 302 800, 306 820 L -314 820 C -302 748, -268 684, -238 620 C -208 558, -184 488, -186 420 C -188 352, -218 292, -242 228 C -268 158, -306 82, -334 0 Z"
        fill="#B6794F"
      />

      {/* Facetas tierra mate en costa izquierda de la isla */}
      <polygon points="-334,0 -306,82 -282,76 -304,0" fill="#C98D62" />
      <polygon points="-268,158 -242,228 -220,222 -246,152" fill="#9A613D" />
      <polygon points="-218,292 -188,352 -166,348 -196,288" fill="#C98D62" />
      <polygon points="-186,420 -208,558 -186,554 -166,422" fill="#945B38" />
      <polygon points="-238,620 -268,684 -244,688 -216,624" fill="#C78A5F" />
      <polygon points="-268,684 -314,820 -286,820 -244,688" fill="#945B38" />

      {/* Facetas tierra mate en costa derecha de la isla */}
      <polygon points="278,0 262,78 238,72 252,0" fill="#9A613D" />
      <polygon points="232,142 220,212 196,206 210,136" fill="#C98D62" />
      <polygon points="174,314 172,376 196,374 198,314" fill="#945B38" />
      <polygon points="234,472 230,544 208,544 212,474" fill="#9A613D" />
      <polygon points="226,612 284,672 260,678 206,618" fill="#945B38" />
      <polygon points="284,672 306,820 278,820 260,678" fill="#C78A5F" />

      {/* ============================================================
          3. MESETA SUPERIOR DE CÉSPED CONTINUA (ZERO SEAM)
      ============================================================ */}
      <path
        d="M -296 0 L 246 0 C 232 72, 202 134, 192 202 C 182 260, 148 304, 148 364 C 148 418, 218 462, 220 536 C 222 602, 266 658, 274 730 C 278 766, 282 794, 284 820 L -278 820 C -266 746, -236 680, -208 616 C -180 554, -162 486, -166 418 C -170 350, -196 288, -218 224 C -242 154, -274 78, -296 0 Z"
        fill="#7CC35C"
      />

      {/* Relieves orgánicos suaves de césped (completamente continuos) */}
      <path
        d="M -226 36 C -130 14, 90 12, 198 54 C 176 132, 82 156, -24 152 C -126 148, -202 118, -226 36 Z"
        fill="#93D272"
      />
      <path
        d="M -234 656 C -132 612, 96 610, 232 678 L 258 820 L -256 820 Z"
        fill="#6BB24E"
      />
      <ellipse cx="-18" cy="480" rx="115" ry="52" fill="#88CC68" opacity="0.55" />

      {/* ============================================================
          4. SENDERO ÚNICO CURVO DE ARENA EN UN SOLO TRAZO
      ============================================================ */}
      <path
        d={continuousSandPath}
        fill="none"
        stroke="#E3C789"
        strokeWidth="38"
        strokeLinecap="round"
      />
      <path
        d={continuousSandPath}
        fill="none"
        stroke="#F2DFAC"
        strokeWidth="30"
        strokeLinecap="round"
      />
      {/* Piedritas decorativas planas junto al sendero */}
      <ellipse cx="-96" cy="434" rx="6" ry="3.5" fill="#D5BA7F" />
      <ellipse cx="-82" cy="442" rx="4" ry="2.5" fill="#D5BA7F" />
      <ellipse cx="76" cy="496" rx="5.5" ry="3" fill="#D5BA7F" />

      {/* Pulso luminoso continuo al completar el Crossing anterior */}
      {isCelebrating && (
        <path
          d={continuousSandPath}
          fill="none"
          stroke="#7CF2EB"
          strokeWidth="12"
          strokeLinecap="round"
          className="db-path-pulse"
        />
      )}

      {/* Letrero de madera del siguiente Crossing */}
      <CrossingSignpost x={-94} y={338} label={nextCrossingLabel} />

      {/* ============================================================
          5. VEGETACIÓN DENSA Y NUBES PLANAS
      ============================================================ */}
      {/* Bosquecillo superior */}
      <FlatPine x={-216} y={96} scale={0.94} />
      <FlatPine x={-162} y={76} scale={1.1} variant={1} />
      <FlatRoundTree x={-102} y={118} scale={0.96} />
      <FlatPine x={-26} y={88} scale={1.04} />
      <FlatPine x={56} y={108} scale={0.95} variant={1} />
      <FlatRoundTree x={122} y={92} scale={1.02} />
      <FlatPine x={182} y={118} scale={0.96} />
      <FlatBush x={-132} y={146} scale={0.9} />
      <FlatBush x={14} y={136} scale={0.85} />

      {/* Vegetación zona media */}
      <FlatPine x={-144} y={248} scale={0.92} variant={1} />
      <FlatRoundTree x={-64} y={258} scale={0.88} />
      <FlatPine x={88} y={266} scale={1.02} />
      <FlatRoundTree x={132} y={334} scale={0.86} />
      <FlatBush x={54} y={322} scale={0.85} />
      <FlatBush x={-114} y={482} scale={0.92} />

      {/* Bosquecillo inferior */}
      <FlatPine x={-172} y={626} scale={1.05} />
      <FlatRoundTree x={-108} y={668} scale={0.98} />
      <FlatPine x={-42} y={642} scale={1.08} variant={1} />
      <FlatPine x={34} y={692} scale={0.96} />
      <FlatRoundTree x={112} y={664} scale={1.0} />
      <FlatPine x={176} y={702} scale={1.06} variant={1} />
      <FlatPine x={224} y={762} scale={0.9} />
      <FlatPine x={-208} y={744} scale={0.96} variant={1} />
      <FlatBush x={-72} y={732} scale={0.95} />
      <FlatBush x={76} y={746} scale={0.9} />

      {/* Nubes mullidas planas */}
      <FlatCloud x={-36 + cloudOffset} y={178} scale={1.05} />
      <FlatCloud x={108 - cloudOffset * 0.5} y={214} scale={0.74} opacity={0.88} />
      <FlatCloud x={-136 + cloudOffset * 0.6} y={752} scale={0.86} opacity={0.88} />
    </g>
  );
}

/**
 * Isla final a la derecha del último Crossing (CROSSING 4).
 */
export function EndIsland({ crossingCount, isCelebrating }) {
  const boundaryX = crossingCount * TILE_WIDTH;
  const pathStartX = BRIDGE_END.x - TILE_WIDTH;
  const pathStartY = BRIDGE_END.y;
  const endPath = `M ${pathStartX - 4} ${pathStartY} C ${pathStartX + 95} ${pathStartY - 8}, -52 406, 26 462 C 88 506, 152 512, 226 508`;

  return (
    <g transform={`translate(${boundaryX}, 0)`}>
      {/* Agua somera */}
      <path
        d={`M -365 0 L ${END_CAP_WIDTH} 0 L ${END_CAP_WIDTH} 820 L -345 820 C -332 752, -296 688, -264 624 C -234 562, -206 492, -208 424 C -210 356, -242 296, -266 232 C -292 162, -334 86, -365 0 Z`}
        fill="#399FBC"
      />
      <path
        d={`M -348 0 L ${END_CAP_WIDTH} 0 L ${END_CAP_WIDTH} 820 L -328 820 C -316 750, -280 686, -250 622 C -220 560, -194 490, -196 422 C -198 354, -228 294, -252 230 C -278 160, -318 84, -348 0 Z`}
        fill="#6BC8DA"
        opacity="0.45"
      />
      {/* Acantilado */}
      <path
        d={`M -334 0 L ${END_CAP_WIDTH} 0 L ${END_CAP_WIDTH} 820 L -314 820 C -302 748, -268 684, -238 620 C -208 558, -184 488, -186 420 C -188 352, -218 292, -242 228 C -268 158, -306 82, -334 0 Z`}
        fill="#B6794F"
      />
      <polygon points="-268,158 -242,228 -220,222 -246,152" fill="#9A613D" />
      <polygon points="-186,420 -208,558 -186,554 -166,422" fill="#945B38" />
      <polygon points="-268,684 -314,820 -286,820 -244,688" fill="#945B38" />

      {/* Césped */}
      <path
        d={`M -296 0 L ${END_CAP_WIDTH} 0 L ${END_CAP_WIDTH} 820 L -278 820 C -266 746, -236 680, -208 616 C -180 554, -162 486, -166 418 C -170 350, -196 288, -218 224 C -242 154, -274 78, -296 0 Z`}
        fill="#7CC35C"
      />
      <path
        d={`M -226 36 C -110 14, 140 16, ${END_CAP_WIDTH} 42 L ${END_CAP_WIDTH} 166 C 140 176, -136 154, -226 36 Z`}
        fill="#93D272"
      />
      <path
        d={`M -234 656 C -112 612, 140 622, ${END_CAP_WIDTH} 642 L ${END_CAP_WIDTH} 820 L -256 820 Z`}
        fill="#6BB24E"
      />

      {/* Sendero hacia plaza CROSSING 4 */}
      <path d={endPath} fill="none" stroke="#E3C789" strokeWidth="38" strokeLinecap="round" />
      <path d={endPath} fill="none" stroke="#F2DFAC" strokeWidth="30" strokeLinecap="round" />
      {isCelebrating && (
        <path
          d={endPath}
          fill="none"
          stroke="#7CF2EB"
          strokeWidth="12"
          strokeLinecap="round"
          className="db-path-pulse"
        />
      )}

      <ellipse cx="226" cy="508" rx="64" ry="30" fill="#E3C789" />
      <ellipse cx="226" cy="505" rx="58" ry="26" fill="#F2DFAC" />
      <text
        x="226"
        y="503"
        textAnchor="middle"
        fill="#2B2115"
        fontSize="12"
        fontWeight="800"
        letterSpacing="0.05em"
        fontFamily="Inter, sans-serif"
      >
        {`CROSSING ${crossingCount + 1}`}
      </text>
      <text
        x="226"
        y="518"
        textAnchor="middle"
        fill="#664F34"
        fontSize="10.5"
        fontWeight="600"
        fontFamily="Inter, sans-serif"
      >
        Próximamente
      </text>

      <CrossingSignpost x={-94} y={338} label={`CROSSING ${crossingCount + 1}`} />

      <FlatPine x={-196} y={96} scale={0.96} />
      <FlatRoundTree x={-112} y={122} scale={0.98} />
      <FlatPine x={18} y={108} scale={1.06} variant={1} />
      <FlatRoundTree x={136} y={134} scale={0.94} />
      <FlatPine x={238} y={114} scale={1.08} />
      <FlatPine x={-166} y={644} scale={1.04} />
      <FlatRoundTree x={-64} y={688} scale={0.96} />
      <FlatPine x={84} y={672} scale={1.06} variant={1} />
      <FlatRoundTree x={214} y={718} scale={0.96} />
      <FlatCloud x={-26} y={184} scale={1.02} />
      <FlatCloud x={210} y={288} scale={0.9} opacity={0.9} />
    </g>
  );
}
