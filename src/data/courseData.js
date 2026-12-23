/**
 * Modelo de datos escalable y unificado de DaniBridge organizado por (nivel, crossing, clase).
 * - Starter Kit: 4 Crossings (40 clases) — Puente Madera y Piedra
 * - Nivel A1:    6 Crossings (60 clases) — Puente Urbano Concreto y Acero
 * - Nivel A2:    6 Crossings (60 clases) — Puente Atirantado Contemporáneo
 * - Nivel B1:    6 Crossings (60 clases) — Puente Metropolitano Cristal y Dorado
 * - Nivel B2:    6 Crossings (60 clases) — Puente Futurista Eco-Tech
 * Total: 28 Crossings unidos en un solo archipiélago panorámico (280 clases).
 */

export const COURSE_LEVELS = [
  {
    id: 'starter-kit',
    code: 'Starter Kit',
    label: 'Starter Kit',
    subtitle: 'Primeros pasos',
    bridgeStyleName: 'Madera y Piedra',
    crossingCount: 4,
    accent: '#25B8B0',
    builtAsset: '/assets/crossing-built.jpg?v=4',
    blueprintAsset: '/assets/crossing-blueprint.jpg?v=3',
  },
  {
    id: 'a1',
    code: 'A1',
    label: 'Nivel A1',
    subtitle: 'Acceso',
    bridgeStyleName: 'Urbano Acero',
    crossingCount: 6,
    accent: '#48A9E6',
    builtAsset: '/assets/bridge-a1-built.jpg?v=1',
    blueprintAsset: '/assets/crossing-blueprint.jpg?v=3',
  },
  {
    id: 'a2',
    code: 'A2',
    label: 'Nivel A2',
    subtitle: 'Plataforma',
    bridgeStyleName: 'Atirantado Moderno',
    crossingCount: 6,
    accent: '#7B8DF2',
    builtAsset: '/assets/bridge-a2-built.jpg?v=1',
    blueprintAsset: '/assets/crossing-blueprint.jpg?v=3',
  },
  {
    id: 'b1',
    code: 'B1',
    label: 'Nivel B1',
    subtitle: 'Umbral',
    bridgeStyleName: 'Cristal y Dorado',
    crossingCount: 6,
    accent: '#F29F38',
    builtAsset: '/assets/bridge-b1-built.jpg?v=1',
    blueprintAsset: '/assets/crossing-blueprint.jpg?v=3',
  },
  {
    id: 'b2',
    code: 'B2',
    label: 'Nivel B2',
    subtitle: 'Fluidez',
    bridgeStyleName: 'Futurista Eco-Tech',
    crossingCount: 6,
    accent: '#E46A92',
    builtAsset: '/assets/bridge-b2-built.jpg?v=1',
    blueprintAsset: '/assets/crossing-blueprint.jpg?v=3',
  },
];

