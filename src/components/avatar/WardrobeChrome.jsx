import React from 'react';

/**
 * Íconos Flat 2D fieles a las etiquetas colgantes de madera de la interfaz del vestidor.
 */
export function WardrobeTabIcon({ id }) {
  switch (id) {
    case 'cuerpo':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="5" r="2.7" />
          <path d="M9 9.2C9 8.6 9.5 8.2 10.2 8.2H13.8C14.5 8.2 15 8.6 15 9.2L15.8 14.5H14.2V21H12.5V15.8H11.5V21H9.8V14.5H8.2L9 9.2Z" />
        </svg>
      );
    case 'piel':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {/* Silueta sólida de cabeza oscura igual a las otras figuras */}
          <circle cx="12" cy="12" r="7.5" />
          <circle cx="4.8" cy="12.4" r="1.7" />
          <circle cx="19.2" cy="12.4" r="1.7" />
          {/* Pecas de color madera en ambas mejillas */}
          <g fill="#D89B5B">
            <circle cx="8.2" cy="13.2" r="0.95" />
            <circle cx="10.0" cy="12.5" r="0.85" />
            <circle cx="9.2" cy="14.4" r="0.8" />
            <circle cx="15.8" cy="13.2" r="0.95" />
            <circle cx="14.0" cy="12.5" r="0.85" />
            <circle cx="14.8" cy="14.4" r="0.8" />
          </g>
        </svg>
      );
    case 'ojos':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.5 11.5C6.5 7.5 9 5 12 5C15 5 17.5 7.5 17.5 11.5C17.5 15.5 15.2 18.8 12 18.8C8.8 18.8 6.5 15.5 6.5 11.5Z" opacity="0.22" />
          <path d="M7.2 10.2C7.4 6.8 9.6 5.2 12.2 5.2C14.8 5.2 16.8 6.8 17 10.2C15.5 8.8 13.8 8.3 12 8.3C10.2 8.3 8.5 8.8 7.2 10.2Z" />
          <circle cx="10" cy="12.3" r="1.2" />
          <circle cx="14" cy="12.3" r="1.2" />
          <path d="M10.2 15.2Q12 16.6 13.8 15.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'cabello':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M5.5 15.2C5.2 9.5 8 5.5 12 5.5C16 5.5 18.8 9.5 18.5 15.2C17.4 13.4 16 11.6 14 11.1C12.8 10.8 11.2 10.8 10 11.1C8 11.6 6.6 13.4 5.5 15.2Z" />
          <path d="M6 14.5C5.6 16.5 6.2 18.2 7.4 19.2C7.6 17.4 7.9 15.8 8.5 14.5Z" />
          <path d="M18 14.5C18.4 16.5 17.8 18.2 16.6 19.2C16.4 17.4 16.1 15.8 15.5 14.5Z" />
        </svg>
      );
    case 'accesorios':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="7.5" cy="13.5" r="3.4" />
          <circle cx="16.5" cy="13.5" r="3.4" />
          <path d="M10.9 13.5H13.1" />
          <path d="M4.2 12.8L6.2 8.5M19.8 12.8L17.8 8.5" />
        </svg>
      );
    case 'ropa':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 7.5C12 6.2 13 5.2 14.2 5.2C15.2 5.2 16 5.9 16 6.8C16 7.7 15.2 8.3 14.2 8.6L12 9.4V10.6" />
          <path d="M12 10.6L3.8 16.2C3.2 16.6 3.5 17.6 4.2 17.6H19.8C20.5 17.6 20.8 16.6 20.2 16.2L12 10.6Z" />
        </svg>
      );
    case 'pose':
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="5.5" r="2.2" fill="currentColor" stroke="none" />
          <path d="M6.5 9.2L12 11.4L17.5 9.2" />
          <path d="M12 11.4V15.8" />
          <path d="M9.2 20.5L12 15.8L14.8 20.5" />
        </svg>
      );
  }
}

/**
 * Gancho de madera de percha que va arriba de la placa "Estudiante DB-001 · Starter Kit".
 */
