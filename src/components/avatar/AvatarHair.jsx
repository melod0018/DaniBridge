import React, { useId } from 'react';

/**
 * ============================================================================
 * 29 CORTES Y PEINADOS REALES EXTRAÍDOS 1:1 DE LA GUÍA FLAT 2D DEL MUÑECO
 * - Cada corte usa su capa PNG transparente alineada 1:1 con DaniAvatar (240x310).
 * - Tintado dinámico por luminancia (<feColorMatrix>) para cambiar a cualquier color
 *   preservando el 100% de brillos, rizos, trenzas y degradados (fades) originales.
 * ============================================================================
 */

const LONG_BACK_STYLES = new Set([
  'liso-capas',
  'largo-cortina',
  'ondas-largas',
  'rizado-largo',
  'box-braids',
  'half-up',
]);

// Cortes con línea frontal alta/recta: llevan relleno interno color piel detrás del borde del cabello
const SKIN_SEAL_STYLES = new Set([
  'buzz-cut',
  'low-fade',
  'taper-fade',
  'crop-texturizado',
  'quiff',
  'fade-rizado',
  'afro-fade',
]);

// Cortes con posible micro-hueco en cabeza alargada: llevan sello interno color cabello
const HAIR_SEAL_STYLES = new Set([
  'messy-ondulado',
  'space-buns',
]);

function hexToRgb01(hex) {
  const clean = (hex || '#23272E').replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
  ];
}

function buildHairTintMatrix(baseHex, hiHex) {
  const [cr, cg, cb] = hexToRgb01(baseHex);
  const [hr, hg, hb] = hexToRgb01(hiHex);
  // Mapea L=0.22 (cabello base) -> baseHex y L=0.72 (brillos) -> hiHex
  const sr = (hr - cr) / 0.5;
  const sg = (hg - cg) / 0.5;
  const sb = (hb - cb) / 0.5;
  const or = cr - 0.22 * sr;
  const og = cg - 0.22 * sg;
  const ob = cb - 0.22 * sb;
  return [
    sr.toFixed(4), 0, 0, 0, or.toFixed(4),
    0, sg.toFixed(4), 0, 0, og.toFixed(4),
    0, 0, sb.toFixed(4), 0, ob.toFixed(4),
    0, 0, 0, 1, 0,
  ].join(' ');
}

/**
 * Capa de degradado recortada (los fades ya vienen incluidos con suavidad real en los PNG).
 */
export function AvatarHairFadeClip() {
  return null;
}

/**
 * Relleno trasero suave detrás del cuello/hombros para los 6 estilos largos
 * (evita cualquier espacio vacío detrás del cuello entre las caídas izquierda y derecha).
 */
export function AvatarHairBack({ hairStyle, hair }) {
  if (!hairStyle || hairStyle === 'sin-pelo') return null;

  if (LONG_BACK_STYLES.has(hairStyle)) {
    return (
      <path
        d="M 74 134 L 166 134 L 170 202 C 150 210, 90 210, 70 202 Z"
        fill={hair.shade}
      />
    );
  }

  return null;
}

/**
 * Capa principal del cabello: carga el PNG transparente exacto del corte (01..29)
 * y aplica el filtro de tintado dinámico según el color elegido.
 */
export function AvatarHairFront({ hairStyle, hair, skin }) {
  const filterId = useId();

  if (!hairStyle || hairStyle === 'sin-pelo') return null;

  const matrix = buildHairTintMatrix(hair.color, hair.hi);

  return (
    <g>
      <defs>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={matrix} />
        </filter>
      </defs>

      {/* Sello interno color cabello para abrazar sin resquicios la cabeza alargada */}
      {HAIR_SEAL_STYLES.has(hairStyle) && (
        <path
          d="M 72 98 C 72 56, 168 56, 168 98 C 152 84, 88 84, 72 98 Z"
          fill={hair.color}
        />
      )}

      <image
        href={`/assets/hair/${hairStyle}.png?v=3`}
        x="0"
        y="0"
        width="240"
        height="310"
        preserveAspectRatio="none"
        filter={`url(#${filterId})`}
      />
    </g>
  );
}

/**
 * Vello facial (bigote, candado, barba corta, barba completa) en el color del cabello.
 */
export function AvatarFacialHair({ facialHair, hair }) {
  if (!facialHair || facialHair === 'ninguno') return null;

  switch (facialHair) {
    case 'bigote':
      return (
        <path
          d="M 103 137 Q 112 131 120 135 Q 128 131 137 137 Q 128 141 120 138 Q 112 141 103 137 Z"
          fill={hair.color}
        />
      );
    case 'candado':
      return (
        <g fill={hair.color}>
          <path d="M 104 137 Q 112 132 120 135 Q 128 132 136 137 Q 128 140 120 138 Q 112 140 104 137 Z" />
          <path d="M 108 150 Q 120 165 132 150 Q 120 156 108 150 Z" />
        </g>
      );
    case 'barba-corta':
      return (
        <path
          d="M 80 134 C 82 154, 98 164, 120 164 C 142 164, 158 154, 160 134 C 154 146, 140 154, 120 154 C 100 154, 86 146, 80 134 Z"
          fill={hair.color}
          opacity="0.82"
        />
      );
    case 'barba-completa':
      return (
        <g fill={hair.color}>
          <path d="M 76 128 C 76 158, 96 172, 120 172 C 144 172, 164 158, 164 128 C 156 144, 142 152, 120 152 C 98 152, 84 144, 76 128 Z" />
          <path d="M 104 137 Q 112 131 120 135 Q 128 131 136 137 Q 128 140 120 138 Q 112 140 104 137 Z" />
        </g>
      );
    default:
      return null;
  }
}
