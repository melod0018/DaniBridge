import React, { useState, useEffect, useCallback, useLayoutEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Gamepad2,
  Layers,
  MessageSquareQuote,
  PlayCircle,
  Sparkles,
  X,
} from 'lucide-react';

const PREVIEW_MODULES = [
  {
    id: 'grabada',
    label: 'Clase grabada',
    sub: 'Video DaniCall',
    tip: 'Mira tu clase grabada cuando quieras, tipo YouTube.',
    isCenter: true,
  },
  {
    id: 'repaso',
    label: 'Repaso / Mapa',
    sub: 'Esquema visual',
    tip: 'Resumen visual con audio, cero texto aburrido.',
    color: '#25B8B0',
    icon: Layers,
  },
  {
    id: 'expresiones',
    label: 'Expresiones / Lectura',
    sub: 'Audio y contexto',
    tip: 'Frases reales y mini-lecturas con pronunciación.',
    color: '#48A9E6',
    icon: MessageSquareQuote,
  },
  {
    id: 'vocabulario',
    label: 'Vocabulario',
    sub: 'Tarjetas + audio',
    tip: 'Tarjetas interactivas con trucos para recordar.',
    color: '#F29F38',
    icon: BookOpen,
  },
  {
    id: 'juegos',
    label: 'Juegos',
    sub: 'Retos interactivos',
    tip: 'Juegos rápidos para practicar lo de esa clase.',
    color: '#A12A48',
    icon: Gamepad2,
  },
];

/**
 * Vista previa interactiva de "Repasar clase": el estudiante toca cualquiera de los 5 botones
 * para descubrir en 1 línea qué hace cada módulo.
 */
