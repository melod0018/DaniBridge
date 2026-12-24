import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Dices, RotateCcw, Check, LogOut, Undo2, Redo2, BookmarkPlus, Trash2 } from 'lucide-react';
import { ClassroomChairBack, ClassroomDeskFront } from './avatar/ClassroomDeskLayers';
import {
  WardrobeTabIcon,
  HangerBadgeHook,
  DressingRoomMirrorBackdrop,
} from './avatar/WardrobeChrome';
import {
  SKIN_TONES,
  EYE_COLORS,
  HAIR_COLORS,
  CLOTHING_COLORS,
  WHEELCHAIR_COLORS,
  GLASSES_COLORS,
  EARRING_COLORS,
  HAT_COLORS,
  HEADBAND_COLORS,
  HIJAB_COLORS,
  HEADPHONE_COLORS,
  BODY_BUILDS,
  MOBILITY_OPTIONS,
  HEARING_AID_OPTIONS,
  PROSTHESIS_PARTS,
  VITILIGO_OPTIONS,
  FRECKLE_OPTIONS,
  MOLE_OPTIONS,
  FACE_SHAPES,
  EYE_SHAPES,
  EYEBROW_SHAPES,
  NOSE_SHAPES,
  MOUTH_STYLES,
  HAIR_LENGTH_FILTERS,
  HAIR_TEXTURE_FILTERS,
  HAIR_STYLES,
  FACIAL_HAIR_STYLES,
  GLASSES_STYLES,
  EARRING_STYLES,
  HAT_STYLES,
  HEADBAND_STYLES,
  HIJAB_STYLES,
  HEADPHONE_STYLES,
  SHIRT_STYLES,
  PANTS_STYLES,
  SHOE_STYLES,
  FULL_OUTFIT_STYLES,
  POSE_OPTIONS,
  QUICK_POSE_IDS,
  DEFAULT_AVATAR_CONFIG,
  generateRandomAvatarConfig,
} from '../data/avatarOptions';
import { DaniAvatar } from './DaniAvatar';
import { SpotlightTutorial } from './SpotlightTutorial';

const AVATAR_TUTORIAL_STEPS = [
  {
    id: 'av-welcome',
    targetSelector: null,
    title: '¡Hey! Bienvenido a DaniBridge',
    body: 'Antes de cruzar tu primer puente en inglés, vamos a crear tu personaje juntos. Yo te voy abriendo cada sección del armario y tú solo escoges lo que más se parezca a ti. ¿Listo?',
    nextLabel: '¡Empecemos!',
  },
  {
    id: 'av-cuerpo',
    targetSelector: '[data-tour="avatar-panel"]',
    placement: 'left',
    tab: 'cuerpo',
    subTab: 'tono',
    title: '1. Tu tono de piel y cuerpo',
    body: 'Empecemos por la base: elige tu Tono de piel. A la izquierda también tienes Complexión, Movilidad (de pie, muletas o silla de ruedas), Implante y Prótesis. ¡Escoge lo tuyo y dale a Siguiente!',
  },
  {
    id: 'av-rasgos',
    targetSelector: '[data-tour="avatar-panel"]',
    placement: 'left',
    tab: 'piel',
    subTab: 'pecas',
    title: '2. Detalles únicos (Rasgos)',
    body: '¿Tienes pecas, lunar, rubor o vitíligo? Cambia entre las subpestañas para agregarlos o déjalo limpio si prefieres.',
  },
  {
    id: 'av-rostro',
    targetSelector: '[data-tour="avatar-panel"]',
    placement: 'left',
    tab: 'ojos',
    subTab: 'rostro',
    title: '3. Dale vida a tu rostro',
    body: 'Aquí armas toda tu cara: forma de Cabeza, color y forma de Ojos (¡incluso heterocromía!), Cejas, Nariz y Boca. Toca cada subpestaña para probar hasta que digas: "¡Ese soy yo!"',
  },
  {
    id: 'av-cabello',
    targetSelector: '[data-tour="avatar-panel"]',
    placement: 'left',
    tab: 'cabello',
    subTab: 'color',
    title: '4. Tu corte y color de cabello',
    body: 'Primero elige tu Color de cabello, luego pasa a Estilo y usa los filtros de largo y textura para encontrar tu corte ideal. Si usas barba o bigote, también tienes Vello facial.',
  },
  {
    id: 'av-accesorios',
    targetSelector: '[data-tour="avatar-panel"]',
    placement: 'left',
    tab: 'accesorios',
    subTab: 'gafas',
    title: '5. El toque extra: Accesorios',
    body: '¿Usas Gafas, Aretes, Gorras, Diademas, Hiyab o Audífonos? Cada subpestaña tiene sus propios estilos y colores para combinar.',
  },
  {
    id: 'av-ropa',
    targetSelector: '[data-tour="avatar-panel"]',
    placement: 'left',
    tab: 'ropa',
    subTab: 'camisa',
    title: '6. ¡Hora de vestirse!',
    body: 'Combina Camisa, Pantalones y Zapatos en el color que quieras, o elige un traje listo en Ropa completa y Looks. ¡También puedes guardar tus favoritos en Mis Outfits!',
  },
  {
    id: 'av-poses',
    targetSelector: '[data-tour="avatar-panel"]',
    placement: 'left',
    tab: 'pose',
    title: '7. ¡Ponle actitud con una Pose!',
    body: 'Escoge tu pose favorita para tu perfil. También tienes accesos rápidos justo debajo de tu personaje.',
  },
  {
    id: 'av-stage',
    targetSelector: '[data-tour="avatar-stage"]',
    shape: 'circle',
    placement: 'right',
    title: '8. Tu espejo y herramientas rápidas',
    body: 'Usa el botón superior para alternar entre el Salón de clases y el Espejo de cuerpo completo. En la esquina tienes Deshacer/Rehacer, y abajo el botón Aleatorio para looks sorpresa.',
  },
  {
    id: 'av-name',
    targetSelector: '[data-tour="avatar-name"]',
    placement: 'right',
    title: '9. Ponle tu nombre',
    body: 'Escribe cómo quieres que aparezca tu nombre en DaniBridge.',
  },
  {
    id: 'av-save',
    targetSelector: '[data-tour="avatar-save"]',
    placement: 'right',
    title: '10. ¡Guárdalo y a cruzar el puente!',
    body: '¡Quedaste brutal! Dale a Guardar personaje para entrar al mapa. Recuerda que podrás cambiar de ropa cuando quieras desde Mi Perfil.',
    nextLabel: '¡Listo, guardar!',
  },
];