export function HangerBadgeHook() {
  return (
    <svg width="86" height="26" viewBox="0 0 86 26" fill="none" className="db-hanger-hook" aria-hidden="true">
      <path
        d="M43 9.5C43 7.5 41.2 6.4 41.2 4.5C41.2 2.9 42.5 1.8 44.1 1.8C45.8 1.8 47 3.1 47 4.7"
        stroke="#D89D5E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M43 9.5L14 23.5H72L43 9.5Z"
        fill="#C6884A"
        stroke="#784C24"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M43 13L24 22H62L43 13Z" fill="#182230" />
    </svg>
  );
}

/**
 * Fondo de espejo de vestidor de 3 paneles en madera cálida e iluminación suave (vista recta).
 */
export function DressingRoomMirrorBackdrop() {
  return (
    <svg
      viewBox="0 0 240 300"
      preserveAspectRatio="xMidYMid slice"
      className="db-avatar-stage__bg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="db-mirror-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCE7C8" />
          <stop offset="55%" stopColor="#F5D7B0" />
          <stop offset="100%" stopColor="#E4BA89" />
        </linearGradient>
        <radialGradient id="db-mirror-spot" cx="50%" cy="10%" r="65%">
          <stop offset="0%" stopColor="#FFF7E6" stopOpacity="0.88" />
          <stop offset="65%" stopColor="#F7DCB8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#D69C5E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="db-mirror-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C98D52" />
          <stop offset="100%" stopColor="#A96E38" />
        </linearGradient>
      </defs>

      {/* Pared central del probador */}
      <rect x="0" y="0" width="240" height="300" fill="url(#db-mirror-wall)" />

      {/* Paneles laterales angulados del espejo triple */}
      <polygon points="0,0 44,24 44,248 0,286" fill="#E9C293" />
      <polygon points="240,0 196,24 196,248 240,286" fill="#E9C293" />

      {/* Marcos interiores de madera del probador */}
      <rect x="42" y="20" width="8" height="232" fill="#BE8045" />
      <rect x="190" y="20" width="8" height="232" fill="#BE8045" />
      <rect x="42" y="18" width="156" height="8" fill="#B5763B" />

      {/* Reflejos diagonales sutiles de cristal en paneles laterales */}
      <polygon points="8,56 36,36 36,68 8,88" fill="#FFFFFF" opacity="0.28" />
      <polygon points="204,48 232,28 232,56 204,76" fill="#FFFFFF" opacity="0.28" />

      {/* Luz cálida superior del vestidor */}
      <rect x="0" y="0" width="240" height="252" fill="url(#db-mirror-spot)" />

      {/* Suelo de madera cálida del probador */}
      <polygon points="0,286 44,248 196,248 240,286 240,300 0,300" fill="url(#db-mirror-floor)" />
      <line x1="44" y1="248" x2="196" y2="248" stroke="#8F5928" strokeWidth="2.5" />
      <line x1="0" y1="286" x2="44" y2="248" stroke="#8F5928" strokeWidth="2" />
      <line x1="240" y1="286" x2="196" y2="248" stroke="#8F5928" strokeWidth="2" />

      {/* Sombra suave bajo los zapatos del personaje */}
      <ellipse cx="120" cy="272" rx="44" ry="7" fill="#6B3F1A" opacity="0.22" />
    </svg>
  );
}

/**
 * Separador decorativo con ícono minimalista de percha junto al título de sección.
 */
export function SectionHangerDivider() {
  return (
    <span className="db-hanger-divider" aria-hidden="true">
      <span className="db-hanger-divider__line" />
      <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
        <path d="M13 5C13 3.7 12.1 3 12.1 2C12.1 1.3 12.7 0.8 13.4 0.8C14.1 0.8 14.6 1.4 14.6 2.1" stroke="#D59A5B" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M13 5L2.5 11.8H23.5L13 5Z" stroke="#D59A5B" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <span className="db-hanger-divider__line" />
    </span>
  );
}
