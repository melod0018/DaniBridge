import React from 'react';

/**
 * Capas SVG Flat 2D de silla escolar (detrás del estudiante) y pupitre (frente al estudiante),
 * alineadas 1:1 con el viewBox "0 0 240 310" de DaniAvatar y con la paleta madera/azul acero del salón.
 */
export function ClassroomChairBack({ isWheelchair = false }) {
  if (isWheelchair) return null;

  return (
    <svg
      viewBox="0 0 240 310"
      className="db-avatar-stage__layer db-avatar-stage__layer--back"
      aria-hidden="true"
    >
      {/* Sombra suave en el suelo de madera bajo la silla */}
      <ellipse cx="120" cy="296" rx="56" ry="7" fill="#5A3918" opacity="0.22" />

      {/* Patas y tubos metálicos traseros de la silla */}
      <rect x="78" y="188" width="7" height="106" rx="3.5" fill="#556587" />
      <rect x="155" y="188" width="7" height="106" rx="3.5" fill="#556587" />
      <rect x="78" y="286" width="7" height="8" rx="3" fill="#394662" />
      <rect x="155" y="286" width="7" height="8" rx="3" fill="#394662" />

      {/* Respaldo de madera redondeado (mismo tono miel del salón) */}
      <rect x="70" y="148" width="100" height="54" rx="13" fill="#BA7B3A" />
      <rect x="73" y="150" width="94" height="48" rx="10" fill="#DE9F56" />
      {/* Bisel superior claro de madera */}
      <rect x="79" y="153" width="82" height="6" rx="3" fill="#ECC07C" opacity="0.65" />

      {/* Base del asiento de madera */}
      <rect x="72" y="220" width="96" height="14" rx="5" fill="#C98842" />
    </svg>
  );
}

export function ClassroomDeskFront() {
  return (
    <svg
      viewBox="0 0 240 310"
      className="db-avatar-stage__layer db-avatar-stage__layer--front"
      aria-hidden="true"
    >
      {/* Sombra del pupitre sobre el piso de madera */}
      <ellipse cx="120" cy="303" rx="88" ry="6" fill="#4D2F12" opacity="0.26" />

      {/* Patas metálicas delanteras del pupitre */}
      <rect x="44" y="256" width="8.5" height="46" rx="3" fill="#556587" />
      <rect x="187.5" y="256" width="8.5" height="46" rx="3" fill="#556587" />
      {/* Reflejo sutil metálico */}
      <rect x="46" y="258" width="2.2" height="38" rx="1" fill="#788AB0" opacity="0.55" />
      <rect x="189.5" y="258" width="2.2" height="38" rx="1" fill="#788AB0" opacity="0.55" />
      {/* Topes oscuros de goma */}
      <rect x="44" y="295" width="8.5" height="7" rx="2.5" fill="#384561" />
      <rect x="187.5" y="295" width="8.5" height="7" rx="2.5" fill="#384561" />

      {/* Travesaño inferior metálico */}
      <rect x="52" y="284" width="136" height="5" rx="2" fill="#485778" />

      {/* Cajonera / panel frontal de madera del pupitre */}
      <rect x="38" y="236" width="164" height="27" rx="4" fill="#B57534" />
      <rect x="41" y="238" width="158" height="22" rx="3" fill="#D4924A" />
      {/* Detalle sutil de cavidad del pupitre */}
      <rect x="54" y="244" width="132" height="10" rx="3" fill="#B87836" opacity="0.55" />

      {/* Cubierta superior del pupitre (vista recta con ligero grosor) */}
      <polygon points="34,225 206,225 212,235 28,235" fill="#EBB46B" />
      <rect x="28" y="233" width="184" height="7" rx="2.5" fill="#C98842" />
      <rect x="36" y="226.5" width="168" height="3" rx="1.5" fill="#F6CF96" opacity="0.7" />

      {/* Cuaderno DaniBridge + lápiz apoyados a la derecha de la mesa */}
      <g>
        <polygon points="154,222 192,222 196,231 151,231" fill="#25B8B0" />
        <polygon points="156,223.5 190,223.5 193,229.5 153.5,229.5" fill="#F4F8FC" />
        <line x1="160" y1="226" x2="186" y2="226" stroke="#B7CADB" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="158" y1="228" x2="182" y2="228" stroke="#B7CADB" strokeWidth="1.2" strokeLinecap="round" />
        {/* Lápiz amarillo */}
        <line x1="138" y1="228.5" x2="149" y2="225.5" stroke="#F4B942" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="137.5" cy="228.7" r="1.2" fill="#E68A8A" />
      </g>
    </svg>
  );
}