const STUDIO_TABS = [
  { id: 'cuerpo', label: 'Cuerpo' },
  { id: 'piel', label: 'Rasgos' },
  { id: 'ojos', label: 'Rostro' },
  { id: 'cabello', label: 'Cabello' },
  { id: 'accesorios', label: 'Accesorios' },
  { id: 'ropa', label: 'Ropa' },
  { id: 'pose', label: 'Poses' },
];

const BODY_SUBTABS = [
  { id: 'tono', label: 'Tono de piel' },
  { id: 'complexion', label: 'Complexión' },
  { id: 'movilidad', label: 'Movilidad' },
  { id: 'implante', label: 'Implante' },
  { id: 'protesis', label: 'Prótesis' },
];

const SKIN_SUBTABS = [
  { id: 'vitiligo', label: 'Vitíligo' },
  { id: 'pecas', label: 'Pecas' },
  { id: 'lunar', label: 'Lunar y Rubor' },
];

const FACE_SUBTABS = [
  { id: 'rostro', label: 'Cabeza' },
  { id: 'ojos', label: 'Ojos' },
  { id: 'cejas', label: 'Cejas' },
  { id: 'nariz', label: 'Nariz' },
  { id: 'boca', label: 'Boca' },
];

const HAIR_SUBTABS = [
  { id: 'color', label: 'Color' },
  { id: 'estilo', label: 'Estilo' },
  { id: 'barba', label: 'Vello facial' },
];

const ACCESSORY_SUBTABS = [
  { id: 'gafas', label: 'Gafas' },
  { id: 'aretes', label: 'Aretes' },
  { id: 'gorras', label: 'Gorras' },
  { id: 'diademas', label: 'Diademas' },
  { id: 'hiyab', label: 'Hiyab' },
  { id: 'audifonos', label: 'Audífonos' },
];

const CLOTHING_SUBTABS = [
  { id: 'looks', label: 'Looks' },
  { id: 'camisa', label: 'Camisa' },
  { id: 'pantalones', label: 'Pantalones' },
  { id: 'zapatos', label: 'Zapatos' },
  { id: 'completa', label: 'Ropa completa' },
  { id: 'favoritos', label: 'Mis Outfits' },
];

/**
 * Combinaciones listas en 1 clic (estilo Bitmoji / The Sims) para vestirse sin fricción.
 */
const QUICK_LOOKS = [
  {
    id: 'look-casual',
    label: 'Casual diario',
    patch: {
      fullOutfit: 'ninguno',
      shirt: 'rayas',
      shirtColor: 'celeste',
      pants: 'jeans',
      pantsColor: 'marino',
      shoes: 'tenis',
      shoesColor: 'blanco',
    },
  },
  {
    id: 'look-urbano',
    label: 'Urbano hoodie',
    patch: {
      fullOutfit: 'ninguno',
      shirt: 'hoodie',
      shirtColor: 'turquesa',
      pants: 'joggers',
      pantsColor: 'negro',
      shoes: 'deportivos',
      shoesColor: 'negro',
    },
  },
  {
    id: 'look-academia',
    label: 'Académico',
    patch: {
      fullOutfit: 'ninguno',
      shirt: 'chaleco',
      shirtColor: 'marino',
      pants: 'formal',
      pantsColor: 'arena',
      shoes: 'mocasines',
      shoesColor: 'cafe',
    },
  },
  {
    id: 'look-pastel',
    label: 'Pastel rosado',
    patch: {
      fullOutfit: 'ninguno',
      shirt: 'sueter',
      shirtColor: 'rosado',
      pants: 'falda-plisada',
      pantsColor: 'negro',
      shoes: 'baletas',
      shoesColor: 'rosado',
    },
  },
  {
    id: 'look-deportivo',
    label: 'Deportivo',
    patch: {
      fullOutfit: 'ninguno',
      shirt: 'varsity',
      shirtColor: 'vino',
      pants: 'shorts-deportivos',
      pantsColor: 'negro',
      shoes: 'deportivos',
      shoesColor: 'blanco',
    },
  },
  {
    id: 'look-elegante',
    label: 'Elegante',
    patch: {
      fullOutfit: 'ninguno',
      shirt: 'blazer',
      shirtColor: 'negro',
      pants: 'formal',
      pantsColor: 'negro',
      shoes: 'formales',
      shoesColor: 'negro',
    },
  },
];

/**
 * Paletas armonizadas en 1 clic (sincronizan camisa, pantalón y zapatos).
 */
const COLOR_HARMONIES = [
  { id: 'clasico', label: 'Clásico', dots: ['#1F242C', '#1F242C', '#F4F8FC'], shirtColor: 'negro', pantsColor: 'negro', shoesColor: 'blanco' },
  { id: 'marino', label: 'Marino', dots: ['#243E63', '#D9C8AF', '#6B4E37'], shirtColor: 'marino', pantsColor: 'arena', shoesColor: 'cafe' },
  { id: 'rosado', label: 'Rosado', dots: ['#E479A8', '#1F242C', '#E479A8'], shirtColor: 'rosado', pantsColor: 'negro', shoesColor: 'rosado' },
  { id: 'turquesa', label: 'DaniBridge', dots: ['#25B8B0', '#243E63', '#F4F8FC'], shirtColor: 'turquesa', pantsColor: 'marino', shoesColor: 'blanco' },
  { id: 'tierra', label: 'Tierra', dots: ['#D98E32', '#526B56', '#6B4E37'], shirtColor: 'mostaza', pantsColor: 'oliva', shoesColor: 'cafe' },
];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)].id;
}

