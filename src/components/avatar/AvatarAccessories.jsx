import React from 'react';

export function AvatarHijabBack({ hijab, hijabColor }) {
  if (!hijab || hijab === 'ninguno') return null;
  if (hijab === 'turbante') {
    return <path d="M 56 106 C 52 38, 188 38, 184 106 Z" fill={hijabColor.shade} />;
  }
  if (hijab === 'panuelo-atras') {
    return (
      <g fill={hijabColor.shade}>
        <path d="M 58 106 C 54 44, 186 44, 182 106 Z" />
        <path d="M 164 114 L 188 156 L 172 162 L 154 128 Z" />
      </g>
    );
  }
  const bottomY = hijab === 'holgado' || hijab === 'shayla' ? 194 : hijab === 'deportivo' ? 172 : 184;
  return (
    <path
      d={`M 54 112 C 50 42, 190 42, 186 112 L 192 ${bottomY} C 160 ${bottomY + 14}, 80 ${bottomY + 14}, 48 ${bottomY} Z`}
      fill={hijabColor.shade}
    />
  );
}

export function AvatarHijabFront({ hijab, hijabColor }) {
  if (!hijab || hijab === 'ninguno') return null;
  return (
    <g>
      <path d="M 62 110 C 60 50, 180 50, 178 110 C 164 78, 76 78, 62 110 Z" fill={hijabColor.color} />
      {hijab === 'capas' && (
        <path d="M 64 96 C 84 68, 156 68, 176 96" stroke={hijabColor.shade} strokeWidth="4" fill="none" />
      )}
      {hijab === 'broche' && (
        <circle cx="156" cy="144" r="5" fill="#F2B84B" />
      )}
      {hijab === 'turbante' && (
        <path d="M 64 84 Q 120 62 176 84" stroke={hijabColor.shade} strokeWidth="5" fill="none" />
      )}
      {hijab === 'cruzado' && (
        <path d="M 66 96 Q 120 68 174 86" stroke={hijabColor.shade} strokeWidth="4" fill="none" />
      )}
      {hijab === 'deportivo' && (
        <path d="M 74 74 Q 120 66 166 74" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.6" fill="none" />
      )}
    </g>
  );
}

export function AvatarEarrings({ earring, color }) {
  if (!earring || earring === 'ninguno') return null;
  const drawSide = (cx, isLeft) => {
    switch (earring) {
      case 'aros-pequenos':
        return <circle cx={cx} cy="131" r="4.2" fill="none" stroke={color} strokeWidth="2.4" />;
      case 'aros-grandes':
        return <circle cx={cx} cy="136" r="8" fill="none" stroke={color} strokeWidth="2.5" />;
      case 'topos':
        return <circle cx={cx} cy="127" r="2.8" fill={color} />;
      case 'perlas':
        return <circle cx={cx} cy="129" r="3.8" fill={color} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" />;
      case 'colgantes':
        return (
          <g fill={color} stroke={color}>
            <line x1={cx} y1="127" x2={cx} y2="138" strokeWidth="2" />
            <ellipse cx={cx} cy="141" rx="3" ry="4.5" stroke="none" />
          </g>
        );
      case 'estrellas':
        return <polygon points={`${cx},127 ${cx + 2},132 ${cx + 6},132 ${cx + 3},135 ${cx + 4},140 ${cx},137 ${cx - 4},140 ${cx - 3},135 ${cx - 6},132 ${cx - 2},132`} fill={color} />;
      case 'corazones':
        return (
          <path
            d={`M ${cx} 139 C ${cx} 139, ${cx - 5} 135, ${cx - 5} 132 C ${cx - 5} 129.5, ${cx - 2} 129, ${cx} 131 C ${cx + 2} 129, ${cx + 5} 129.5, ${cx + 5} 132 C ${cx + 5} 135, ${cx} 139, ${cx} 139 Z`}
            fill={color}
          />
        );
      case 'argolla-izq':
        return isLeft ? <circle cx={cx} cy="132" r="5" fill="none" stroke={color} strokeWidth="2.5" /> : null;
      case 'argolla-der':
        return !isLeft ? <circle cx={cx} cy="132" r="5" fill="none" stroke={color} strokeWidth="2.5" /> : null;
      case 'doble-aro':
        return (
          <g fill="none" stroke={color} strokeWidth="2.1">
            <circle cx={cx} cy="129" r="3.5" />
            <circle cx={cx} cy="136" r="5.5" />
          </g>
        );
      default:
        return null;
    }
  };
  return (
    <g>
      {drawSide(64, true)}
      {drawSide(176, false)}
    </g>
  );
}

