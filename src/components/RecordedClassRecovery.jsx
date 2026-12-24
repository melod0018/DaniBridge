import React, { useState, useEffect } from 'react';
import { Play, ExternalLink, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { toDrivePreviewUrl } from '../lib/supabase';

/**
 * Vista de recuperación cuando el estudiante NO asistió a la clase:
 * - Oculta las 4 actividades y resalta "Clase grabada" alumbrando en rojo.
 * - Al abrir el video de Google Drive, corre un temporizador por la duración exacta de la clase
 *   (pausa si el estudiante cambia de pestaña).
 * - Al completarse el tiempo, habilita el botón "Clase vista" para desbloquear todo.
 */
export function RecordedClassRecovery({
  lesson,
  session,
  initialWatchedSeconds = 0,
  onMarkWatched,
}) {
  const [playerOpen, setPlayerOpen] = useState(false);
  const rawTotal =
    (Number(session?.duration_minutes) || 0) * 60 + (Number(session?.duration_seconds) || 0);
  const totalSeconds = Math.max(1, rawTotal > 0 ? rawTotal : 60);
  const [elapsed, setElapsed] = useState(initialWatchedSeconds);

  useEffect(() => {
    if (!playerOpen || elapsed >= totalSeconds) return undefined;
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        setElapsed((prev) => Math.min(totalSeconds, prev + 1));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [playerOpen, elapsed, totalSeconds]);

  const remaining = Math.max(0, totalSeconds - elapsed);
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const canConfirm = remaining === 0;
  const embedUrl = toDrivePreviewUrl(session?.drive_video_url);
  const slidesEmbedUrl = session?.slides_url ? toDrivePreviewUrl(session.slides_url) : '';
  const durationLabel = `${session?.duration_minutes || 0}m ${String(session?.duration_seconds || 0).padStart(2, '0')}s`;

  if (!playerOpen) {
    return (
      <div style={{ textAlign: 'center', padding: '18px 12px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 12px',
            borderRadius: 999,
            background: 'rgba(239, 68, 68, 0.14)',
            border: '1px solid rgba(239, 68, 68, 0.45)',
            color: '#fca5a5',
            fontSize: 12,
            fontWeight: 700,
            marginBottom: 14,
          }}
        >
          <AlertCircle size={14} />
          NO ASISTISTE A ESTA CLASE · RECUPERACIÓN DISPONIBLE
        </div>

        <p style={{ color: '#cbd5e1', fontSize: 14, maxWidth: 460, margin: '0 auto 20px', lineHeight: 1.5 }}>
          No te preocupes, puedes desbloquear esta clase y sus 4 actividades apenas veas la clase grabada completa.
        </p>

        <button
          type="button"
          onClick={() => setPlayerOpen(true)}
          style={{
            width: 240,
            padding: '22px 18px',
            borderRadius: 18,
            background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
            color: '#fff',
            border: '2px solid #f87171',
            boxShadow: '0 0 28px rgba(239, 68, 68, 0.75)',
            cursor: 'pointer',
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            animation: 'pulse 1.8s infinite',
          }}
        >
          <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.08em', opacity: 0.9 }}>
            IMPORTANTE · DANICALL
          </span>
          <Play size={34} />
          <strong style={{ fontSize: 17 }}>Material</strong>
          <span style={{ fontSize: 12, opacity: 0.9 }}>
            Ver video y diapositivas ({durationLabel})
          </span>
        </button>

        {session?.slides_url && (
          <a
            href={session.slides_url}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'block',
              maxWidth: 340,
              margin: '18px auto 0',
              textDecoration: 'none',
              borderRadius: 12,
              overflow: 'hidden',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              background: '#0f172a',
            }}
          >
            <div style={{ padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, fontWeight: 700, color: '#38bdf8', background: 'rgba(56,189,248,0.12)' }}>
              <span>Diapositivas de la clase</span>
              <ExternalLink size={13} />
            </div>
            {slidesEmbedUrl && (
              <div style={{ height: 140, pointerEvents: 'none' }}>
                <iframe src={slidesEmbedUrl} title="Diapositivas" style={{ width: '100%', height: '100%', border: 'none' }} />
              </div>
            )}
          </a>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {embedUrl ? (
        <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', borderRadius: 12, overflow: 'hidden', background: '#000' }}>
          <iframe
            src={embedUrl}
            title={`Clase grabada ${lesson.topic}`}
            allow="autoplay; fullscreen"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none' }}
          />
        </div>
      ) : (
        <div style={{ padding: 24, borderRadius: 12, background: 'rgba(15,23,42,0.7)', textAlign: 'center', color: '#cbd5e1' }}>
          Tu profesor aún no ha subido el enlace de Google Drive para esta clase.
        </div>
      )}

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '12px 14px',
          borderRadius: 12,
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid rgba(148, 163, 184, 0.25)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#e2e8f0' }}>
          <Clock size={16} color={canConfirm ? '#10b981' : '#f59e0b'} />
          {canConfirm ? (
            <span style={{ color: '#6ee7b7', fontWeight: 600 }}>¡Tiempo completo! Ya puedes desbloquear tu clase.</span>
          ) : (
            <span>
              Tiempo restante para habilitar <strong>Clase vista</strong>:{' '}
              <strong>
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </strong>
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {session?.slides_url && (
            <a
              href={session.slides_url}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '8px 12px',
                borderRadius: 8,
                background: 'rgba(56, 189, 248, 0.15)',
                color: '#38bdf8',
                fontSize: 12.5,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <ExternalLink size={14} /> Diapositivas
            </a>
          )}

          <button
            type="button"
            disabled={!canConfirm}
            onClick={() => onMarkWatched?.(lesson, elapsed)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '9px 16px',
              borderRadius: 8,
              border: 'none',
              background: canConfirm ? '#10b981' : '#334155',
              color: canConfirm ? '#022c22' : '#94a3b8',
              fontWeight: 700,
              fontSize: 13,
              cursor: canConfirm ? 'pointer' : 'not-allowed',
            }}
          >
            <CheckCircle2 size={15} /> Clase vista
          </button>
        </div>
      </div>
    </div>
  );
}
