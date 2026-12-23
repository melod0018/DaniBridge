import React from 'react';
import { Lock, Check, Hammer } from 'lucide-react';

export function NodeTooltip({ lesson, status, screenPos }) {
  if (!lesson || !screenPos) return null;

  const isCheckpoint = lesson.kind === 'checkpoint';
  const isBridgeCheck = lesson.kind === 'bridge-check';

  let statusBadge = null;
  if (status === 'completed') {
    statusBadge = (
      <span className="db-tooltip__status db-tooltip__status--completed">
        Completada <Check size={12} strokeWidth={3} />
      </span>
    );
  } else if (status === 'active') {
    statusBadge = (
      <span className="db-tooltip__status db-tooltip__status--active">
        <Hammer size={11} /> En construcción
      </span>
    );
  } else {
    statusBadge = (
      <span className="db-tooltip__status db-tooltip__status--locked">
        <Lock size={11} /> Bloqueada
      </span>
    );
  }

  return (
    <div
      className="db-tooltip"
      style={{
        left: `${screenPos.x}px`,
        top: `${screenPos.y - 42}px`,
      }}
      role="tooltip"
    >
      <div className="db-tooltip__title">
        Clase {lesson.number} · {lesson.format}
      </div>
      <div className="db-tooltip__row">
        {(isCheckpoint || isBridgeCheck) && (
          <span className="db-tooltip__eval">
            {isCheckpoint ? 'Quiz intermedio' : 'Evaluación 4 habilidades'}
          </span>
        )}
        {statusBadge}
      </div>
    </div>
  );
}