function SwatchRow({ items, value, onChange, large = false }) {
  return (
    <div className="db-studio-group">
      <div className={`db-swatch-grid ${large ? 'db-swatch-grid--large' : ''}`}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            title={item.label}
            className={`db-swatch ${large ? 'db-swatch--lg' : ''} ${
              value === item.id ? 'db-swatch--active' : ''
            }`}
            style={{ backgroundColor: item.color }}
            onClick={() => onChange(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Cuadrícula de tarjetas visuales (imagen arriba + nombre abajo) sin títulos repetitivos arriba.
 */
function VisualCardGrid({
  items,
  value,
  onChange,
  baseConfig,
  propKey,
  previewMode = 'head',
  buildPreviewConfig,
}) {
  return (
    <div className="db-studio-group">
      <div className="db-vcard-grid">
        {items.map((item) => {
          const previewCfg = buildPreviewConfig
            ? buildPreviewConfig(item)
            : { ...baseConfig, [propKey]: item.id };
          const isActive = value === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`db-vcard ${isActive ? 'db-vcard--active' : ''}`}
              onClick={() => onChange(item.id)}
            >
              <div className="db-vcard__thumb">
                <DaniAvatar
                  config={previewCfg}
                  mode={previewMode}
                  className="db-vcard__svg"
                />
              </div>
              <span className="db-vcard__label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <label className="db-toggle-row">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );
}

export function AvatarCreator({
  student,
  initialConfig,
  isOnboarding,
  onSave,
  onLogout,
  onDirtyChange,
  saveRef,
  showTutorial = false,
  onFinishTutorial,
}) {
  const [config, setConfig] = useState(() => ({
    ...DEFAULT_AVATAR_CONFIG,
    ...initialConfig,
    prostheses: {
      ...DEFAULT_AVATAR_CONFIG.prostheses,
      ...(initialConfig?.prostheses || {}),
    },
  }));
  const [historyPast, setHistoryPast] = useState([]);
  const [historyFuture, setHistoryFuture] = useState([]);

  const [displayName, setDisplayName] = useState(student?.name || 'Dani');
  const [savedSnapshot, setSavedSnapshot] = useState(() =>
    JSON.stringify({
      config: {
        ...DEFAULT_AVATAR_CONFIG,
        ...initialConfig,
        prostheses: {
          ...DEFAULT_AVATAR_CONFIG.prostheses,
          ...(initialConfig?.prostheses || {}),
        },
      },
      displayName: student?.name || 'Dani',
    })
  );
  const currentSnapshot = useMemo(
    () => JSON.stringify({ config, displayName }),
    [config, displayName]
  );
  const isDirty = currentSnapshot !== savedSnapshot;

  useEffect(() => {
    onDirtyChange?.(isDirty);
    return () => onDirtyChange?.(false);
  }, [isDirty, onDirtyChange]);
  const [activeTab, setActiveTab] = useState('cuerpo');
  const [bodySubTab, setBodySubTab] = useState('tono');
  const [skinSubTab, setSkinSubTab] = useState('vitiligo');
  const [faceSubTab, setFaceSubTab] = useState('rostro');
  const [hairSubTab, setHairSubTab] = useState('estilo');
  const [hairLengthFilter, setHairLengthFilter] = useState('todos');
  const [hairTextureFilter, setHairTextureFilter] = useState('todos');
  const [accessorySubTab, setAccessorySubTab] = useState('gafas');
  const [clothingSubTab, setClothingSubTab] = useState('looks');
  const [stageMode, setStageMode] = useState('mirror'); // 'mirror' | 'classroom'
  const [savedToast, setSavedToast] = useState(false);

  // 3 espacios de "Mis Outfits" guardados en localStorage por estudiante
  const outfitsKey = `danibridge_saved_outfits_${student?.code || 'default'}`;
  const [savedOutfits, setSavedOutfits] = useState(() => {
    try {
      const raw = localStorage.getItem(outfitsKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === 3) return parsed;
      }
    } catch {
      // ignore
    }
    return [null, null, null];
  });

  useEffect(() => {
    try {
      localStorage.setItem(outfitsKey, JSON.stringify(savedOutfits));
    } catch {
      // ignore
    }
  }, [outfitsKey, savedOutfits]);

  const panelRef = useRef(null);

  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [activeTab, bodySubTab, skinSubTab, faceSubTab, hairSubTab, accessorySubTab, clothingSubTab]);

  const handleTutorialStepChange = useCallback((step) => {
    if (!step?.tab) return;
    setActiveTab(step.tab);
    if (step.subTab) {
      if (step.tab === 'cuerpo') setBodySubTab(step.subTab);
      if (step.tab === 'piel') setSkinSubTab(step.subTab);
      if (step.tab === 'ojos') setFaceSubTab(step.subTab);
      if (step.tab === 'cabello') setHairSubTab(step.subTab);
      if (step.tab === 'accesorios') setAccessorySubTab(step.subTab);
      if (step.tab === 'ropa') setClothingSubTab(step.subTab);
    }
  }, []);

  // Actualización con soporte de Deshacer / Rehacer
  const commitConfig = useCallback((updater) => {
    setConfig((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      setHistoryPast((past) => [...past.slice(-29), prev]);
      setHistoryFuture([]);
      return next;
    });
  }, []);

  const handleUndo = useCallback(() => {
    setHistoryPast((past) => {
      if (past.length === 0) return past;
      const previous = past[past.length - 1];
      setConfig((curr) => {
        setHistoryFuture((fut) => [curr, ...fut.slice(0, 29)]);
        return previous;
      });
      return past.slice(0, -1);
    });
  }, []);

  const handleRedo = useCallback(() => {
    setHistoryFuture((fut) => {
      if (fut.length === 0) return fut;
      const next = fut[0];
      setConfig((curr) => {
        setHistoryPast((past) => [...past.slice(-29), curr]);
        return next;
      });
      return fut.slice(1);
    });
  }, []);

  // Atajos Ctrl+Z / Ctrl+Y
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleUndo, handleRedo]);

  const patch = useCallback(
    (key, value) => commitConfig((prev) => ({ ...prev, [key]: value })),
    [commitConfig]
  );

  const toggleProsthesis = (partId) => {
    commitConfig((prev) => ({
      ...prev,
      prostheses: {
        ...prev.prostheses,
        [partId]: !prev.prostheses?.[partId],
      },
    }));
  };

  // Aleatorio inteligente SOLO para la pestaña actual (sin dañar el resto del personaje)
  const randomizeCurrentTab = () => {
    commitConfig((prev) => {
      switch (activeTab) {
        case 'cuerpo':
          return {
            ...prev,
            skinTone: pickRandom(SKIN_TONES),
            bodyBuild: pickRandom(BODY_BUILDS),
          };
        case 'piel':
          return {
            ...prev,
            freckles: pickRandom(FRECKLE_OPTIONS),
            mole: pickRandom(MOLE_OPTIONS),
            blush: Math.random() > 0.5,
          };
        case 'ojos': {
          const ec = pickRandom(EYE_COLORS);
          return {
            ...prev,
            faceShape: pickRandom(FACE_SHAPES),
            eyeShape: pickRandom(EYE_SHAPES),
            eyeColorLeft: ec,
            eyeColorRight: prev.heterochromia ? pickRandom(EYE_COLORS) : ec,
            eyebrowShape: pickRandom(EYEBROW_SHAPES),
            noseShape: pickRandom(NOSE_SHAPES),
            mouthStyle: pickRandom(MOUTH_STYLES),
          };
        }
        case 'cabello':
          return {
            ...prev,
            hairColor: pickRandom(HAIR_COLORS),
            hairStyle: pickRandom(HAIR_STYLES.filter((h) => h.id !== 'sin-pelo')),
          };
        case 'accesorios':
          return {
            ...prev,
            glasses: pickRandom(GLASSES_STYLES),
            glassesColor: pickRandom(GLASSES_COLORS),
            earring: pickRandom(EARRING_STYLES),
            earringColor: pickRandom(EARRING_COLORS),
            hat: Math.random() > 0.5 ? pickRandom(HAT_STYLES) : 'ninguno',
            hatColor: pickRandom(HAT_COLORS),
          };
        case 'ropa': {
          const harmony = COLOR_HARMONIES[Math.floor(Math.random() * COLOR_HARMONIES.length)];
          return {
            ...prev,
            fullOutfit: 'ninguno',
            shirt: pickRandom(SHIRT_STYLES),
            pants: pickRandom(PANTS_STYLES),
            shoes: pickRandom(SHOE_STYLES),
            shirtColor: harmony.shirtColor,
            pantsColor: harmony.pantsColor,
            shoesColor: harmony.shoesColor,
          };
        }
        case 'pose':
          return { ...prev, pose: pickRandom(POSE_OPTIONS) };
        default:
          return prev;
      }
    });
  };

  const handleSaveOutfitSlot = (slotIdx) => {
    const snapshot = {
      fullOutfit: config.fullOutfit,
      fullOutfitColor: config.fullOutfitColor,
      shirt: config.shirt,
      shirtColor: config.shirtColor,
      pants: config.pants,
      pantsColor: config.pantsColor,
      shoes: config.shoes,
      shoesColor: config.shoesColor,
    };
    setSavedOutfits((prev) => prev.map((item, idx) => (idx === slotIdx ? snapshot : item)));
  };

  const handleApplyOutfitSlot = (slot) => {
    if (!slot) return;
    commitConfig((prev) => ({ ...prev, ...slot }));
  };

  const handleClearOutfitSlot = (slotIdx) => {
    setSavedOutfits((prev) => prev.map((item, idx) => (idx === slotIdx ? null : item)));
  };

  const filteredHairStyles = useMemo(() => {
    return HAIR_STYLES.filter((h) => {
      if (h.id === 'sin-pelo') return false;
      const okLen = hairLengthFilter === 'todos' || h.length === hairLengthFilter;
      const okTex = hairTextureFilter === 'todos' || h.texture === hairTextureFilter;
      return okLen && okTex;
    });
  }, [hairLengthFilter, hairTextureFilter]);

  const quickPoses = useMemo(
    () => POSE_OPTIONS.filter((p) => QUICK_POSE_IDS.includes(p.id)),
    []
  );

  const handleSave = useCallback(() => {
    onSave(config, displayName);
    setSavedSnapshot(JSON.stringify({ config, displayName }));
    if (!isOnboarding) {
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2200);
    }
  }, [config, displayName, isOnboarding, onSave]);

  useEffect(() => {
    if (saveRef) {
      saveRef.current = handleSave;
    }
    return () => {
      if (saveRef) saveRef.current = null;
    };
  }, [saveRef, handleSave]);

  const piecesPreviewBase = useMemo(
    () => ({ ...config, fullOutfit: 'ninguno', pose: 'sonriendo', mobility: 'de-pie' }),
    [config]
  );

  // Sub-pestañas verticales colgantes correspondientes a la pestaña activa
  const currentSubTabMeta = useMemo(() => {
    switch (activeTab) {
      case 'cuerpo':
        return { items: BODY_SUBTABS, value: bodySubTab, onChange: setBodySubTab };
      case 'piel':
        return { items: SKIN_SUBTABS, value: skinSubTab, onChange: setSkinSubTab };
      case 'ojos':
        return { items: FACE_SUBTABS, value: faceSubTab, onChange: setFaceSubTab };
      case 'cabello':
        return { items: HAIR_SUBTABS, value: hairSubTab, onChange: setHairSubTab };
      case 'accesorios':
        return { items: ACCESSORY_SUBTABS, value: accessorySubTab, onChange: setAccessorySubTab };
      case 'ropa':
        return { items: CLOTHING_SUBTABS, value: clothingSubTab, onChange: setClothingSubTab };
      default:
        return null;
    }
  }, [activeTab, bodySubTab, skinSubTab, faceSubTab, hairSubTab, accessorySubTab, clothingSubTab]);

  return (
    <main className={`db-studio ${isOnboarding ? 'db-studio--onboarding' : ''}`}>
      <div className="db-studio__shell">
        <span className="db-frame-corner db-frame-corner--tl" aria-hidden="true" />
        <span className="db-frame-corner db-frame-corner--tr" aria-hidden="true" />
        <span className="db-frame-corner db-frame-corner--bl" aria-hidden="true" />
        <span className="db-frame-corner db-frame-corner--br" aria-hidden="true" />

        {/* Columna izquierda: Espejo arqueado de vestidor + poses + acciones */}
        <section className="db-studio__preview">
          <div className="db-hanger-badge-wrap">
            <HangerBadgeHook />
            <div className="db-studio__badge">
              <span>
                {isOnboarding
                  ? `¡Bienvenido, ${student?.code}! Crea tu personaje`
                  : `${student?.role === 'teacher' ? 'Profesor' : 'Estudiante'} ${student?.code} · ${student?.level}`}
              </span>
            </div>
          </div>

          <div
            data-tour="avatar-stage"
            className={`db-avatar-stage ${
              stageMode === 'mirror' ? 'db-avatar-stage--mirror' : 'db-avatar-stage--classroom'
            }`}
          >
            {stageMode === 'mirror' ? (
              <DressingRoomMirrorBackdrop />
            ) : (
              <img
                src="/assets/classroom-bg.jpg"
                alt=""
                className="db-avatar-stage__bg"
                draggable={false}
              />
            )}
            <div className="db-avatar-stage__scene">
              {stageMode === 'classroom' && (
                <ClassroomChairBack isWheelchair={config.mobility === 'silla-ruedas'} />
              )}
              <DaniAvatar config={config} mode="full" className="db-avatar-stage__svg" />
              {stageMode === 'classroom' && <ClassroomDeskFront />}
            </div>

            {/* Deshacer / Rehacer discretos en la esquina inferior izquierda del espejo */}
            <div className="db-stage-history">
              <button
                type="button"
                className="db-stage-mini-btn"
                disabled={historyPast.length === 0}
                onClick={handleUndo}
                title="Deshacer (Ctrl+Z)"
              >
                <Undo2 size={13} />
              </button>
              <button
                type="button"
                className="db-stage-mini-btn"
                disabled={historyFuture.length === 0}
                onClick={handleRedo}
                title="Rehacer (Ctrl+Y)"
              >
                <Redo2 size={13} />
              </button>
            </div>

            <button
              type="button"
              className="db-stage-toggle"
              onClick={() => setStageMode((m) => (m === 'mirror' ? 'classroom' : 'mirror'))}
              title={stageMode === 'mirror' ? 'Ver en el salón de clases' : 'Ver en el espejo del vestidor'}
            >
              {stageMode === 'mirror' ? '🪞 Vestidor' : '🪑 Salón'}
            </button>
          </div>

          {/* 7 poses rápidas debajo del personaje */}
          <div className="db-quick-poses db-quick-poses--7">
            {quickPoses.map((p) => (
              <button
                key={p.id}
                type="button"
                title={p.label}
                className={`db-pose-chip ${config.pose === p.id ? 'db-pose-chip--active' : ''}`}
                onClick={() => patch('pose', p.id)}
              >
                <span>{p.emoji}</span>
              </button>
            ))}
          </div>

          <label className="db-name-input" data-tour="avatar-name">
            <span>Nombre visible en DaniBridge</span>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              maxLength={24}
            />
          </label>

          <div className="db-studio__preview-actions" data-tour="avatar-tools">
            <button
              type="button"
              className="db-btn db-btn--wood"
              onClick={() => commitConfig(generateRandomAvatarConfig())}
            >
              <Dices size={15} />
              <span>Aleatorio</span>
            </button>
            <button
              type="button"
              className="db-btn db-btn--wood"
              onClick={() =>
                commitConfig({
                  ...DEFAULT_AVATAR_CONFIG,
                  prostheses: { ...DEFAULT_AVATAR_CONFIG.prostheses },
                })
              }
            >
              <RotateCcw size={14} />
              <span>Restablecer</span>
            </button>
          </div>

          <button
            type="button"
            data-tour="avatar-save"
            className="db-btn db-btn--mint db-btn--full db-btn--lg"
            onClick={handleSave}
          >
            <Check size={16} />
            <span>
              {isOnboarding
                ? 'Guardar personaje y entrar al Puente'
                : savedToast
                ? '¡Personaje guardado!'
                : 'Guardar cambios del personaje'}
            </span>
          </button>

          {onLogout && (
            <button type="button" className="db-logout-link" onClick={onLogout}>
              <LogOut size={13} />
              <span>Cambiar de cuenta / Cerrar sesión</span>
            </button>
          )}
        </section>

        {/* Columna derecha: 7 etiquetas colgantes + columna vertical de sub-etiquetas + opciones */}
        <section className="db-studio__controls" data-tour="avatar-panel">
          <div className="db-studio__tabs-rail">
            <div className="db-studio__tabs">
              {STUDIO_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`db-studio__tab ${activeTab === t.id ? 'db-studio__tab--active' : ''}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  <span className="db-studio__tab-hook" aria-hidden="true" />
                  <span className="db-studio__tab-icon">
                    <WardrobeTabIcon id={t.id} />
                  </span>
                  <span className="db-studio__tab-text">{t.label}</span>
                </button>
              ))}
            </div>
            <div className="db-studio__wood-shelf" aria-hidden="true" />
          </div>

          {/* Espacio de trabajo en 2 columnas: cadena vertical izquierda + contenido limpio derecha */}
          <div
            className={`db-studio__workspace ${
              !currentSubTabMeta ? 'db-studio__workspace--single' : ''
            }`}
          >
            {currentSubTabMeta && (
              <aside className="db-subtabs-rail">
                <div className="db-subtabs-chain">
                  {currentSubTabMeta.items.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      className={`db-subtab-v ${
                        currentSubTabMeta.value === st.id ? 'db-subtab-v--active' : ''
                      }`}
                      onClick={() => currentSubTabMeta.onChange(st.id)}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="db-section-dice"
                  onClick={randomizeCurrentTab}
                  title="Cambiar al azar solo esta categoría sin tocar el resto"
                >
                  <Dices size={13} />
                  <span>Azar aquí</span>
                </button>
              </aside>
            )}

            <div className="db-studio__panel" ref={panelRef}>
              {/* ==================== 1. CUERPO ==================== */}
              {activeTab === 'cuerpo' && (
                <>
                  {bodySubTab === 'tono' && (
                    <SwatchRow
                      items={SKIN_TONES}
                      value={config.skinTone}
                      onChange={(v) => patch('skinTone', v)}
                      large
                    />
                  )}

                  {bodySubTab === 'complexion' && (
                    <VisualCardGrid
                      items={BODY_BUILDS}
                      value={config.bodyBuild}
                      onChange={(v) => patch('bodyBuild', v)}
                      baseConfig={{ ...config, pose: 'sonriendo' }}
                      propKey="bodyBuild"
                      previewMode="full"
                    />
                  )}

                  {bodySubTab === 'movilidad' && (
                    <>
                      <VisualCardGrid
                        items={MOBILITY_OPTIONS}
                        value={config.mobility}
                        onChange={(v) => patch('mobility', v)}
                        baseConfig={{ ...config, pose: 'sonriendo' }}
                        propKey="mobility"
                        previewMode="full"
                      />
                      {config.mobility === 'silla-ruedas' && (
                        <SwatchRow
                          items={WHEELCHAIR_COLORS}
                          value={config.wheelchairColor}
                          onChange={(v) => patch('wheelchairColor', v)}
                        />
                      )}
                    </>
                  )}

                  {bodySubTab === 'implante' && (
                    <VisualCardGrid
                      items={HEARING_AID_OPTIONS}
                      value={config.hearingAid}
                      onChange={(v) => patch('hearingAid', v)}
                      baseConfig={{ ...config, hijab: 'ninguno', headphones: 'ninguno' }}
                      propKey="hearingAid"
                      previewMode="head"
                    />
                  )}

                  {bodySubTab === 'protesis' && (
                    <div className="db-studio-group">
                      <div className="db-vcard-grid">
                        {PROSTHESIS_PARTS.map((part) => {
                          const active = Boolean(config.prostheses?.[part.id]);
                          const previewCfg = {
                            ...config,
                            mobility: 'de-pie',
                            pose: 'sonriendo',
                            fullOutfit: 'ninguno',
                            prostheses: {
                              leftArm: part.id === 'leftArm',
                              rightArm: part.id === 'rightArm',
                              leftLeg: part.id === 'leftLeg',
                              rightLeg: part.id === 'rightLeg',
                            },
                          };
                          return (
                            <button
                              key={part.id}
                              type="button"
                              className={`db-vcard ${active ? 'db-vcard--active' : ''}`}
                              onClick={() => toggleProsthesis(part.id)}
                            >
                              <div className="db-vcard__thumb">
                                <DaniAvatar
                                  config={previewCfg}
                                  mode="full"
                                  className="db-vcard__svg"
                                />
                              </div>
                              <span className="db-vcard__label">{part.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* ==================== 2. RASGOS ==================== */}
              {activeTab === 'piel' && (
                <>
                  {skinSubTab === 'vitiligo' && (
                    <VisualCardGrid
                      items={VITILIGO_OPTIONS}
                      value={config.vitiligo}
                      onChange={(v) => patch('vitiligo', v)}
                      baseConfig={config}
                      propKey="vitiligo"
                      previewMode="face"
                    />
                  )}

                  {skinSubTab === 'pecas' && (
                    <VisualCardGrid
                      items={FRECKLE_OPTIONS}
                      value={config.freckles}
                      onChange={(v) => patch('freckles', v)}
                      baseConfig={config}
                      propKey="freckles"
                      previewMode="face"
                    />
                  )}

                  {skinSubTab === 'lunar' && (
                    <>
                      <VisualCardGrid
                        items={MOLE_OPTIONS}
                        value={config.mole}
                        onChange={(v) => patch('mole', v)}
                        baseConfig={config}
                        propKey="mole"
                        previewMode="face"
                      />
                      <ToggleRow
                        label="Rubor suave en mejillas"
                        checked={config.blush}
                        onChange={(v) => patch('blush', v)}
                      />
                    </>
                  )}
                </>
              )}

              {/* ==================== 3. ROSTRO ==================== */}
              {activeTab === 'ojos' && (
                <>
                  {faceSubTab === 'rostro' && (
                    <VisualCardGrid
                      items={FACE_SHAPES}
                      value={config.faceShape}
                      onChange={(v) => patch('faceShape', v)}
                      baseConfig={config}
                      propKey="faceShape"
                      previewMode="head"
                    />
                  )}

                  {/* Orden pedido: 1. Paleta de color -> 2. Heterocromía -> 3. Forma de ojos */}
                  {faceSubTab === 'ojos' && (
                    <>
                      <SwatchRow
                        items={EYE_COLORS}
                        value={config.eyeColorLeft}
                        onChange={(v) => {
                          commitConfig((prev) => ({
                            ...prev,
                            eyeColorLeft: v,
                            eyeColorRight: prev.heterochromia ? prev.eyeColorRight : v,
                          }));
                        }}
                        large
                      />
                      <ToggleRow
                        label="Heterocromía (ojos de diferente color)"
                        checked={config.heterochromia}
                        onChange={(v) => patch('heterochromia', v)}
                      />
                      {config.heterochromia && (
                        <SwatchRow
                          items={EYE_COLORS}
                          value={config.eyeColorRight}
                          onChange={(v) => patch('eyeColorRight', v)}
                        />
                      )}
                      <VisualCardGrid
                        items={EYE_SHAPES}
                        value={config.eyeShape}
                        onChange={(v) => patch('eyeShape', v)}
                        baseConfig={{ ...config, glasses: 'ningunas' }}
                        propKey="eyeShape"
                        previewMode="face"
                      />
                    </>
                  )}

                  {faceSubTab === 'cejas' && (
                    <VisualCardGrid
                      items={EYEBROW_SHAPES}
                      value={config.eyebrowShape}
                      onChange={(v) => patch('eyebrowShape', v)}
                      baseConfig={{ ...config, glasses: 'ningunas' }}
                      propKey="eyebrowShape"
                      previewMode="face"
                    />
                  )}

                  {faceSubTab === 'nariz' && (
                    <VisualCardGrid
                      items={NOSE_SHAPES}
                      value={config.noseShape}
                      onChange={(v) => patch('noseShape', v)}
                      baseConfig={config}
                      propKey="noseShape"
                      previewMode="face"
                    />
                  )}

                  {faceSubTab === 'boca' && (
                    <>
                      <VisualCardGrid
                        items={MOUTH_STYLES}
                        value={config.mouthStyle}
                        onChange={(v) => patch('mouthStyle', v)}
                        baseConfig={config}
                        propKey="mouthStyle"
                        previewMode="face"
                      />
                      <div className="db-studio-group">
                        <ToggleRow
                          label="Hoyuelos al sonreír"
                          checked={config.dimples}
                          onChange={(v) => patch('dimples', v)}
                        />
                        <ToggleRow
                          label="Brackets en sonrisas abiertas"
                          checked={config.braces}
                          onChange={(v) => patch('braces', v)}
                        />
                      </div>
                    </>
                  )}
                </>
              )}

              {/* ==================== 4. CABELLO ==================== */}
              {activeTab === 'cabello' && (
                <>
                  {hairSubTab === 'color' && (
                    <SwatchRow
                      items={HAIR_COLORS}
                      value={config.hairColor}
                      onChange={(v) => patch('hairColor', v)}
                      large
                    />
                  )}

                  {hairSubTab === 'barba' && (
                    <VisualCardGrid
                      items={FACIAL_HAIR_STYLES}
                      value={config.facialHair}
                      onChange={(v) => patch('facialHair', v)}
                      baseConfig={config}
                      propKey="facialHair"
                      previewMode="face"
                    />
                  )}

                  {hairSubTab === 'estilo' && (
                    <div className="db-studio-group">
                      <div className="db-hair-toolbar">
                        <div className="db-hair-pills">
                          {HAIR_LENGTH_FILTERS.map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              className={`db-mini-pill ${
                                hairLengthFilter === f.id ? 'db-mini-pill--active' : ''
                              }`}
                              onClick={() => setHairLengthFilter(f.id)}
                            >
                              {f.label}
                            </button>
                          ))}
                        </div>
                        <div className="db-hair-pills">
                          {HAIR_TEXTURE_FILTERS.map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              className={`db-mini-pill ${
                                hairTextureFilter === f.id ? 'db-mini-pill--active' : ''
                              }`}
                              onClick={() => setHairTextureFilter(f.id)}
                            >
                              {f.label}
                            </button>
                          ))}
                          <button
                            type="button"
                            className={`db-mini-pill ${
                              config.hairStyle === 'sin-pelo' ? 'db-mini-pill--active' : ''
                            }`}
                            onClick={() => patch('hairStyle', 'sin-pelo')}
                          >
                            Sin pelo
                          </button>
                        </div>
                      </div>

                      {filteredHairStyles.length === 0 ? (
                        <p className="db-empty-filter">
                          No hay peinados con esa combinación. Prueba seleccionar "Todos".
                        </p>
                      ) : (
                        <VisualCardGrid
                          items={filteredHairStyles}
                          value={config.hairStyle}
                          onChange={(v) => patch('hairStyle', v)}
                          baseConfig={{ ...config, hat: 'ninguno', hijab: 'ninguno' }}
                          propKey="hairStyle"
                          previewMode="head"
                        />
                      )}
                    </div>
                  )}
                </>
              )}

              {/* ==================== 5. ACCESORIOS ==================== */}
              {activeTab === 'accesorios' && (
                <>
                  {accessorySubTab === 'gafas' && (
                    <>
                      <SwatchRow
                        items={GLASSES_COLORS}
                        value={config.glassesColor}
                        onChange={(v) => patch('glassesColor', v)}
                      />
                      <VisualCardGrid
                        items={GLASSES_STYLES}
                        value={config.glasses}
                        onChange={(v) => patch('glasses', v)}
                        baseConfig={config}
                        propKey="glasses"
                        previewMode="head"
                      />
                    </>
                  )}

                  {accessorySubTab === 'aretes' && (
                    <>
                      <SwatchRow
                        items={EARRING_COLORS}
                        value={config.earringColor}
                        onChange={(v) => patch('earringColor', v)}
                      />
                      <VisualCardGrid
                        items={EARRING_STYLES}
                        value={config.earring}
                        onChange={(v) => patch('earring', v)}
                        baseConfig={{ ...config, hijab: 'ninguno' }}
                        propKey="earring"
                        previewMode="head"
                      />
                    </>
                  )}

                  {accessorySubTab === 'gorras' && (
                    <>
                      <SwatchRow
                        items={HAT_COLORS}
                        value={config.hatColor}
                        onChange={(v) => patch('hatColor', v)}
                      />
                      <VisualCardGrid
                        items={HAT_STYLES}
                        value={config.hat}
                        onChange={(v) => patch('hat', v)}
                        baseConfig={config}
                        propKey="hat"
                        previewMode="head"
                      />
                    </>
                  )}

                  {accessorySubTab === 'diademas' && (
                    <>
                      <SwatchRow
                        items={HEADBAND_COLORS}
                        value={config.headbandColor}
                        onChange={(v) => patch('headbandColor', v)}
                      />
                      <VisualCardGrid
                        items={HEADBAND_STYLES}
                        value={config.headband}
                        onChange={(v) => patch('headband', v)}
                        baseConfig={{ ...config, hat: 'ninguno' }}
                        propKey="headband"
                        previewMode="head"
                      />
                    </>
                  )}

                  {accessorySubTab === 'hiyab' && (
                    <>
                      <SwatchRow
                        items={HIJAB_COLORS}
                        value={config.hijabColor}
                        onChange={(v) => patch('hijabColor', v)}
                      />
                      <VisualCardGrid
                        items={HIJAB_STYLES}
                        value={config.hijab}
                        onChange={(v) => patch('hijab', v)}
                        baseConfig={config}
                        propKey="hijab"
                        previewMode="head"
                      />
                    </>
                  )}

                  {accessorySubTab === 'audifonos' && (
                    <>
                      <SwatchRow
                        items={HEADPHONE_COLORS}
                        value={config.headphonesColor}
                        onChange={(v) => patch('headphonesColor', v)}
                      />
                      <VisualCardGrid
                        items={HEADPHONE_STYLES}
                        value={config.headphones}
                        onChange={(v) => patch('headphones', v)}
                        baseConfig={config}
                        propKey="headphones"
                        previewMode="head"
                      />
                    </>
                  )}
                </>
              )}

              {/* ==================== 6. ROPA ==================== */}
              {activeTab === 'ropa' && (
                <>
                  {clothingSubTab === 'looks' && (
                    <>
                      {/* Paletas de colores armonizadas en 1 clic */}
                      <div className="db-harmony-row">
                        {COLOR_HARMONIES.map((h) => (
                          <button
                            key={h.id}
                            type="button"
                            className="db-harmony-pill"
                            onClick={() =>
                              commitConfig((prev) => ({
                                ...prev,
                                fullOutfit: 'ninguno',
                                shirtColor: h.shirtColor,
                                pantsColor: h.pantsColor,
                                shoesColor: h.shoesColor,
                              }))
                            }
                            title={`Combinar colores: ${h.label}`}
                          >
                            <span className="db-harmony-dots">
                              {h.dots.map((c, idx) => (
                                <span key={idx} style={{ backgroundColor: c }} />
                              ))}
                            </span>
                            <span>{h.label}</span>
                          </button>
                        ))}
                      </div>

                      {/* 6 Looks completos en 1 clic */}
                      <div className="db-vcard-grid">
                        {QUICK_LOOKS.map((look) => {
                          const previewCfg = { ...config, pose: 'sonriendo', ...look.patch };
                          return (
                            <button
                              key={look.id}
                              type="button"
                              className="db-vcard"
                              onClick={() =>
                                commitConfig((prev) => ({ ...prev, ...look.patch }))
                              }
                            >
                              <div className="db-vcard__thumb">
                                <DaniAvatar
                                  config={previewCfg}
                                  mode="full"
                                  className="db-vcard__svg"
                                />
                              </div>
                              <span className="db-vcard__label">{look.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {clothingSubTab === 'camisa' && (
                    <>
                      <SwatchRow
                        items={CLOTHING_COLORS}
                        value={config.shirtColor}
                        onChange={(v) =>
                          commitConfig((prev) => ({ ...prev, fullOutfit: 'ninguno', shirtColor: v }))
                        }
                      />
                      <VisualCardGrid
                        items={SHIRT_STYLES}
                        value={config.fullOutfit === 'ninguno' ? config.shirt : ''}
                        onChange={(v) =>
                          commitConfig((prev) => ({ ...prev, fullOutfit: 'ninguno', shirt: v }))
                        }
                        baseConfig={piecesPreviewBase}
                        propKey="shirt"
                        previewMode="torso"
                      />
                    </>
                  )}

                  {clothingSubTab === 'pantalones' && (
                    <>
                      <SwatchRow
                        items={CLOTHING_COLORS}
                        value={config.pantsColor}
                        onChange={(v) =>
                          commitConfig((prev) => ({ ...prev, fullOutfit: 'ninguno', pantsColor: v }))
                        }
                      />
                      <VisualCardGrid
                        items={PANTS_STYLES}
                        value={config.fullOutfit === 'ninguno' ? config.pants : ''}
                        onChange={(v) =>
                          commitConfig((prev) => ({ ...prev, fullOutfit: 'ninguno', pants: v }))
                        }
                        baseConfig={piecesPreviewBase}
                        propKey="pants"
                        previewMode="legs"
                      />
                    </>
                  )}

                  {clothingSubTab === 'zapatos' && (
                    <>
                      <SwatchRow
                        items={CLOTHING_COLORS}
                        value={config.shoesColor}
                        onChange={(v) =>
                          commitConfig((prev) => ({ ...prev, fullOutfit: 'ninguno', shoesColor: v }))
                        }
                      />
                      <VisualCardGrid
                        items={SHOE_STYLES}
                        value={config.fullOutfit === 'ninguno' ? config.shoes : ''}
                        onChange={(v) =>
                          commitConfig((prev) => ({ ...prev, fullOutfit: 'ninguno', shoes: v }))
                        }
                        baseConfig={piecesPreviewBase}
                        propKey="shoes"
                        previewMode="shoes"
                      />
                    </>
                  )}

                  {clothingSubTab === 'completa' && (
                    <>
                      <SwatchRow
                        items={CLOTHING_COLORS}
                        value={config.fullOutfitColor}
                        onChange={(v) => patch('fullOutfitColor', v)}
                      />
                      <VisualCardGrid
                        items={FULL_OUTFIT_STYLES}
                        value={config.fullOutfit}
                        onChange={(v) => patch('fullOutfit', v)}
                        baseConfig={{ ...config, pose: 'sonriendo', mobility: 'de-pie' }}
                        propKey="fullOutfit"
                        previewMode="full"
                      />
                    </>
                  )}

                  {clothingSubTab === 'favoritos' && (
                    <div className="db-outfits-grid">
                      {savedOutfits.map((slot, idx) => (
                        <div key={idx} className="db-outfit-slot">
                          {slot ? (
                            <>
                              <button
                                type="button"
                                className="db-outfit-slot__preview"
                                onClick={() => handleApplyOutfitSlot(slot)}
                              >
                                <DaniAvatar
                                  config={{ ...config, pose: 'sonriendo', ...slot }}
                                  mode="full"
                                  className="db-vcard__svg"
                                />
                              </button>
                              <div className="db-outfit-slot__actions">
                                <button
                                  type="button"
                                  className="db-mini-pill db-mini-pill--active"
                                  onClick={() => handleApplyOutfitSlot(slot)}
                                >
                                  Usar Look {idx + 1}
                                </button>
                                <button
                                  type="button"
                                  className="db-mini-pill"
                                  title="Reemplazar con ropa actual"
                                  onClick={() => handleSaveOutfitSlot(idx)}
                                >
                                  <BookmarkPlus size={12} />
                                </button>
                                <button
                                  type="button"
                                  className="db-mini-pill"
                                  title="Borrar espacio"
                                  onClick={() => handleClearOutfitSlot(idx)}
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="db-outfit-slot__empty"
                              onClick={() => handleSaveOutfitSlot(idx)}
                            >
                              <BookmarkPlus size={22} />
                              <span>Guardar ropa actual en Look {idx + 1}</span>
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* ==================== 7. POSES ==================== */}
              {activeTab === 'pose' && (
                <VisualCardGrid
                  items={POSE_OPTIONS}
                  value={config.pose}
                  onChange={(v) => patch('pose', v)}
                  baseConfig={config}
                  propKey="pose"
                  previewMode="full"
                />
              )}
            </div>
          </div>
        </section>
      </div>

      <SpotlightTutorial
        steps={AVATAR_TUTORIAL_STEPS}
        active={showTutorial}
        onStepChange={handleTutorialStepChange}
        onComplete={() => onFinishTutorial?.()}
        onSkip={() => onFinishTutorial?.()}
      />
    </main>
  );
}