export function ClassReviewPreviewVisual() {
  const [selectedId, setSelectedId] = useState('grabada');
  const active = PREVIEW_MODULES.find((m) => m.id === selectedId) || PREVIEW_MODULES[0];

  return (
    <div className="db-tour-preview" aria-label="Vista previa interactiva de Repasar clase">
      <div className="db-tour-preview__bar">
        <span className="db-tour-preview__tag">TOCA CADA BOTÓN PARA EXPLORAR</span>
        <span className="db-tour-preview__pill">5 módulos</span>
      </div>

      <div className="db-tour-preview__grid">
        {PREVIEW_MODULES.map((mod) => {
          const isSelected = mod.id === selectedId;
          if (mod.isCenter) {
            return (
              <button
                key={mod.id}
                type="button"
                className={`db-tour-preview__center ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedId(mod.id)}
              >
                <PlayCircle size={19} color="#fff" />
                <strong>{mod.label}</strong>
                <small>{mod.sub}</small>
              </button>
            );
          }
          const Icon = mod.icon;
          return (
            <button
              key={mod.id}
              type="button"
              className={`db-tour-preview__sat ${isSelected ? 'is-selected' : ''}`}
              onClick={() => setSelectedId(mod.id)}
            >
              <span className="db-tour-preview__ico" style={{ background: mod.color }}>
                <Icon size={13} color="#fff" />
              </span>
              <div>
                <strong>{mod.label}</strong>
                <small>{mod.sub}</small>
              </div>
            </button>
          );
        })}
      </div>

      <div className="db-tour-preview__tip">
        <strong>{active.label}:</strong> {active.tip}
      </div>
    </div>
  );
}

/**
 * Widget interactivo de 2 botones: ¿Qué pasa si asistes vs. si faltas?
 */
function AttendanceToggleVisual() {
  const [tab, setTab] = useState('attend');
  return (
    <div className="db-tour-toggle-box">
      <div className="db-tour-toggle-btns">
        <button
          type="button"
          className={`db-tour-toggle-btn ${tab === 'attend' ? 'is-active' : ''}`}
          onClick={() => setTab('attend')}
        >
          ✅ Si asistes
        </button>
        <button
          type="button"
          className={`db-tour-toggle-btn ${tab === 'miss' ? 'is-active' : ''}`}
          onClick={() => setTab('miss')}
        >
          📹 Si faltas
        </button>
      </div>
      <div className="db-tour-toggle-result">
        {tab === 'attend'
          ? 'Tu teacher marca asistencia: el puente se pinta a color y tu personaje camina solito.'
          : '¡Sin drama! Queda En construcción y la desbloqueas viendo la clase grabada.'}
      </div>
    </div>
  );
}

/**
 * Widget interactivo de 2 chips: Clase 5 (Checkpoint) vs. Clase 10 (Bridge Check)
 */
function MilestonesToggleVisual() {
  const [tab, setTab] = useState('c5');
  return (
    <div className="db-tour-toggle-box">
      <div className="db-tour-toggle-btns">
        <button
          type="button"
          className={`db-tour-toggle-btn ${tab === 'c5' ? 'is-active' : ''}`}
          onClick={() => setTab('c5')}
        >
          🛡️ Clase 5 · Checkpoint
        </button>
        <button
          type="button"
          className={`db-tour-toggle-btn ${tab === 'c10' ? 'is-active' : ''}`}
          onClick={() => setTab('c10')}
        >
          🏆 Clase 10 · Bridge Check
        </button>
      </div>
      <div className="db-tour-toggle-result">
        {tab === 'c5'
          ? 'Cruzas la torre central con un mini-repaso de mitad de puente.'
          : 'Reto final de 4 habilidades para terminar el puente y pasar al siguiente Crossing.'}
      </div>
    </div>
  );
}

/**
 * Tutorial interactivo con efecto Foco / Spotlight:
 * - Textos ultracortos (1 línea) + botones interactivos para que nunca canse leer.
 * - Deja el área iluminada 100% clickeable para que el estudiante vista su personaje en vivo.
 */
export function SpotlightTutorial({
  steps = [],
  active = false,
  actionDone = false,
  onStepChange,
  onComplete,
  onSkip,
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const [rect, setRect] = useState(null);
  const [cardSize, setCardSize] = useState({ width: 330, height: 200 });
  const cardRef = useRef(null);

  const step = steps[stepIdx] || null;
  const total = steps.length;

  useEffect(() => {
    if (active) {
      setStepIdx(0);
    }
  }, [active]);

  useEffect(() => {
    if (!active || !step) return;
    onStepChange?.(step, stepIdx);
  }, [active, step, stepIdx, onStepChange]);

  const measureTarget = useCallback(() => {
    if (!active || !step?.targetSelector) {
      setRect(null);
      return;
    }
    const el = document.querySelector(step.targetSelector);
    if (!el) {
      setRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) {
      setRect(null);
      return;
    }
    const pad = step.padding ?? 10;
    const isCircle = step.shape === 'circle';
    if (isCircle) {
      const size = Math.min(
        Math.max(r.width, r.height) + pad * 2,
        Math.min(window.innerWidth, window.innerHeight) * 0.72
      );
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      setRect({
        left: cx - size / 2,
        top: cy - size / 2,
        width: size,
        height: size,
        isCircle: true,
      });
    } else {
      setRect({
        left: Math.max(6, r.left - pad),
        top: Math.max(6, r.top - pad),
        width: Math.min(window.innerWidth - 12, r.width + pad * 2),
        height: Math.min(window.innerHeight - 12, r.height + pad * 2),
        isCircle: false,
      });
    }
  }, [active, step]);

  useEffect(() => {
    if (!active) return undefined;
    measureTarget();
    const t1 = setTimeout(measureTarget, 80);
    const t2 = setTimeout(measureTarget, 260);
    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, true);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget, true);
    };
  }, [active, measureTarget]);

  useLayoutEffect(() => {
    if (!active || !cardRef.current) return;
    const cr = cardRef.current.getBoundingClientRect();
    if (cr.width > 0 && cr.height > 0) {
      setCardSize({ width: cr.width, height: cr.height });
    }
  }, [active, stepIdx, rect]);

  if (!active || !step) return null;

  const isFirst = stepIdx === 0;
  const isLast = stepIdx === total - 1;

  const handleNext = () => {
    if (isLast) {
      onComplete?.();
    } else {
      setStepIdx((i) => i + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirst) setStepIdx((i) => i - 1);
  };

  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
  const margin = 14;
  let cardStyle = {};

  if (!rect) {
    cardStyle = {
      left: '50%',
      top: '50%',
      transform: 'translate(-50%, -50%)',
    };
  } else {
    const cw = Math.min(cardSize.width || 330, vw - margin * 2);
    const ch = cardSize.height || 190;
    const spaceRight = vw - (rect.left + rect.width);
    const spaceLeft = rect.left;
    const spaceBottom = vh - (rect.top + rect.height);
    const spaceTop = rect.top;

    let left = margin;
    let top = margin;

    const preferred = step.placement || 'auto';
    const fitsLeft = spaceLeft >= cw + margin * 2;
    const fitsRight = spaceRight >= cw + margin * 2;
    const fitsBottom = spaceBottom >= ch + margin * 2;
    const fitsTop = spaceTop >= ch + margin * 2;

    if ((preferred === 'left' && fitsLeft) || (preferred === 'auto' && fitsLeft && !fitsBottom)) {
      left = rect.left - cw - margin;
      top = Math.max(margin, Math.min(vh - ch - margin, rect.top + rect.height / 2 - ch / 2));
    } else if ((preferred === 'right' && fitsRight) || (preferred === 'auto' && fitsRight && !fitsBottom)) {
      left = rect.left + rect.width + margin;
      top = Math.max(margin, Math.min(vh - ch - margin, rect.top + rect.height / 2 - ch / 2));
    } else if ((preferred === 'top' && fitsTop) || (preferred === 'auto' && fitsTop && !fitsBottom)) {
      left = Math.max(margin, Math.min(vw - cw - margin, rect.left + rect.width / 2 - cw / 2));
      top = rect.top - ch - margin;
    } else if (fitsBottom) {
      left = Math.max(margin, Math.min(vw - cw - margin, rect.left + rect.width / 2 - cw / 2));
      top = rect.top + rect.height + margin;
    } else if (fitsLeft) {
      left = rect.left - cw - margin;
      top = Math.max(margin, Math.min(vh - ch - margin, rect.top + rect.height / 2 - ch / 2));
    } else if (fitsRight) {
      left = rect.left + rect.width + margin;
      top = Math.max(margin, Math.min(vh - ch - margin, rect.top + rect.height / 2 - ch / 2));
    } else {
      left = Math.max(margin, (vw - cw) / 2);
      top = Math.max(margin, vh - ch - margin);
    }

    cardStyle = { left: `${Math.round(left)}px`, top: `${Math.round(top)}px` };
  }

  return (
    <div className="db-tour-root" data-camera-ignore="true">
      {!rect ? (
        <div className="db-tour-backdrop" />
      ) : (
        <div
          className={`db-tour-spotlight ${rect.isCircle ? 'db-tour-spotlight--circle' : ''}`}
          style={{
            left: `${rect.left}px`,
            top: `${rect.top}px`,
            width: `${rect.width}px`,
            height: `${rect.height}px`,
          }}
        />
      )}

      <div
        ref={cardRef}
        className={`db-tour-card ${step.wide ? 'db-tour-card--wide' : ''}`}
        style={cardStyle}
        role="dialog"
        aria-modal="true"
      >
        <div className="db-tour-card__top">
          <div className="db-tour-pills-row">
            <span className="db-tour-step-pill">
              <Sparkles size={12} />
              <span>
                {stepIdx + 1} / {total}
              </span>
            </span>
            {actionDone && (
              <span className="db-tour-done-pill">
                <Check size={12} strokeWidth={3} />
                <span>¡Genial!</span>
              </span>
            )}
          </div>
          <button
            type="button"
            className="db-tour-skip-x"
            onClick={() => (onSkip ? onSkip() : onComplete?.())}
            title="Omitir tutorial"
            aria-label="Omitir tutorial"
          >
            <X size={15} />
          </button>
        </div>

        <div className="db-tour-progress">
          <div style={{ width: `${((stepIdx + 1) / total) * 100}%` }} />
        </div>

        <h3 className="db-tour-card__title">{step.title}</h3>
        {step.body && <p className="db-tour-card__body">{step.body}</p>}

        {step.extra === 'class-preview' && <ClassReviewPreviewVisual />}
        {step.extra === 'attendance-toggle' && <AttendanceToggleVisual />}
        {step.extra === 'milestones-toggle' && <MilestonesToggleVisual />}

        <div className="db-tour-card__actions">
          <button
            type="button"
            className="db-tour-link-skip"
            onClick={() => (onSkip ? onSkip() : onComplete?.())}
          >
            Saltar
          </button>

          <div className="db-tour-nav-btns">
            {!isFirst && (
              <button type="button" className="db-btn db-btn--outline db-btn--sm" onClick={handlePrev}>
                <ArrowLeft size={13} />
                <span>Atrás</span>
              </button>
            )}
            <button type="button" className="db-btn db-btn--primary db-btn--sm" onClick={handleNext}>
              <span>{step.nextLabel || (isLast ? '¡Listo!' : 'Siguiente')}</span>
              {!isLast && <ArrowRight size={13} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
