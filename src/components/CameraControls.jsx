import React from 'react';
import { ArrowLeft, ArrowRight, Compass, Check } from 'lucide-react';

/**
 * Controles flotantes sobre el agua:
 * - Izquierda: ← Ver Crossing anterior (cruza incluso entre niveles)
 * - Centro: Selector rápido de los Crossings del nivel actual (4 en Starter Kit, 6 en A1–B2)
 * - Derecha: Ver Crossing siguiente →
 * - Arriba a la derecha (dinámico): píldora turquesa "Ir a mi clase" cuando el usuario se aleja
 */
export function CameraControls({
  allCrossings,
  levelCrossings,
  centeredCrossingIndex,
  getCrossingStats,
  showGoToActive,
  onJumpToCrossing,
  onGoToActiveLesson,
}) {
  const crossings = allCrossings || levelCrossings || [];
  const pillCrossings = levelCrossings || crossings;
  const prevIndex = Math.max(0, centeredCrossingIndex - 1);
  const nextIndex = Math.min(crossings.length - 1, centeredCrossingIndex + 1);
  const hasPrev = centeredCrossingIndex > 0;
  const hasNext = centeredCrossingIndex < crossings.length - 1;
  const currentCrossing = crossings[centeredCrossingIndex] || crossings[0];
  const prevCrossing = crossings[prevIndex];
  const nextCrossing = crossings[nextIndex];

  return (
    <>
      {showGoToActive && (
        <button
          type="button"
          className="db-goto-active-pill"
          data-camera-ignore="true"
          onClick={(e) => {
            e.stopPropagation();
            onGoToActiveLesson();
          }}
        >
          <Compass size={15} />
          <span>Volver a mi clase</span>
        </button>
      )}

      <div
        className="db-camera-controls"
        data-camera-ignore="true"
        data-tour="map-controls"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="db-nav-pill"
          disabled={!hasPrev}
          onClick={() => onJumpToCrossing(prevIndex)}
        >
          <ArrowLeft size={14} />
          <span>
            {hasPrev
              ? prevCrossing.levelId !== currentCrossing?.levelId
                ? `${prevCrossing.levelCode} · C${prevCrossing.number}`
                : `Ver Crossing ${prevCrossing.number}`
              : 'Crossing 1'}
          </span>
        </button>

        <div className="db-crossing-switcher" role="tablist" aria-label="Selector rápido de Crossings">
          {currentCrossing && (
            <span
              className="db-crossing-switcher__level-tag"
              style={{ color: currentCrossing.levelAccent || '#25B8B0' }}
            >
              {currentCrossing.levelCode}
            </span>
          )}
          {pillCrossings.map((crossing, idx) => {
            const stats = getCrossingStats(crossing);
            const isCentered = crossing.globalIndex === centeredCrossingIndex;

            return (
              <React.Fragment key={crossing.id}>
                {idx > 0 && <span className="db-crossing-switcher__dot" aria-hidden="true">·</span>}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isCentered}
                  className={`db-crossing-switcher__item ${
                    isCentered ? 'db-crossing-switcher__item--current' : ''
                  }`}
                  onClick={() => onJumpToCrossing(crossing.globalIndex)}
                >
                  <span>C{crossing.number}</span>
                  {stats.isCompleted ? (
                    <Check size={12} strokeWidth={2.8} className="db-crossing-switcher__check" />
                  ) : stats.completed > 0 || stats.isActive ? (
                    <span className="db-crossing-switcher__count">
                      ({stats.completed}/{stats.total})
                    </span>
                  ) : null}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        <button
          type="button"
          className="db-nav-pill"
          disabled={!hasNext}
          onClick={() => onJumpToCrossing(nextIndex)}
        >
          <span>
            {hasNext
              ? nextCrossing.levelId !== currentCrossing?.levelId
                ? `${nextCrossing.levelCode} · C1`
                : `Ver Crossing ${nextCrossing.number}`
              : `Meta B2`}
          </span>
          <ArrowRight size={14} />
        </button>
      </div>
    </>
  );
}