const LESSON_FORMATS = [
  {
    number: 1,
    format: 'Grammar Build',
    shortFormat: 'Grammar Build',
    kind: 'lesson',
    subtitle: 'Bases y estructura',
    description: 'Writing skill',
    daniCallTask: 'DaniCall · Clase grabada + práctica interactiva',
  },
  {
    number: 2,
    format: 'Word Talk',
    shortFormat: 'Word Talk',
    kind: 'lesson',
    subtitle: 'Vocabulario esencial',
    description: 'Reading & Vocabulary skill',
    daniCallTask: 'DaniCall · Tarjetas activas y pronunciación (10 min)',
  },
  {
    number: 3,
    format: 'Watch Party',
    shortFormat: 'Watch Party',
    kind: 'lesson',
    subtitle: 'Escucha real',
    description: 'Listening skill',
    daniCallTask: 'DaniCall · Clip interactivo con preguntas (12 min)',
  },
  {
    number: 4,
    format: 'Free Flow',
    shortFormat: 'Free Flow',
    kind: 'lesson',
    subtitle: 'Práctica guiada y The Map',
    description: 'Speaking skill',
    daniCallTask: 'DaniCall · Simulación conversacional guiada (15 min)',
  },
  {
    number: 5,
    format: 'Checkpoint',
    shortFormat: 'Checkpoint',
    kind: 'checkpoint',
    subtitle: 'Quiz de mitad de Crossing',
    description: 'Mid-Crossing Check',
    evaluationSkills: ['Gramática', 'Vocabulario', 'Comprensión auditiva'],
    unlocksLabel: 'Desbloquea el segundo tramo del puente (Clases 6 a 9)',
    daniCallTask: 'DaniCall · Quiz relámpago de mitad de etapa (10 min)',
  },
  {
    number: 6,
    format: 'Grammar Build',
    shortFormat: 'Grammar Build',
    kind: 'lesson',
    subtitle: 'Bases y estructura II',
    description: 'Writing skill',
    daniCallTask: 'DaniCall · Clase grabada + práctica interactiva',
  },
  {
    number: 7,
    format: 'Word Talk',
    shortFormat: 'Word Talk',
    kind: 'lesson',
    subtitle: 'Vocabulario esencial II',
    description: 'Reading & Vocabulary skill',
    daniCallTask: 'DaniCall · Práctica de frases en contexto (10 min)',
  },
  {
    number: 8,
    format: 'Watch Party',
    shortFormat: 'Watch Party',
    kind: 'lesson',
    subtitle: 'Escucha real II',
    description: 'Listening skill',
    daniCallTask: 'DaniCall · Escucha activa con subtítulos dinámicos (12 min)',
  },
  {
    number: 9,
    format: 'Free Flow',
    shortFormat: 'Free Flow',
    kind: 'lesson',
    subtitle: 'Práctica guiada y The Map',
    description: 'Speaking skill',
    daniCallTask: 'DaniCall · Roleplay final de preparación (15 min)',
  },
  {
    number: 10,
    format: 'Bridge Check',
    shortFormat: 'Bridge Check',
    kind: 'bridge-check',
    subtitle: 'Evaluación de las 4 habilidades',
    description: '4 Skills Evaluation',
    evaluationSkills: ['Listening', 'Speaking', 'Reading', 'Writing'],
    unlocksLabel: 'Completa el puente y abre el camino hacia el siguiente Crossing',
    daniCallTask: 'DaniCall · Evaluación integral de 4 habilidades (20 min)',
  },
];

function buildDefaultLessonTopics(levelCode, crossingNumber, themeTitle) {
  return [
    `Estructuras clave · ${themeTitle}`,
    `Vocabulario esencial · ${themeTitle}`,
    `Diálogo real · ${themeTitle}`,
    `Práctica guiada con The Map`,
    `Checkpoint · Mitad de ${levelCode} Crossing ${crossingNumber}`,
    `Conectores y patrones II · ${themeTitle}`,
    `Expresiones en contexto · ${themeTitle}`,
    `Escucha activa · ${themeTitle}`,
    `Conversación libre: ${themeTitle}`,
    `Bridge Check · Cierre ${levelCode} Crossing ${crossingNumber}`,
  ];
}

