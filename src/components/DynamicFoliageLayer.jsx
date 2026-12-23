import React, { useMemo } from 'react';

/* ============================================================
   4 PALETAS DE VERDE MATE ARMÓNICAS (VARIACIÓN INDIVIDUAL)
============================================================ */
const PALETTES = {
  coolPine: {
    base: '#2B775A',
    light: '#3A906E',
    hi: '#4DA681',
    stroke: '#1E5641',
  },
  midForest: {
    base: '#398A54',
    light: '#4CA163',
    hi: '#65B976',
    stroke: '#28663D',
  },
  softOlive: {
    base: '#549B49',
    light: '#6BB35A',
    hi: '#82C76D',
    stroke: '#3C7334',
  },
  sunnyMeadow: {
    base: '#489C50',
    light: '#61B662',
    hi: '#7ACA75',
    stroke: '#33743A',
  },
};

/* ============================================================
   14 SILUETAS BOTÁNICAS Y DE TERRENO SVG (CERO RECORTES)
============================================================ */

function PineWide({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="18" ry="5.8" fill="rgba(20, 56, 24, 0.14)" />
      <rect x="-3.2" y="-11" width="6.4" height="13" rx="2" fill="#6D482E" stroke="#4D321F" strokeWidth="1" />
      <path d="M 0 -30 L -21 -8 Q 0 -3 21 -8 Z" fill={p.base} stroke={p.stroke} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M 0 -30 L -21 -8 Q -6 -4 0 -5 Z" fill={p.light} />
      <path d="M 0 -48 L -17 -22 Q 0 -17 17 -22 Z" fill={p.base} stroke={p.stroke} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M 0 -48 L -17 -22 Q -5 -18 0 -19 Z" fill={p.light} />
      <path d="M 0 -66 L -12 -38 Q 0 -34 12 -38 Z" fill={p.light} stroke={p.stroke} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M 0 -66 L -12 -38 Q -4 -35 0 -36 Z" fill={p.hi} />
    </g>
  );
}

