import React from 'react';
import {
  CheckCircle2,
  X,
  Lock,
  CalendarCheck2,
  ShieldCheck,
  Award,
  Trophy,
  Sparkles,
} from 'lucide-react';
import { GrammarBuildHub } from './lesson/GrammarBuildHub';
import { RecordedClassRecovery } from './RecordedClassRecovery';

/**
 * Modal interactivo de clase:
 * - Clases regulares (Grammar Build, Word Talk, Watch Party, Free Flow):
 *   - Si está "En construcción" (!isCompleted): aviso esperando asistencia del teacher.
 *   - Si está completada (isCompleted): Hub radial desplegable con los 5 módulos.
 * - Checkpoint y Bridge Check:
 *   - En construcción: mensaje motivacional juvenil + frase en inglés.
 *   - Completado: mensaje de felicitación celebrando el avance / puente construido.
 */
export function LessonModal({
  lesson,
  isCompleted,
  isMissed = false,
  classSession = null,
  onMarkClassWatched,
  canCompleteLesson = false,
  completedActivityIds = [],
  onCompleteActivity,
  onClose,
  onComplete,
}) {
  if (!lesson) return null;

  const isCheckpoint = lesson.kind === 'checkpoint';
  const isBridgeCheck = lesson.kind === 'bridge-check';
  const isEvaluation = isCheckpoint || isBridgeCheck;
  const usesRadialHub = !isEvaluation;

  return (
    <div className="db-modal-backdrop" onClick={onClose} data-camera-ignore="true">
      <div
        className={`db-modal db-modal--activities ${usesRadialHub ? 'db-modal--grammar-build' : 'db-modal--milestone'}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="db-modal__header">
          <div>
            <span className="db-modal__tag">
              CROSSING {lesson.crossingNumber} · CLASE {lesson.number} · {lesson.format.toUpperCase()}
            </span>
            <h2 className="db-modal__title">{lesson.topic}</h2>
          </div>
          <button type="button" className="db-modal__close" onClick={onClose} aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>

        <div className="db-modal__body">
          {usesRadialHub ? (
            isCompleted ? (
              <GrammarBuildHub
                lesson={lesson}
                classSession={classSession}
                completedActivityIds={completedActivityIds}
                onCompleteActivity={onCompleteActivity}
              />
            ) : isMissed ? (
              <RecordedClassRecovery
                lesson={lesson}
                session={classSession}
                onMarkWatched={onMarkClassWatched}
              />
            ) : (
              <div className="db-attendance-lock">
                <span className="db-attendance-lock__pill">
                  <Lock size={13} />
                  <span>CLASE EN CONSTRUCCIÓN</span>
                </span>
                <div className="db-attendance-lock__icon">
                  <CalendarCheck2 size={36} color="#F59E0B" strokeWidth={2.1} />
                </div>
                <h3 className="db-attendance-lock__title">
                  ¡Aún falta tu asistencia para abrir esta clase!
                </h3>
                <p className="db-attendance-lock__text">
                  Este espacio se desbloqueará automáticamente en cuanto tu <strong>teacher</strong> marque tu asistencia a la clase.
                </p>
                <span className="db-attendance-lock__note">
                  ✨ ¡Nos vemos en tu próxima sesión de DaniCall!
                </span>
              </div>
            )
          ) : isCheckpoint ? (
            isCompleted ? (
              <div className="db-attendance-lock db-attendance-lock--done">
                <span className="db-attendance-lock__pill db-attendance-lock__pill--done">
                  <Sparkles size={13} />
                  <span>CHECKPOINT COMPLETADO</span>
                </span>
                <div className="db-attendance-lock__icon db-attendance-lock__icon--done">
                  <ShieldCheck size={38} color="#0D9488" strokeWidth={2.2} />
                </div>
                <h3 className="db-attendance-lock__title">
                  ¡Felicidades, lo hiciste!
                </h3>
                <p className="db-attendance-lock__text">
                  Superaste el Checkpoint con toda. Ya tienes el camino abierto para el segundo tramo. ¡Sigue avanzando con ese mismo ritmo!
                </p>
                <span className="db-attendance-lock__quote">
                  “Way to go! Keep pushing forward!” 🚀
                </span>
              </div>
            ) : (
              <div className="db-attendance-lock">
                <span className="db-attendance-lock__pill">
                  <ShieldCheck size={13} />
                  <span>CHECKPOINT · EN CONSTRUCCIÓN</span>
                </span>
                <div className="db-attendance-lock__icon">
                  <ShieldCheck size={38} color="#F59E0B" strokeWidth={2.2} />
                </div>
                <h3 className="db-attendance-lock__title">
                  ¡Prepárate para tu mini examen!
                </h3>
                <p className="db-attendance-lock__text">
                  En esta clase revisaremos todo lo que hemos visto hasta ahora en el Crossing. ¡Repasa tus apuntes y llega con toda la energía!
                </p>
                <span className="db-attendance-lock__quote">
                  “You got this! Believe in yourself!” ✨
                </span>
              </div>
            )
          ) : isCompleted ? (
            /* Bridge Check — Completado */
            <div className="db-attendance-lock db-attendance-lock--done">
              <span className="db-attendance-lock__pill db-attendance-lock__pill--done">
                <Trophy size={13} />
                <span>PUENTE COMPLETADO</span>
              </span>
              <div className="db-attendance-lock__icon db-attendance-lock__icon--done">
                <Trophy size={38} color="#0D9488" strokeWidth={2.2} />
              </div>
              <h3 className="db-attendance-lock__title">
                ¡Lo lograste! ¡Ya construiste tu puente!
              </h3>
              <p className="db-attendance-lock__text">
                Completaste todo este Crossing de principio a fin. ¡Qué orgullo! Sigue así y vamos con toda por las próximas clases que te esperan adelante.
              </p>
              <span className="db-attendance-lock__quote">
                “Amazing job! Ready for the next Crossing!” 🚀
              </span>
            </div>
          ) : (
            /* Bridge Check — En construcción */
            <div className="db-attendance-lock">
              <span className="db-attendance-lock__pill">
                <Award size={13} />
                <span>BRIDGE CHECK · EN CONSTRUCCIÓN</span>
              </span>
              <div className="db-attendance-lock__icon">
                <Award size={38} color="#F59E0B" strokeWidth={2.2} />
              </div>
              <h3 className="db-attendance-lock__title">
                ¡Prepárate para el gran reto del puente!
              </h3>
              <p className="db-attendance-lock__text">
                En esta clase se reunirán todas las clases del Crossing juntas para demostrar todo lo que ya dominas en inglés. ¡Da lo mejor de ti!
              </p>
              <span className="db-attendance-lock__quote">
                “You can do it! Your bridge is almost ready!” ✨
              </span>
            </div>
          )}
        </div>

        <div className="db-modal__footer">
          <button type="button" className="db-btn db-btn--outline" onClick={onClose}>
            Volver al mapa
          </button>
          {(isCompleted || canCompleteLesson) && (
            <button
              type="button"
              className="db-btn db-btn--primary"
              onClick={() => onComplete(lesson)}
            >
              <CheckCircle2 size={16} />
              <span>
                {isCompleted ? 'Finalizar repaso' : 'Aceptar clase'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