export function AvatarHeadband({ headband, color }) {
  if (!headband || headband === 'ninguno') return null;
  switch (headband) {
    case 'lisa':
      return <path d="M 66 90 C 78 50, 162 50, 174 90" stroke={color} strokeWidth="7" strokeLinecap="round" fill="none" />;
    case 'ancha':
      return <path d="M 64 92 C 76 48, 164 48, 176 92" stroke={color} strokeWidth="13" strokeLinecap="round" fill="none" />;
    case 'nudo':
      return (
        <g>
          <path d="M 65 90 C 78 50, 162 50, 175 90" stroke={color} strokeWidth="9" strokeLinecap="round" fill="none" />
          <ellipse cx="120" cy="54" rx="11" ry="7" fill={color} />
        </g>
      );
    case 'lazo':
      return (
        <g>
          <path d="M 66 90 C 78 50, 162 50, 174 90" stroke={color} strokeWidth="6" strokeLinecap="round" fill="none" />
          <polygon points="120,56 100,44 102,64" fill={color} />
          <polygon points="120,56 140,44 138,64" fill={color} />
          <circle cx="120" cy="56" r="5" fill={color} />
        </g>
      );
    case 'deportiva':
      return (
        <g>
          <path d="M 65 86 Q 120 72 175 86" stroke={color} strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M 74 84 Q 120 74 166 84" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.65" fill="none" />
        </g>
      );
    case 'trenzada':
      return <path d="M 66 90 C 78 50, 162 50, 174 90" stroke={color} strokeWidth="8" strokeDasharray="8 4" strokeLinecap="round" fill="none" />;
    case 'metalica':
      return <path d="M 66 90 C 78 50, 162 50, 174 90" stroke={color} strokeWidth="3.2" strokeLinecap="round" fill="none" />;
    case 'perlas':
      return (
        <g>
          <path d="M 66 90 C 78 50, 162 50, 174 90" stroke={color} strokeWidth="3" fill="none" />
          {[78, 92, 106, 120, 134, 148, 162].map((px, i) => {
            const py = 74 - Math.sin((i / 6) * Math.PI) * 20;
            return <circle key={px} cx={px} cy={py} r="4" fill="#F8F6F0" stroke={color} strokeWidth="1" />;
          })}
        </g>
      );
    case 'bandana':
      return (
        <g>
          <path d="M 64 88 Q 120 68 176 88 L 174 74 Q 120 56 66 74 Z" fill={color} />
          <circle cx="96" cy="74" r="2.2" fill="#FFFFFF" opacity="0.7" />
          <circle cx="120" cy="70" r="2.2" fill="#FFFFFF" opacity="0.7" />
          <circle cx="144" cy="74" r="2.2" fill="#FFFFFF" opacity="0.7" />
        </g>
      );
    default:
      return null;
  }
}

