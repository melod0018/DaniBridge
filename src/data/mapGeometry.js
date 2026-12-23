/**
 * Geometría calibrada 1:1 con los módulos ilustrados (16:9 -> 1440 x 810).
 * Cada nodo numérico (1..10) se alinea exactamente sobre su pilar gris,
 * la Torre Checkpoint (5) y el Gran Arco Bridge Check (10) de la ilustración.
 */

export const WORLD_HEIGHT = 810;
export const TILE_IMAGE_WIDTH = 1440;
export const TILE_OVERLAP = 0; // Bordes curados 100% seamless píxel a píxel
export const TILE_WIDTH = TILE_IMAGE_WIDTH; // 1440 px exactos por Crossing

export const BRIDGE_START = { x: 158, y: 540 };
export const BRIDGE_END = { x: 1298, y: 356 };

/**
 * Coordenadas exactas (dentro del tile 1440 x 810) de las 10 clases sobre el puente ilustrado.
 * Cada círculo queda centrado exactamente en la MITAD del tramo entre dos bases/pilares:
 * - 1: entre estribo izquierdo (156) y pilar 1 (282)
 * - 2: entre pilar 1 (282) y pilar 2 (384)
 * - 3: entre pilar 2 (384) y pilar 3 (486)
 * - 4: entre pilar 3 (486) y pilar 4 (588)
 * - 5 (Checkpoint): entre pilar 4 (588) y la Torre Checkpoint (702)
 * - 6: entre Torre Checkpoint (756) y pilar 6 (862)
 * - 7: entre pilar 6 (862) y pilar 7 (948)
 * - 8: entre pilar 7 (948) y pilar 8 (1034)
 * - 9: entre pilar 8 (1034) y el pórtico colgante (1152)
 * - 10 (Bridge Check): entre el pórtico colgante (1152) y el arco de piedra derecho (1298)
 */
export const LOCAL_NODES = [
  { number: 1, x: 219, y: 529, radius: 22.5 },
  { number: 2, x: 333, y: 509, radius: 22.5 },
  { number: 3, x: 435, y: 491, radius: 22.5 },
  { number: 4, x: 537, y: 473, radius: 22.5 },
  { number: 5, x: 645, y: 455, radius: 24.5 }, // Checkpoint (entrada a la Torre)
  { number: 6, x: 809, y: 431, radius: 22.5 },
  { number: 7, x: 905, y: 415, radius: 22.5 },
  { number: 8, x: 991, y: 400, radius: 22.5 },
  { number: 9, x: 1093, y: 382, radius: 22.5 },
  { number: 10, x: 1225, y: 360, radius: 24.5 }, // Bridge Check (tramo final del Gran Arco)
];

/**
 * Posición X de corte (dentro de 0..1440) alineada exactamente en cada pilar
 * conforme el estudiante construye sus 10 clases.
 */
export const REVEAL_X_BY_COUNT = [
  0,    // 0 clases: 100% blueprint blanco
  282,  // 1 (hasta pilar 1)
  384,  // 2 (hasta pilar 2)
  486,  // 3 (hasta pilar 3)
  594,  // 4 (hasta pilar 4; tramo 5 y Torre Checkpoint siguen en blueprint)
  766,  // 5 (Torre Checkpoint construida)
  862,  // 6 (hasta pilar 6)
  948,  // 7 (hasta pilar 7)
  1034, // 8 (hasta pilar 8)
  1124, // 9 (antes del pórtico colgante; Gran Arco sigue en blueprint)
  1440, // 10 (100% construido incluyendo Gran Arco y entrada a la isla)
];

/**
 * Coordenadas globales en el mundo para cualquier (crossingIndex, lessonNumber).
 */
export function getLessonWorldPosition(crossingIndex, lessonNumber) {
  const local = LOCAL_NODES[lessonNumber - 1];
  return {
    x: crossingIndex * TILE_WIDTH + local.x,
    y: local.y,
    radius: local.radius,
  };
}

/**
 * Centro horizontal global de un Crossing para los saltos rápidos de cámara.
 */
export function getCrossingWorldCenter(crossingIndex) {
  return crossingIndex * TILE_WIDTH + TILE_IMAGE_WIDTH * 0.5;
}

export function getTotalWorldWidth(crossingCount) {
  return (crossingCount - 1) * TILE_WIDTH + TILE_IMAGE_WIDTH;
}
