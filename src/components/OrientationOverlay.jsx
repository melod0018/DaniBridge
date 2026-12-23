import React from 'react';

/**
 * Overlay automático para celulares y tablets cuando están en modo vertical (portrait).
 * Muestra un fondo oscuro y una animación suave del dispositivo (celular o tablet)
 * girando de vertical a horizontal. Desaparece al girar a horizontal y no afecta PC.
 */
export function OrientationOverlay() {
  return (
    <div
      className="db-orient-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Voltea tu dispositivo a horizontal"
    >
      <div className="db-orient-card">
        <div className="db-orient-stage" aria-hidden="true">
          {/* Flecha curva de rotación */}
          <svg className="db-orient-arrows" viewBox="0 0 140 140" fill="none">
            <path
              d="M 30 52 A 44 44 0 0 1 88 28"
              stroke="#25B8B0"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="6 6"
            />
            <path
              d="M 80 20 L 92 28 L 82 37"
              stroke="#25B8B0"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 110 88 A 44 44 0 0 1 52 112"
              stroke="#48A9E6"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="6 6"
            />
            <path
              d="M 60 120 L 48 112 L 58 103"
              stroke="#48A9E6"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Figurita animada de Celular (<= 600px) */}
          <svg
            className="db-orient-device db-orient-device--phone"
            viewBox="0 0 64 108"
            fill="none"
          >
            <rect
              x="4"
              y="4"
              width="56"
              height="100"
              rx="12"
              fill="#0F172A"
              stroke="#E2E8F0"
              strokeWidth="4"
            />
            <rect x="10" y="16" width="44" height="72" rx="4" fill="#1E293B" />
            <rect x="24" y="9" width="16" height="3" rx="1.5" fill="#64748B" />
            <circle cx="32" cy="96" r="3" fill="#25B8B0" />
            {/* Mini puente estilizado dentro de la pantalla */}
            <path
              d="M 14 66 Q 32 48 50 66"
              stroke="#25B8B0"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <line x1="14" y1="68" x2="50" y2="68" stroke="#48A9E6" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          {/* Figurita animada de Tablet (601px - 1024px) */}
          <svg
            className="db-orient-device db-orient-device--tablet"
            viewBox="0 0 84 108"
            fill="none"
          >
            <rect
              x="4"
              y="4"
              width="76"
              height="100"
              rx="10"
              fill="#0F172A"
              stroke="#E2E8F0"
              strokeWidth="4"
            />
            <rect x="11" y="14" width="62" height="78" rx="4" fill="#1E293B" />
            <circle cx="42" cy="9" r="2" fill="#64748B" />
            <circle cx="42" cy="98" r="2.8" fill="#25B8B0" />
            {/* Mini puente estilizado dentro de la pantalla */}
            <path
              d="M 18 64 Q 42 42 66 64"
              stroke="#25B8B0"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line x1="18" y1="67" x2="66" y2="67" stroke="#48A9E6" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        <span className="db-orient-badge">DaniBridge · Modo Panorámico</span>
        <h3>Voltea tu dispositivo a horizontal</h3>
        <p>
          Gira tu celular o tablet de vertical a horizontal para explorar tus puentes y clases cómodamente.
        </p>
      </div>
    </div>
  );
}