export function AvatarHat({ hat, hatColor }) {
  if (!hat || hat === 'ninguno') return null;
  switch (hat) {
    case 'clasica':
      return (
        <g>
          <path d="M 60 86 C 60 38, 180 38, 180 86 Z" fill={hatColor.color} />
          <path d="M 54 86 Q 124 74 196 88 Q 164 96 120 94 Q 78 94 54 86 Z" fill={hatColor.shade} />
        </g>
      );
    case 'atras':
      return (
        <g>
          <path d="M 60 86 C 60 38, 180 38, 180 86 Z" fill={hatColor.color} />
          <rect x="44" y="76" width="32" height="11" rx="5.5" fill={hatColor.shade} />
        </g>
      );
    case 'plana':
      return (
        <g>
          <rect x="64" y="42" width="112" height="44" rx="18" fill={hatColor.color} />
          <rect x="52" y="78" width="144" height="11" rx="5" fill={hatColor.shade} />
        </g>
      );
    case 'beanie':
      return (
        <g>
          <path d="M 60 88 C 60 34, 180 34, 180 88 Z" fill={hatColor.color} />
          <rect x="56" y="72" width="128" height="18" rx="8" fill={hatColor.shade} />
          <circle cx="120" cy="34" r="10" fill={hatColor.shade} />
        </g>
      );
    case 'bucket':
      return (
        <g>
          <path d="M 70 76 L 78 42 Q 120 34 162 42 L 170 76 Z" fill={hatColor.color} />
          <path d="M 46 86 Q 120 66 194 86 Q 158 96 120 94 Q 82 96 46 86 Z" fill={hatColor.shade} />
        </g>
      );
    case 'boina':
      return (
        <g>
          <ellipse cx="124" cy="60" rx="64" ry="26" fill={hatColor.color} transform="rotate(-6 124 60)" />
          <rect x="118" y="28" width="5" height="10" rx="2.5" fill={hatColor.shade} />
        </g>
      );
    case 'visera':
      return (
        <g>
          <rect x="62" y="70" width="116" height="14" rx="6" fill={hatColor.color} />
          <path d="M 56 82 Q 124 72 194 86 Q 162 94 120 92 Q 78 92 56 82 Z" fill={hatColor.shade} />
        </g>
      );
    case 'bicolor':
      return (
        <g>
          <path d="M 60 86 C 60 38, 180 38, 180 86 Z" fill={hatColor.color} />
          <path d="M 94 86 C 94 42, 146 42, 146 86 Z" fill="#F2F5F8" />
          <path d="M 54 86 Q 124 74 196 88 Q 164 96 120 94 Q 78 94 54 86 Z" fill={hatColor.shade} />
        </g>
      );
    case 'sombrero':
      return (
        <g>
          <path d="M 74 78 L 84 40 Q 120 34 156 40 L 166 78 Z" fill={hatColor.color} />
          <rect x="75" y="68" width="90" height="8" fill="#F29F38" />
          <ellipse cx="120" cy="80" rx="80" ry="12" fill={hatColor.shade} />
        </g>
      );
    default:
      return null;
  }
}

