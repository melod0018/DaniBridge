import React, { useState, useEffect, useCallback, useLayoutEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Gamepad2,
  Layers,
  MessageSquareQuote,
  PlayCircle,
  Sparkles,
  X,
} from 'lucide-react';

/**
 * Vista previa visual (solo lectura) de lo que desbloquea el estudiante al completar una clase.
 * Se muestra dentro del tutorial del mapa para que conozca el Hub de 5 botones desde el día 1.
 */
export function ClassReviewPreviewVisual() {
  return (
    <div className="db-tour-preview" aria-label="Vista previa de Repasar clase">
      <div className="db-tour-preview__bar">
        <span className="db-tour-preview__tag">CLASE COMPLETADA · REPASAR CLASE</span>
        <span className="db-tour-preview__pill">5 módulos</span>
      </div>

      <div className="db-tour-preview__hub">
        <div className="db-tour-preview__grid">
          <div className="db-tour-preview__sat">
            <span className="db-tour-preview__ico" style={{ background: '#25B8B0' }}>
              <Layers size={13} color="#fff" />
            </span>
            <div>
              <strong>Repaso / Mapa</strong>
              <small>Esquema visual</small>
            </div>
          </div>

          <div className="db-tour-preview__sat">
            <span className="db-tour-preview__ico" style={{ background: '#48A9E6' }}>
              <MessageSquareQuote size={13} color="#fff" />
            </span>
            <div>
              <strong>Expresiones / Lectura</strong>
              <small>Audio y contexto</small>
            </div>
          </div>

          <div className="db-tour-preview__center">
            <PlayCircle size={20} color="#fff" />
            <strong>Clase grabada</strong>
            <small>Video DaniCall</small>
          </div>

          <div className="db-tour-preview__sat">
            <span className="db-tour-preview__ico" style={{ background: '#F29F38' }}>
              <BookOpen size={13} color="#fff" />
            </span>
            <div>
              <strong>Vocabulario</strong>
              <small>Tarjetas + audio</small>
            </div>
          </div>

          <div className="db-tour-preview__sat">
            <span className="db-tour-preview__ico" style={{ background: '#A12A48' }}>
              <Gamepad2 size={13} color="#fff" />
            </span>
            <div>
              <strong>Juegos</strong>
              <small>Retos interactivos</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Tutorial interactivo con efecto Foco / Spotlight:
 * - Oscurece el resto de la pantalla en negro y recorta un círculo/área iluminada sobre el elemento objetivo.
 * - Deja el área iluminada 100% clickeable (pointer-events: none en el foco) para que el estudiante
 *   pueda elegir su ropa, cabello, rasgos y pose en tiempo real mientras avanza por la guía.
 */
export function SpotlightTutorial({
  steps = [],
  active = false,
  onStepChange,
  onComplete,
  onSkip,
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const [rect, setRect] = useState(null);
  const [cardSize, setCardSize] = useState({ width: 340, height: 220 });
  const cardRef = useRef(null);

  const step = steps[stepIdx] || null;
  const total = steps.length;

  // Reiniciar al paso 0 cada vez que se activa el tutorial
  useEffect(() => {
    if (active) {
      setStepIdx(0);
    }
  }, [active]);

  // Avisar al componente padre cuando cambia el paso (ej. para abrir la pestaña/subpestaña exacta en el Armario)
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
      const size = Math.min(Math.max(r.width, r.height) + pad * 2, Math.min(window.innerWidth, window.innerHeight) * 0.72);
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
    // Medir al instante y un frame después (por si el padre acaba de cambiar de pestaña)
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

  // Calcular posición óptima del pop-up sin tapar el foco ni salirse de pantalla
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
    const cw = Math.min(cardSize.width || 340, vw - margin * 2);
    const ch = cardSize.height || 210;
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
      // Fallback seguro en pantallas muy pequeñas: esquina inferior centrada
      left = Math.max(margin, (vw - cw) / 2);
      top = Math.max(margin, vh - ch - margin);
    }

    cardStyle = { left: `${Math.round(left)}px`, top: `${Math.round(top)}px` };
  }

  return (
    <div className="db-tour-root" data-camera-ignore="true">
      {/* Fondo oscuro completo cuando no hay foco específico (ej. Bienvenida o Vista previa) */}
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

      {/* Tarjeta flotante de instrucciones */}
      <div
        ref={cardRef}
        className={`db-tour-card ${step.wide ? 'db-tour-card--wide' : ''}`}
        style={cardStyle}
        role="dialog"
        aria-modal="true"
      >
        <div className="db-tour-card__top">
          <span className="db-tour-step-pill">
            <Sparkles size={12} />
            <span>
              Paso {stepIdx + 1} de {total}
            </span>
          </span>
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
        <p className="db-tour-card__body">{step.body}</p>

        {step.extra === 'class-preview' && <ClassReviewPreviewVisual />}

        {step.hint && <p className="db-tour-card__hint">{step.hint}</p>}

        <div className="db-tour-card__actions">
          <button
            type="button"
            className="db-tour-link-skip"
            onClick={() => (onSkip ? onSkip() : onComplete?.())}
          >
            Saltar guía
          </button>

          <div className="db-tour-nav-btns">
            {!isFirst && (
              <button type="button" className="db-btn db-btn--outline db-btn--sm" onClick={handlePrev}>
                <ArrowLeft size={13} />
                <span>Atrás</span>
              </button>
            )}
            <button type="button" className="db-btn db-btn--primary db-btn--sm" onClick={handleNext}>
              <span>{step.nextLabel || (isLast ? '¡Entendido!' : 'Siguiente')}</span>
              {!isLast && <ArrowRight size={13} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
