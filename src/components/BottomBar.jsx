import React from 'react';
import {
  Settings,
  HelpCircle,
  RotateCcw,
  Eye,
  EyeOff,
  Hammer,
  Unlock,
  Layers,
  CheckCircle2,
  FastForward,
} from 'lucide-react';

export function BottomBar({
  onOpenTab,
  onResetProgress,
  fogCleared,
  onToggleFog,
  studentTestAccept = false,
  onToggleStudentTestAccept,
  studentTestJump = false,
  onToggleStudentTestJump,
  isTeacher = false,
  teacherMode = 'full',
  currentLevelCode = 'Starter Kit',
  onSetTeacherMode,
  onStartFromClassOne,
  onUnlockCurrentLevel,
}) {
  return (
    <footer className="db-bottombar" data-camera-ignore="true">
      <div className="db-bottombar__left">
        <button
          type="button"
          className="db-footer-link"
          onClick={() => onOpenTab('configuracion')}
        >
          <Settings size={13} />
          <span>Configuración</span>
        </button>
        <button
          type="button"
          className="db-footer-link"
          onClick={() => onOpenTab('ayuda')}
        >
          <HelpCircle size={13} />
          <span>Ayuda</span>
        </button>
      </div>

      <div className="db-bottombar__right">
        {isTeacher ? (
          <div className="db-teacher-bar" role="group" aria-label="Modo Profesor">
            <span className="db-teacher-bar__label">Modo Profesor:</span>
            <button
              type="button"
              className={`db-reset-btn ${teacherMode === 'full' ? 'db-reset-btn--active' : ''}`}
              onClick={() => onSetTeacherMode?.('full')}
              title="Ver todos los puentes (Starter Kit a B2) 100% construidos"
            >
              <Layers size={12} />
              <span>Puentes completos</span>
            </button>
            <button
              type="button"
              className={`db-reset-btn ${teacherMode === 'simulate' ? 'db-reset-btn--active' : ''}`}
              onClick={() => onSetTeacherMode?.('simulate')}
              title="Simular construcción haciendo clic en cada círculo desde la Clase 1"
            >
              <Hammer size={12} />
              <span>Simular construcción</span>
            </button>

            {teacherMode === 'simulate' && (
              <>
                <button
                  type="button"
                  className="db-reset-btn"
                  onClick={onStartFromClassOne}
                  title="Reiniciar la simulación desde la Clase 1 de Starter Kit"
                >
                  <RotateCcw size={12} />
                  <span>Desde Clase 1</span>
                </button>
                <button
                  type="button"
                  className="db-reset-btn db-reset-btn--gold"
                  onClick={onUnlockCurrentLevel}
                  title={`Desbloquear y pintar todo ${currentLevelCode} de un solo clic`}
                >
                  <Unlock size={12} />
                  <span>Desbloquear {currentLevelCode}</span>
                </button>
              </>
            )}
          </div>
        ) : (
          <>
            <span className="db-kbd-hint">
              Arrastra o usa rueda · <kbd>←</kbd> <kbd>→</kbd> · <kbd>Espacio</kbd> Mi clase
            </span>
            {onToggleStudentTestAccept && (
              <button
                type="button"
                className={`db-reset-btn ${studentTestAccept ? 'db-reset-btn--active' : ''}`}
                onClick={onToggleStudentTestAccept}
                title="Activar o desactivar modo prueba para aceptar clases y ver caminar al personaje"
              >
                <CheckCircle2 size={12} />
                <span>{studentTestAccept ? 'Prueba: Aceptar ON' : 'Prueba: Aceptar clase'}</span>
              </button>
            )}
            {onToggleStudentTestJump && (
              <button
                type="button"
                className={`db-reset-btn ${studentTestJump ? 'db-reset-btn--active' : ''}`}
                onClick={onToggleStudentTestJump}
                title="Activar modo prueba: haz clic en cualquier círculo para completar esa clase y todas las anteriores"
              >
                <FastForward size={12} />
                <span>{studentTestJump ? 'Prueba: Completar ON' : 'Prueba: Completar hasta aquí'}</span>
              </button>
            )}
            {onToggleFog && (
              <button
                type="button"
                className={`db-reset-btn ${fogCleared ? 'db-reset-btn--active' : ''}`}
                onClick={onToggleFog}
                title="Despejar o activar la neblina de niveles futuros"
              >
                {fogCleared ? <EyeOff size={12} /> : <Eye size={12} />}
                <span>{fogCleared ? 'Activar neblina' : 'Despejar neblina'}</span>
              </button>
            )}
            <button
              type="button"
              className="db-reset-btn"
              onClick={onResetProgress}
              title="Reiniciar al estado inicial de prueba (Crossing 1 completo, Crossing 2 en Clase 4)"
            >
              <RotateCcw size={12} />
              <span>Reiniciar demo</span>
            </button>
          </>
        )}
      </div>
    </footer>
  );
}
