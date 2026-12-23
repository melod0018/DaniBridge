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
          <span className="db-kbd-hint">
            Arrastra o usa rueda · <kbd>←</kbd> <kbd>→</kbd> · <kbd>Espacio</kbd> Mi clase
          </span>
        )}
      </div>
    </footer>
  );
}