const CROSSING_THEMES_BY_LEVEL = {
  'starter-kit': [
    {
      themeTitle: 'Primeros Pasos y Presentaciones',
      lessonTopics: [
        'To be + Posesivos (dueños)',
        'Letras, números, saludos y supervivencia',
        'Conociendo gente en un café',
        'Tu presentación natural en 60 segundos',
        'Checkpoint · Fundamentos de identidad',
        'Preguntas con Wh- y respuestas rápidas',
        'Objetos cotidianos y rutinas básicas',
        'Un día común en la ciudad',
        'Conversación guiada: primer encuentro',
        'Bridge Check · Cruce de Starter Kit 1',
      ],
    },
    {
      themeTitle: 'Vida Diaria y Movimiento',
      lessonTopics: [
        'Presente simple en acción',
        'Horarios, hábitos y transporte',
        'Pidiendo indicaciones en la calle',
        'Tu ruta diaria con The Map',
        'Checkpoint · Rutinas y direcciones',
        'Frecuencia y conectores de tiempo',
        'Comida, pedidos y preferencias',
        'Ordenando en un restaurante local',
        'Conversación guiada: planes del día',
        'Bridge Check · Cruce hacia Crossing 3',
      ],
    },
    {
      themeTitle: 'Experiencias y Conversación Real',
      lessonTopics: [
        'Presente continuo vs. simple',
        'Trabajo, estudio y proyectos',
        'Una llamada de equipo en inglés',
        'Describiendo lo que haces ahora',
        'Checkpoint · Acciones en progreso',
        'Pasado simple: verbos clave',
        'Viajes, anécdotas y fin de semana',
        'Contando una historia real',
        'Conversación guiada: tu última semana',
        'Bridge Check · Cruce hacia Crossing 4',
      ],
    },
    {
      themeTitle: 'Conexión Total y Salto a A1',
      lessonTopics: [
        'Futuro cercano con Going to',
        'Metas, gustos y planes de estudio',
        'Charla real sobre tus próximos pasos',
        'Tu hoja de ruta en inglés',
        'Checkpoint · Integración Starter Kit',
        'Preguntas y respuestas espontáneas',
        'Frases de supervivencia en llamadas',
        'Escucha real: primera llamada en DaniCall',
        'Conversación guiada: listo para A1',
        'Bridge Check · Graduación Starter Kit → A1',
      ],
    },
  ],
  a1: [
    { themeTitle: 'Mi Mundo y Mi Ciudad' },
    { themeTitle: 'Pasado y Recuerdos' },
    { themeTitle: 'Planes y Futuro Cercano' },
    { themeTitle: 'Compras, Dinero y Servicios' },
    { themeTitle: 'Salud, Clima y Tiempo Libre' },
    { themeTitle: 'Cierre A1 y Salto a A2' },
  ],
  a2: [
    { themeTitle: 'Decisiones y Comparaciones' },
    { themeTitle: 'Experiencias de Vida' },
    { themeTitle: 'Escenarios Reales y Trabajo' },
    { themeTitle: 'Viajes, Hoteles y Aeropuertos' },
    { themeTitle: 'Relaciones, Opiniones y Consejos' },
    { themeTitle: 'Cierre A2 y Salto a B1' },
  ],
  b1: [
    { themeTitle: 'Opiniones y Argumentación' },
    { themeTitle: 'Narrativa y Comunicación Fluida' },
    { themeTitle: 'Autonomía y Fluidez Profesional' },
    { themeTitle: 'Tecnología, Medios y Tendencias' },
    { themeTitle: 'Negociación y Resolución de Retos' },
    { themeTitle: 'Cierre B1 y Salto a B2' },
  ],
  b2: [
    { themeTitle: 'Debate Estratégico y Matices' },
    { themeTitle: 'Storytelling y Liderazgo' },
    { themeTitle: 'Comunicación Ejecutiva y Pitch' },
    { themeTitle: 'Cultura Global y Registro Nativo' },
    { themeTitle: 'Análisis Crítico y Casos Reales' },
    { themeTitle: 'Graduación Global DaniBridge B2' },
  ],
};

