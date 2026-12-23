import React from 'react';
import { ArrowRight, Compass, Lock, RotateCcw, ShieldCheck, Award } from 'lucide-react';

/**
 * Tarjeta flotante única (azul marino flat con flechita señalando al nodo).
 * Adapta contenido según estado: Completada, Activa, Futura y Hitos (Checkpoint / Bridge Check).
 */
export function NodePopoverCard({
  lesson,
  status,
  screenPos,
  viewport,
  onStartLesson,
  onOpenVocabulary,
  onGoToActive,
}) {
  if (!lesson || !screenPos) return null;

  const isCompactViewport = viewport.height <= 500 || viewport.width <= 480;
  const cardWidth = isCompactViewport ? 236 : 286;
  const approxCardHeight = lesson.evaluationSkills ? 245 : 205;

  // Dar espacio extra arriba para no tapar la grúa (clase activa) ni la torre/arco en hitos
  const isMilestone = lesson.kind === 'checkpoint' || lesson.kind === 'bridge-check';
  const topClearance = isMilestone ? 92 : status === 'active' ? 84 : 36;

  // Decidir si la tarjeta sale arriba o abajo del nodo para evitar recortes contra la barra superior o la píldora inferior
  const preferAbove = screenPos.y - approxCardHeight - topClearance > 12 || screenPos.y + approxCardHeight + 90 > viewport.height;
  // Sin clamping horizontal: la tarjeta se mueve exactamente junto con su círculo al desplazarse por el mapa
  const cardLeft = screenPos.x;
  const arrowOffset = 0;

  const isCheckpoint = lesson.kind === 'checkpoint';
  const isBridgeCheck = lesson.kind === 'bridge-check';

  const eyebrowText =
    status === 'completed'
      ? 'COMPLETADA'
      : status === 'active'
      ? 'CLASE ACTIVA'
      : 'PRÓXIMAMENTE';

  const eyebrowClass =
    status === 'completed'
      ? 'db-card__eyebrow--completed'
      : status === 'active'
      ? 'db-card__eyebrow--active'
      : 'db-card__eyebrow--locked';

  return (
    <div
      className={`db-card ${preferAbove ? 'db-card--above' : 'db-card--below'}`}
      data-camera-ignore="true"
      style={{
        left: `${cardLeft}px`,
        top: preferAbove ? `${screenPos.y - topClearance}px` : `${screenPos.y + 42}px`,
        width: `${cardWidth}px`,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Flechita flat apuntando exactamente al nodo */}
      <div
        className={`db-card__arrow ${preferAbove ? 'db-card__arrow--bottom' : 'db-card__arrow--top'}`}
        style={{ transform: `translateX(${arrowOffset}px) rotate(45deg)` }}
      />

      <div className={`db-card__eyebrow ${eyebrowClass}`}>
        <span>{eyebrowText}</span>
        {(isCheckpoint || isBridgeCheck) && (
          <span className="db-card__milestone-icon">
            {isCheckpoint ? <ShieldCheck size={13} /> : <Award size={13} />}
          </span>
        )}
      </div>

      <h3 className="db-card__title">
        Clase {lesson.number} · {lesson.format}
      </h3>

      {status === 'active' && (
        <span className="db-card__badge-amber">En construcción</span>
      )}

      <p className="db-card__topic">{lesson.topic}</p>
      <p className="db-card__desc">{lesson.description}</p>

      {/* Resumen de evaluación para Checkpoint y Bridge Check */}
      {lesson.evaluationSkills && (
        <div className="db-card__eval-box">
          <div className="db-card__skills">
            {lesson.evaluationSkills.map((skill) => (
              <span key={skill} className="db-skill-chip">
                {skill}
              </span>
            ))}
          </div>
          {lesson.unlocksLabel && (
            <p className="db-card__unlocks">{lesson.unlocksLabel}</p>
          )}
        </div>
      )}

      {/* Botones de acción según estado */}
      <div className="db-card__actions">
        {status === 'active' && (
          <button
            type="button"
            className="db-btn db-btn--primary db-btn--full"
            onClick={() => onStartLesson(lesson)}
          >
            <span>Iniciar clase</span>
            <ArrowRight size={16} />
          </button>
        )}

        {status === 'completed' && (
          <button
            type="button"
            className="db-btn db-btn--primary db-btn--full"
            onClick={() => onStartLesson(lesson)}
          >
            <RotateCcw size={14} />
            <span>Repasar clase</span>
          </button>
        )}

        {status === 'locked' && (
          <>
            <button
              type="button"
              className="db-btn db-btn--disabled db-btn--full"
              disabled
            >
              <Lock size={13} />
              <span>Completa las clases anteriores para desbloquear</span>
            </button>
            <button
              type="button"
              className="db-card__quick-link"
              onClick={onGoToActive}
            >
              <Compass size={13} />
              <span>Ir a mi clase actual</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