function PineTall({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="13" ry="4.5" fill="rgba(20, 56, 24, 0.14)" />
      <rect x="-2.5" y="-10" width="5" height="12" rx="1.8" fill="#6D482E" stroke="#4D321F" strokeWidth="1" />
      <path
        d="M 0 -68 C -5 -44, -14 -22, -14 -9 Q 0 -4 14 -9 C 14 -22, 5 -44, 0 -68 Z"
        fill={p.base}
        stroke={p.stroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M 0 -68 C -5 -44, -14 -22, -14 -9 Q -5 -6 0 -6 Z" fill={p.light} />
    </g>
  );
}

function PineAsym({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="1" cy="2" rx="15" ry="5" fill="rgba(20, 56, 24, 0.14)" />
      <path d="M -2 2 L -1 -12 L 3 -12 L 3.5 2 Z" fill="#6D482E" stroke="#4D321F" strokeWidth="1" />
      <path d="M 2 -28 L -17 -9 Q 1 -4 18 -11 Z" fill={p.base} stroke={p.stroke} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M 2 -28 L -17 -9 Q -4 -6 1 -6 Z" fill={p.light} />
      <path d="M 4 -46 L -13 -22 Q 2 -18 15 -24 Z" fill={p.base} stroke={p.stroke} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M 4 -46 L -13 -22 Q -2 -19 2 -20 Z" fill={p.light} />
      <path d="M 6 -60 L -8 -36 Q 3 -33 12 -38 Z" fill={p.light} stroke={p.stroke} strokeWidth="1.2" strokeLinejoin="round" />
    </g>
  );
}

function PineYoung({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="1.5" rx="11" ry="3.8" fill="rgba(20, 56, 24, 0.13)" />
      <rect x="-2" y="-8" width="4" height="10" rx="1.4" fill="#6D482E" stroke="#4D321F" strokeWidth="0.9" />
      <path d="M 0 -24 L -12 -6 Q 0 -2 12 -6 Z" fill={p.base} stroke={p.stroke} strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M 0 -38 L -9 -17 Q 0 -13 9 -17 Z" fill={p.light} stroke={p.stroke} strokeWidth="1.15" strokeLinejoin="round" />
    </g>
  );
}

function TreeOak({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="20" ry="6" fill="rgba(20, 56, 24, 0.14)" />
      <path
        d="M -4 2 L -3.2 -19 L -10 -27 L -6.5 -29 L -1 -22 L 4 -28 L 7.5 -26 L 3.2 -18 L 4 2 Z"
        fill="#6D482E"
        stroke="#4D321F"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M -20 -25 C -29 -27, -29 -42, -18 -45 C -16 -58, 6 -62, 16 -52 C 28 -51, 30 -34, 21 -27 C 16 -19, -13 -19, -20 -25 Z"
        fill={p.base}
        stroke={p.stroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M -17 -29 C -24 -31, -24 -41, -15 -44 C -14 -54, 4 -57, 12 -49 C 5 -42, -5 -34, -17 -29 Z"
        fill={p.light}
      />
      <ellipse cx="-7" cy="-46" rx="7" ry="4" fill={p.hi} opacity="0.72" />
    </g>
  );
}

function TreeDouble({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="16" ry="5" fill="rgba(20, 56, 24, 0.14)" />
      <rect x="-2.8" y="-22" width="5.6" height="24" rx="2" fill="#6D482E" stroke="#4D321F" strokeWidth="1" />
      {/* Copa inferior ancha */}
      <ellipse cx="0" cy="-28" rx="18" ry="12" fill={p.base} stroke={p.stroke} strokeWidth="1.2" />
      <path d="M -16 -29 C -14 -37, -2 -39, 4 -37 C -3 -31, -10 -28, -16 -29 Z" fill={p.light} />
      {/* Copa superior pequeña */}
      <circle cx="-2" cy="-46" r="12" fill={p.light} stroke={p.stroke} strokeWidth="1.2" />
      <ellipse cx="-5" cy="-49" rx="5.5" ry="3.6" fill={p.hi} opacity="0.75" />
    </g>
  );
}

function TreeCypress({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="11" ry="4" fill="rgba(20, 56, 24, 0.13)" />
      <rect x="-2.2" y="-14" width="4.4" height="16" rx="1.6" fill="#6D482E" stroke="#4D321F" strokeWidth="1" />
      <path
        d="M 0 -64 C -9 -56, -12 -32, -10 -18 C -8 -11, 8 -11, 10 -18 C 12 -32, 9 -56, 0 -64 Z"
        fill={p.base}
        stroke={p.stroke}
        strokeWidth="1.2"
      />
      <path d="M 0 -64 C -9 -56, -12 -32, -10 -18 C -8 -13, -2 -13, 0 -14 Z" fill={p.light} />
    </g>
  );
}

function TreeIrregular({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="17" ry="5.2" fill="rgba(20, 56, 24, 0.14)" />
      <path d="M -3 2 L -2 -20 L 2.5 -20 L 3.5 2 Z" fill="#6D482E" stroke="#4D321F" strokeWidth="1" />
      <path
        d="M -18 -26 C -22 -36, -12 -46, -2 -44 C 4 -54, 18 -51, 19 -39 C 25 -34, 21 -21, 10 -20 C 2 -18, -14 -19, -18 -26 Z"
        fill={p.base}
        stroke={p.stroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M -15 -28 C -18 -36, -10 -43, -1 -42 C 4 -49, 13 -48, 15 -40 C 7 -36, -4 -31, -15 -28 Z"
        fill={p.light}
      />
    </g>
  );
}

function TreeMeadow({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="13" ry="4.2" fill="rgba(20, 56, 24, 0.13)" />
      <rect x="-2.3" y="-14" width="4.6" height="16" rx="1.6" fill="#6D482E" stroke="#4D321F" strokeWidth="1" />
      <circle cx="0" cy="-27" r="14.5" fill={p.base} stroke={p.stroke} strokeWidth="1.2" />
      <path d="M -12 -28 A 12 12 0 0 1 8 -36 C 2 -30, -5 -26, -12 -28 Z" fill={p.light} />
      <ellipse cx="-4" cy="-33" rx="4.5" ry="2.8" fill={p.hi} opacity="0.7" />
    </g>
  );
}

function BushWide({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(20, 56, 24, 0.13)" />
      <path
        d="M -23 1 C -27 -6, -19 -14, -11 -13 C -9 -22, 5 -24, 11 -15 C 20 -16, 26 -8, 22 1 C 14 4, -14 4, -23 1 Z"
        fill={p.base}
        stroke={p.stroke}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M -18 -2 C -21 -7, -16 -12, -10 -11 C -8 -18, 2 -20, 7 -14 C 1 -10, -8 -6, -18 -2 Z"
        fill={p.light}
      />
    </g>
  );
}

function BushSmall({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="1.5" rx="13.5" ry="4" fill="rgba(20, 56, 24, 0.12)" />
      <path
        d="M -13 1 C -15 -5, -9 -11, -3 -10 C 0 -14, 9 -13, 12 -6 C 14 -2, 13 1, 10 2 C 4 3, -6 3, -13 1 Z"
        fill={p.base}
        stroke={p.stroke}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <ellipse cx="-3" cy="-6" rx="5" ry="2.8" fill={p.light} opacity="0.85" />
    </g>
  );
}

function BushFlower({ x, y, sx, sy, flip, p }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="20" ry="5.2" fill="rgba(20, 56, 24, 0.13)" />
      <path
        d="M -19 1 C -22 -6, -15 -13, -8 -12 C -5 -20, 7 -20, 11 -12 C 18 -12, 22 -5, 19 1 C 12 4, -12 4, -19 1 Z"
        fill={p.base}
        stroke={p.stroke}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M -15 -2 C -17 -7, -12 -11, -6 -10 C -4 -16, 4 -17, 7 -11 C 2 -8, -7 -5, -15 -2 Z"
        fill={p.light}
      />
      {/* Florecitas planas crema/dorado muy sutiles */}
      <circle cx="-9" cy="-7" r="2.1" fill="#F8E7A2" />
      <circle cx="2" cy="-12" r="2.2" fill="#FFF4CC" />
      <circle cx="10" cy="-6" r="1.9" fill="#F5C969" />
      <circle cx="-2" cy="-4" r="1.7" fill="#FFF4CC" />
    </g>
  );
}

function RockFlat({ x, y, sx, sy, flip }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="0" cy="2" rx="14" ry="4.5" fill="rgba(20, 56, 24, 0.14)" />
      <path
        d="M -13 1 L -10 -8 L -1 -12 L 10 -7 L 13 1 Q 0 4 -13 1 Z"
        fill="#A4A096"
        stroke="#736F66"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <polygon points="-10,-8 -1,-12 2,-3 -12,0" fill="#BDB8AD" />
    </g>
  );
}

function Pebbles({ x, y, sx, sy, flip }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx * flip}, ${sy})`}>
      <ellipse cx="-6" cy="0" rx="5.5" ry="3.2" fill="#ABA69B" stroke="#78746B" strokeWidth="0.9" />
      <ellipse cx="5" cy="2" rx="4.5" ry="2.6" fill="#9A958B" stroke="#706C64" strokeWidth="0.9" />
      <ellipse cx="1" cy="-3.5" rx="3.2" ry="2" fill="#BEB9AE" stroke="#78746B" strokeWidth="0.8" />
    </g>
  );
}

/* ============================================================
   19 PUNTOS ESCÉNICOS CURADOS (SEGUROS SOBRE CÉSPED VERDE CLARO)
============================================================ */
const SCENIC_ANCHORS = [
  // Península superior izquierda (5 puntos)
  { x: 46, y: 175, zone: 'ul' },
  { x: 118, y: 145, zone: 'ul' },
  { x: 205, y: 176, zone: 'ul' },
  { x: 286, y: 222, zone: 'ul' },
  { x: 96, y: 294, zone: 'ul' },

  // Península inferior izquierda (4 puntos)
  { x: 64, y: 656, zone: 'll' },
  { x: 148, y: 722, zone: 'll' },
  { x: 248, y: 762, zone: 'll' },
  { x: 334, y: 782, zone: 'll' },

  // Pradera superior derecha (6 puntos, todos y >= 94 para cero recorte arriba)
  { x: 785, y: 94, zone: 'ur' },
  { x: 896, y: 122, zone: 'ur' },
  { x: 1004, y: 108, zone: 'ur' },
  { x: 1106, y: 162, zone: 'ur' },
  { x: 1218, y: 138, zone: 'ur' },
  { x: 1334, y: 198, zone: 'ur' },

  // Pradera inferior derecha (4 puntos)
  { x: 1214, y: 642, zone: 'lr' },
  { x: 1318, y: 628, zone: 'lr' },
  { x: 1272, y: 734, zone: 'lr' },
  { x: 1378, y: 758, zone: 'lr' },
];

/* ============================================================
   RECETAS DE BOSQUECILLOS (3 A 5 ELEMENTOS POR GRUPO)
============================================================ */
const CLUSTER_RECIPES = {
  'alpine-grove': [
    { type: 'pine-tall', dx: -20, dy: -8, s: 0.96 },
    { type: 'pine-wide', dx: 4, dy: -2, s: 1.04 },
    { type: 'pine-young', dx: 22, dy: 4, s: 0.92 },
    { type: 'rock-flat', dx: -12, dy: 10, s: 0.85 },
  ],
  'pine-ridge': [
    { type: 'pine-asym', dx: -16, dy: -6, s: 0.98 },
    { type: 'pine-tall', dx: 8, dy: -10, s: 0.94 },
    { type: 'bush-small', dx: 18, dy: 5, s: 0.95 },
    { type: 'pebbles', dx: -4, dy: 9, s: 0.9 },
  ],
  'oak-meadow': [
    { type: 'tree-oak', dx: -8, dy: -4, s: 1.0 },
    { type: 'tree-cypress', dx: 19, dy: -8, s: 0.9 },
    { type: 'bush-flower', dx: -18, dy: 9, s: 0.92 },
    { type: 'bush-small', dx: 12, dy: 8, s: 0.88 },
  ],
  'mixed-copse': [
    { type: 'pine-wide', dx: -18, dy: -6, s: 0.94 },
    { type: 'tree-double', dx: 10, dy: -2, s: 0.96 },
    { type: 'bush-wide', dx: -4, dy: 10, s: 0.88 },
    { type: 'pebbles', dx: 22, dy: 8, s: 0.9 },
  ],
  'lush-grove': [
    { type: 'tree-irregular', dx: -14, dy: -6, s: 1.0 },
    { type: 'tree-oak', dx: 14, dy: 0, s: 0.92 },
    { type: 'tree-meadow', dx: -26, dy: 4, s: 0.84 },
    { type: 'bush-flower', dx: 0, dy: 11, s: 0.94 },
  ],
  'cypress-rock': [
    { type: 'tree-cypress', dx: -12, dy: -6, s: 0.98 },
    { type: 'tree-meadow', dx: 12, dy: 0, s: 0.92 },
    { type: 'rock-flat', dx: -2, dy: 9, s: 0.9 },
  ],
  'flower-patch': [
    { type: 'bush-flower', dx: -8, dy: 0, s: 0.98 },
    { type: 'bush-wide', dx: 14, dy: 4, s: 0.86 },
    { type: 'pebbles', dx: -20, dy: 6, s: 0.88 },
  ],
  'rocky-shrub': [
    { type: 'rock-flat', dx: -10, dy: 0, s: 0.95 },
    { type: 'bush-small', dx: 8, dy: 2, s: 0.95 },
    { type: 'pine-young', dx: 20, dy: -4, s: 0.85 },
  ],
  open: [],
};

/* ============================================================
   PERSONALIDAD / BIOMA DISTINTO POR CROSSING
   - Crossing 1 (idx % 3 === 0): Pinar de Montaña
   - Crossing 2 (idx % 3 === 1): Pradera Mixta
   - Crossing 3 (idx % 3 === 2): Colinas Frondosas
============================================================ */
const CROSSING_BIOMES = [
  {
    name: 'alpine',
    palettes: ['coolPine', 'coolPine', 'midForest', 'softOlive'],
    recipes: ['alpine-grove', 'alpine-grove', 'pine-ridge', 'pine-ridge', 'rocky-shrub', 'mixed-copse', 'open'],
  },
  {
    name: 'mixed',
    palettes: ['midForest', 'sunnyMeadow', 'coolPine', 'softOlive'],
    recipes: ['oak-meadow', 'mixed-copse', 'pine-ridge', 'flower-patch', 'cypress-rock', 'lush-grove', 'open'],
  },
  {
    name: 'lush',
    palettes: ['softOlive', 'sunnyMeadow', 'midForest', 'softOlive'],
    recipes: ['lush-grove', 'lush-grove', 'oak-meadow', 'flower-patch', 'mixed-copse', 'cypress-rock', 'open'],
  },
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateBiomeFoliage(crossingIndex) {
  const rand = mulberry32((crossingIndex + 1) * 8191 + 4099);
  const biome = CROSSING_BIOMES[crossingIndex % CROSSING_BIOMES.length];
  const items = [];

  SCENIC_ANCHORS.forEach((anchor, aIdx) => {
    const recipeName = biome.recipes[Math.floor(rand() * biome.recipes.length)];
    const recipe = CLUSTER_RECIPES[recipeName] || [];
    if (recipe.length === 0) return;

    const jitterX = (rand() - 0.5) * 20;
    const jitterY = (rand() - 0.5) * 12;
    const groupScale = 0.86 + rand() * 0.24;
    const groupFlip = rand() > 0.5 ? -1 : 1;

    recipe.forEach((part, pIdx) => {
      const paletteKey = biome.palettes[Math.floor(rand() * biome.palettes.length)];
      // Variación paramétrica individual de proporción (ancho vs alto) para que ningún árbol sea clon
      const stretchX = part.s * groupScale * (0.9 + rand() * 0.2);
      const stretchY = part.s * groupScale * (0.86 + rand() * 0.26);

      items.push({
        id: `c${crossingIndex}-a${aIdx}-p${pIdx}`,
        type: part.type,
        x: anchor.x + jitterX + part.dx * groupFlip * groupScale,
        y: anchor.y + jitterY + part.dy * groupScale,
        sx: stretchX,
        sy: stretchY,
        flip: rand() > 0.5 ? 1 : -1,
        palette: PALETTES[paletteKey],
      });
    });
  });

  // Ordenar por profundidad vertical (los más bajos tapan naturalmente a los de atrás)
  items.sort((a, b) => a.y - b.y);
  return items;
}

export function DynamicFoliageLayer({ crossingIndex }) {
  const items = useMemo(
    () => generateBiomeFoliage(crossingIndex),
    [crossingIndex]
  );

  return (
    <g pointerEvents="none" className="db-foliage-layer">
      {items.map((item) => {
        const props = {
          x: item.x,
          y: item.y,
          sx: item.sx,
          sy: item.sy,
          flip: item.flip,
          p: item.palette,
        };
        switch (item.type) {
          case 'pine-wide':
            return <PineWide key={item.id} {...props} />;
          case 'pine-tall':
            return <PineTall key={item.id} {...props} />;
          case 'pine-asym':
            return <PineAsym key={item.id} {...props} />;
          case 'pine-young':
            return <PineYoung key={item.id} {...props} />;
          case 'tree-oak':
            return <TreeOak key={item.id} {...props} />;
          case 'tree-double':
            return <TreeDouble key={item.id} {...props} />;
          case 'tree-cypress':
            return <TreeCypress key={item.id} {...props} />;
          case 'tree-irregular':
            return <TreeIrregular key={item.id} {...props} />;
          case 'tree-meadow':
            return <TreeMeadow key={item.id} {...props} />;
          case 'bush-wide':
            return <BushWide key={item.id} {...props} />;
          case 'bush-small':
            return <BushSmall key={item.id} {...props} />;
          case 'bush-flower':
            return <BushFlower key={item.id} {...props} />;
          case 'rock-flat':
            return <RockFlat key={item.id} {...props} />;
          case 'pebbles':
            return <Pebbles key={item.id} {...props} />;
          default:
            return null;
        }
      })}
    </g>
  );
}