function buildUnifiedCrossings() {
  const unified = [];
  let globalIndex = 0;

  COURSE_LEVELS.forEach((levelMeta, levelIndex) => {
    const themes = CROSSING_THEMES_BY_LEVEL[levelMeta.id] || [];
    const idPrefix = levelMeta.id === 'starter-kit' ? '' : `${levelMeta.id}-`;

    themes.forEach((themeObj, localIdx) => {
      const crossingNumber = localIdx + 1;
      const crossingId = `${idPrefix}c${crossingNumber}`;
      const isLastInLevel = localIdx === themes.length - 1;
      const nextLevelMeta = COURSE_LEVELS[levelIndex + 1] || null;

      const topics =
        themeObj.lessonTopics ||
        buildDefaultLessonTopics(levelMeta.code, crossingNumber, themeObj.themeTitle);

      const lessons = LESSON_FORMATS.map((tpl, idx) => ({
        id: `${crossingId}-l${tpl.number}`,
        levelId: levelMeta.id,
        levelCode: levelMeta.code,
        crossingId,
        crossingNumber,
        globalCrossingIndex: globalIndex,
        number: tpl.number,
        format: tpl.format,
        shortFormat: tpl.shortFormat,
        kind: tpl.kind,
        subtitle: tpl.subtitle,
        topic: topics[idx],
        description: tpl.description,
        evaluationSkills: tpl.evaluationSkills || null,
        unlocksLabel: tpl.unlocksLabel || null,
        daniCallTask: tpl.daniCallTask,
      }));

      // Etiqueta del letrero en la isla derecha: apunta al siguiente Crossing o al inicio del siguiente nivel
      const nextLabel = !isLastInLevel
        ? `CROSSING ${crossingNumber + 1}`
        : nextLevelMeta
        ? `${nextLevelMeta.code.toUpperCase()} · C1`
        : 'META B2 ✓';

      unified.push({
        id: crossingId,
        globalIndex,
        levelId: levelMeta.id,
        levelIndex,
        levelCode: levelMeta.code,
        levelLabel: levelMeta.label,
        levelAccent: levelMeta.accent,
        bridgeStyleName: levelMeta.bridgeStyleName,
        builtAsset: levelMeta.builtAsset,
        blueprintAsset: levelMeta.blueprintAsset,
        number: crossingNumber,
        isFirstInLevel: crossingNumber === 1,
        isLastInLevel,
        title: `CROSSING ${crossingNumber}`,
        themeTitle: themeObj.themeTitle,
        nextLabel,
        lessons,
      });

      globalIndex += 1;
    });
  });

  return unified;
}

/**
 * Todos los 28 Crossings unidos en un solo mundo continuo (4 Starter Kit + 6 A1 + 6 A2 + 6 B1 + 6 B2).
 */
export const ALL_UNIFIED_CROSSINGS = buildUnifiedCrossings();

export const COURSE_CROSSINGS_BY_LEVEL = COURSE_LEVELS.reduce((acc, lvl) => {
  acc[lvl.id] = ALL_UNIFIED_CROSSINGS.filter((c) => c.levelId === lvl.id);
  return acc;
}, {});

export const LEVEL_START_INDEX = COURSE_LEVELS.reduce((acc, lvl) => {
  const first = ALL_UNIFIED_CROSSINGS.find((c) => c.levelId === lvl.id);
  acc[lvl.id] = first ? first.globalIndex : 0;
  return acc;
}, {});

export const COURSE_CROSSINGS = COURSE_CROSSINGS_BY_LEVEL['starter-kit'];

export const ALL_UNIFIED_LESSON_IDS = ALL_UNIFIED_CROSSINGS.flatMap((c) =>
  c.lessons.map((l) => l.id)
);

export const ALL_LESSON_IDS = ALL_UNIFIED_LESSON_IDS;

export function getLessonIdsForLevel(levelId) {
  const list = COURSE_CROSSINGS_BY_LEVEL[levelId] || COURSE_CROSSINGS;
  return list.flatMap((c) => c.lessons.map((l) => l.id));
}

/**
 * Estado inicial de prueba:
 * - Starter Kit · Crossing 1: 100% completado (c1-l1 .. c1-l10)
 * - Starter Kit · Crossing 2: Clases 1 a 3 completadas (c2-l1 .. c2-l3), Clase 4 activa
 * - Starter Kit · Crossing 3 y 4: futuros (blueprint blanco)
 * - A1, A2, B1, B2: cubiertos por Neblina de Desbloqueo hasta completar el nivel anterior
 */
export const INITIAL_COMPLETED_IDS = [
  'c1-l1', 'c1-l2', 'c1-l3', 'c1-l4', 'c1-l5',
  'c1-l6', 'c1-l7', 'c1-l8', 'c1-l9', 'c1-l10',
  'c2-l1', 'c2-l2', 'c2-l3',
];

export const DEFAULT_USER_PROFILE = {
  name: 'Dani',
  streak: 5,
  currentLevel: 'Starter Kit',
};
