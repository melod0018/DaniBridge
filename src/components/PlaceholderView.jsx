import React from 'react';
import { ArrowLeft, BookOpen, Dumbbell, User, Settings, HelpCircle, Sparkles } from 'lucide-react';
import { COURSE_LEVELS } from '../data/courseData';

const VIEW_META = {
  practica: {
    icon: Dumbbell,
    title: 'Práctica Guiada · DaniCall',
    subtitle: 'Sesiones cortas de refuerzo sincronizadas con tus clases de DaniBridge.',
  },
  vocabulario: {
    icon: BookOpen,
    title: 'Vocabulario Esencial',
    subtitle: 'Banco de expresiones y palabras desbloqueadas en cada Word Talk.',
  },
  perfil: {
    icon: User,
    title: 'Mi Perfil de Estudiante',
    subtitle: 'Tu avance general en el archipiélago de niveles de DaniBridge.',
  },
  configuracion: {
    icon: Settings,
    title: 'Configuración',
    subtitle: 'Preferencias de audio, subtítulos y conexión con DaniCall.',
  },
  ayuda: {
    icon: HelpCircle,
    title: 'Centro de Ayuda',
    subtitle: 'Atajos de teclado y guía rápida para navegar el mapa de puentes.',
  },
};

export function PlaceholderView({ tabId, completedCount, totalCount, onBackToBridge, onReplayTutorial }) {
  const meta = VIEW_META[tabId] || VIEW_META.ayuda;
  const Icon = meta.icon;

  return (
    <main className="db-placeholder">
      <div className="db-placeholder__card">
        <div className="db-placeholder__icon">
          <Icon size={28} color="#25B8B0" />
        </div>
        <h1>{meta.title}</h1>
        <p>{meta.subtitle}</p>

        {tabId === 'perfil' && (
          <div className="db-placeholder__levels">
            {COURSE_LEVELS.map((lvl, i) => (
              <div
                key={lvl.id}
                className={`db-level-pill ${i === 0 ? 'db-level-pill--active' : ''}`}
              >
                {lvl.code}
              </div>
            ))}
            <p className="db-placeholder__stat">
              Progreso en Starter Kit: <strong>{completedCount} / {totalCount} clases completadas</strong>
            </p>
          </div>
        )}

        {tabId === 'ayuda' && (
          <>
            <ul className="db-help-list">
              <li><strong>Arrastrar con clic izquierdo o dedo:</strong> desplaza el mapa horizontalmente.</li>
              <li><strong>Zoom con 2 dedos (celular/tablet):</strong> acerca o aleja el puente con suavidad.</li>
              <li><strong>Teclas ← y →:</strong> mueven la cámara con suavidad en PC.</li>
              <li><strong>Espacio:</strong> centra la vista en tu clase activa.</li>
              <li><strong>Esc:</strong> cierra la tarjeta flotante abierta.</li>
            </ul>
            {onReplayTutorial && (
              <button
                type="button"
                className="db-btn db-btn--outline"
                onClick={onReplayTutorial}
                style={{ marginBottom: 10 }}
              >
                <Sparkles size={15} />
                <span>Repetir tutorial de DaniBridge</span>
              </button>
            )}
          </>
        )}

        <button type="button" className="db-btn db-btn--primary" onClick={onBackToBridge}>
          <ArrowLeft size={16} />
          <span>Volver al Puente</span>
        </button>
      </div>
    </main>
  );
}