export function AvatarHeadphones({ headphones, hpColor }) {
  if (!headphones || headphones === 'ninguno') return null;
  switch (headphones) {
    case 'clasicos':
      return (
        <g>
          <path d="M 58 118 C 56 42, 184 42, 182 118" stroke={hpColor.accent} strokeWidth="7" fill="none" />
          <rect x="50" y="102" width="14" height="30" rx="7" fill={hpColor.color} />
          <rect x="176" y="102" width="14" height="30" rx="7" fill={hpColor.color} />
        </g>
      );
    case 'studio':
      return (
        <g>
          <path d="M 54 118 C 52 38, 188 38, 186 118" stroke={hpColor.accent} strokeWidth="10" fill="none" />
          <rect x="44" y="96" width="19" height="40" rx="9" fill={hpColor.color} />
          <rect x="177" y="96" width="19" height="40" rx="9" fill={hpColor.color} />
        </g>
      );
    case 'gamer':
      return (
        <g>
          <path d="M 54 118 C 52 38, 188 38, 186 118" stroke={hpColor.color} strokeWidth="9" fill="none" />
          <rect x="46" y="98" width="17" height="36" rx="6" fill={hpColor.color} />
          <rect x="177" y="98" width="17" height="36" rx="6" fill={hpColor.color} />
          <rect x="51" y="106" width="4" height="20" rx="2" fill="#25B8B0" />
          <rect x="185" y="106" width="4" height="20" rx="2" fill="#25B8B0" />
          <path d="M 182 128 Q 168 144 138 144" stroke={hpColor.accent} strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="136" cy="144" r="3.8" fill="#25B8B0" />
        </g>
      );
    case 'deportivos':
      return (
        <g>
          <path d="M 60 116 C 58 46, 182 46, 180 116" stroke={hpColor.color} strokeWidth="4.5" fill="none" />
          <circle cx="59" cy="118" r="9" fill={hpColor.color} />
          <circle cx="181" cy="118" r="9" fill={hpColor.color} />
        </g>
      );
    case 'buds':
      return (
        <g fill={hpColor.color}>
          <circle cx="67" cy="120" r="4.5" />
          <rect x="65" y="122" width="3.5" height="9" rx="1.7" />
          <circle cx="173" cy="120" r="4.5" />
          <rect x="171.5" y="122" width="3.5" height="9" rx="1.7" />
        </g>
      );
    case 'cable':
      return (
        <g>
          <circle cx="67" cy="120" r="4.5" fill={hpColor.color} />
          <circle cx="173" cy="120" r="4.5" fill={hpColor.color} />
          <path d="M 67 124 Q 72 158 100 174" stroke={hpColor.color} strokeWidth="2.2" fill="none" />
          <path d="M 173 124 Q 168 158 140 174" stroke={hpColor.color} strokeWidth="2.2" fill="none" />
        </g>
      );
    case 'retro':
      return (
        <g>
          <path d="M 58 118 C 56 42, 184 42, 182 118" stroke="#9AA5B1" strokeWidth="3.5" fill="none" />
          <ellipse cx="58" cy="118" rx="9" ry="13" fill={hpColor.color} />
          <ellipse cx="182" cy="118" rx="9" ry="13" fill={hpColor.color} />
        </g>
      );
    case 'microfono':
      return (
        <g>
          <path d="M 58 118 C 56 44, 184 44, 182 118" stroke={hpColor.color} strokeWidth="6" fill="none" />
          <rect x="51" y="104" width="13" height="26" rx="6" fill={hpColor.color} />
          <rect x="176" y="104" width="13" height="26" rx="6" fill={hpColor.color} />
          <path d="M 58 126 Q 74 144 104 144" stroke={hpColor.accent} strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="106" cy="144" r="4" fill="#F29F38" />
        </g>
      );
    case 'bicolor':
      return (
        <g>
          <path d="M 56 118 C 54 40, 186 40, 184 118" stroke={hpColor.color} strokeWidth="8" fill="none" />
          <rect x="48" y="100" width="15" height="32" rx="7.5" fill="#F2F5F8" />
          <rect x="177" y="100" width="15" height="32" rx="7.5" fill="#F2F5F8" />
          <rect x="52" y="108" width="6" height="16" rx="3" fill={hpColor.color} />
          <rect x="182" y="108" width="6" height="16" rx="3" fill={hpColor.color} />
        </g>
      );
    default:
      return null;
  }
}

export function AvatarGlasses({ glasses, glassColor }) {
  if (!glasses || glasses === 'ningunas') return null;
  return (
    <g
      stroke={glassColor}
      strokeWidth="4.8"
      fill={glasses === 'sol' ? 'rgba(20, 30, 42, 0.86)' : 'none'}
    >
      {glasses === 'redondas' && (
        <>
          <circle cx="95" cy="117" r="22" />
          <circle cx="145" cy="117" r="22" />
          <path d="M 117 117 Q 120 113 123 117" strokeWidth="4.4" />
          <rect x="67" y="110" width="7" height="10" rx="2" fill={glassColor} stroke="none" />
          <rect x="166" y="110" width="7" height="10" rx="2" fill={glassColor} stroke="none" />
        </>
      )}
      {glasses === 'rectangulares' && (
        <>
          <rect x="72" y="100" width="42" height="31" rx="6" />
          <rect x="126" y="100" width="42" height="31" rx="6" />
          <line x1="114" y1="114" x2="126" y2="114" strokeWidth="4.4" />
        </>
      )}
      {glasses === 'cat-eye' && (
        <>
          <path d="M 69 101 L 114 105 C 115 124, 104 132, 89 130 C 75 128, 69 115, 69 101 Z" />
          <path d="M 171 101 L 126 105 C 125 124, 136 132, 151 130 C 165 128, 171 115, 171 101 Z" />
          <line x1="114" y1="111" x2="126" y2="111" strokeWidth="4.4" />
        </>
      )}
      {(glasses === 'aviador' || glasses === 'sol') && (
        <>
          <path d="M 71 101 L 115 101 L 111 126 Q 92 136 75 124 Z" />
          <path d="M 125 101 L 169 101 L 165 124 Q 148 136 129 126 Z" />
          <line x1="115" y1="107" x2="125" y2="107" strokeWidth="4.4" />
        </>
      )}
    </g>
  );
}
