import React, { useId } from 'react';
import {
  SKIN_TONES,
  EYE_COLORS,
  HAIR_COLORS,
  CLOTHING_COLORS,
  WHEELCHAIR_COLORS,
  GLASSES_COLORS,
  EARRING_COLORS,
  HAT_COLORS,
  HEADBAND_COLORS,
  HIJAB_COLORS,
  HEADPHONE_COLORS,
  DEFAULT_AVATAR_CONFIG,
} from '../data/avatarOptions';
import {
  AvatarHairBack,
  AvatarHairFadeClip,
  AvatarHairFront,
  AvatarFacialHair,
} from './avatar/AvatarHair';
import {
  AvatarHijabBack,
  AvatarHijabFront,
  AvatarEarrings,
  AvatarHeadband,
  AvatarHat,
  AvatarHeadphones,
  AvatarGlasses,
} from './avatar/AvatarAccessories';
import { AvatarClothing, SHORT_SLEEVE_STYLES } from './avatar/AvatarClothing';
import { AvatarPoses } from './avatar/AvatarPoses';

function findById(list, id) {
  return list.find((item) => item.id === id) || list[0];
}

const BODY_METRICS = {
  delgado: { torsoW: 25, hipW: 24, sleeveW: 16 },
  atletico: { torsoW: 32, hipW: 27, sleeveW: 18 },
  mediano: { torsoW: 29, hipW: 28, sleeveW: 18 },
  curvilineo: { torsoW: 29, hipW: 34, sleeveW: 17.5 },
  robusto: { torsoW: 37, hipW: 37, sleeveW: 20 },
};

const FACE_PATHS = {
  redondo: 'M 70 112 C 70 57, 170 57, 170 112 C 170 148, 150 163, 120 163 C 90 163, 70 148, 70 112 Z',
  ovalado: 'M 73 110 C 73 55, 167 55, 167 110 C 167 149, 148 165, 120 165 C 92 165, 73 149, 73 110 Z',
  cuadrado: 'M 71 108 C 71 57, 169 57, 169 108 L 168 139 C 167 154, 148 163, 120 163 C 92 163, 73 154, 72 139 Z',
  alargado: 'M 76 108 C 76 52, 164 52, 164 108 C 164 150, 146 168, 120 168 C 94 168, 76 150, 76 108 Z',
  corazon: 'M 69 108 C 69 57, 171 57, 171 108 C 171 140, 142 163, 120 166 C 98 163, 69 140, 69 108 Z',
};

/**
 * Ajuste exacto para que TODO cabello, gorros, diademas, hiyabs y audífonos
 * abracen perfectamente cada forma de cabeza (cero elementos volando).
 */
const HEAD_FIT = {
  redondo: { sx: 1, sy: 1, dy: 0 },
  ovalado: { sx: 0.96, sy: 1.02, dy: -1.5 },
  cuadrado: { sx: 0.99, sy: 1.0, dy: 0 },
  alargado: { sx: 0.91, sy: 1.05, dy: -4 },
  corazon: { sx: 1.01, sy: 1.0, dy: 0 },
};

const VIEWBOX_BY_MODE = {
  full: '0 0 240 310',
  head: '42 14 156 156',
  face: '60 74 120 96',
  torso: '44 148 152 104',
  legs: '56 206 128 96',
  shoes: '66 254 108 48',
};

function renderMouth(mouthStyle, braces) {
  const showBraces =
    braces && ['amplia', 'feliz', 'risa', 'confiada'].includes(mouthStyle);

  switch (mouthStyle) {
    case 'sonrisa':
      return <path d="M 109 140 Q 120 150 131 140" stroke="#E48F68" strokeWidth="4.2" strokeLinecap="round" />;
    case 'relajada':
      return <path d="M 111 142 Q 120 145 129 142" stroke="#D6805A" strokeWidth="4" strokeLinecap="round" />;
    case 'seria':
      return <line x1="110" y1="143" x2="130" y2="143" stroke="#C87552" strokeWidth="3.8" strokeLinecap="round" />;
    case 'ladeada':
      return <path d="M 110 143 Q 122 146 133 137" stroke="#DF8760" strokeWidth="4" strokeLinecap="round" />;
    case 'sorprendida':
      return <ellipse cx="120" cy="143" rx="6.5" ry="7.5" fill="#9E4B45" stroke="#D6805A" strokeWidth="2.4" />;
    case 'pensativa':
      return <path d="M 110 144 Q 116 140 122 143 Q 128 146 132 141" stroke="#D6805A" strokeWidth="3.6" strokeLinecap="round" />;
    case 'labios':
      return (
        <g>
          <path d="M 108 142 Q 114 137 120 140 Q 126 137 132 142 Q 120 151 108 142 Z" fill="#D9737B" />
          <path d="M 110 142 Q 120 145 130 142" stroke="#B5565E" strokeWidth="1.4" />
        </g>
      );
    case 'lengua':
      return (
        <g>
          <path d="M 108 139 Q 120 152 132 139 Z" fill="#8C3B38" stroke="#D6805A" strokeWidth="2.4" />
          <path d="M 115 144 Q 120 155 126 144 Z" fill="#F07888" />
        </g>
      );
    case 'beso':
      return (
        <g fill="#DC7882">
          <ellipse cx="120" cy="140" rx="5.5" ry="3.2" />
          <ellipse cx="120" cy="145" rx="5" ry="3.2" />
        </g>
      );
    case 'timida':
      return <path d="M 114 142 Q 120 146 126 142" stroke="#E08B63" strokeWidth="3.6" strokeLinecap="round" />;
    case 'amplia':
    case 'feliz':
    case 'risa':
    case 'confiada': {
      const pathD =
        mouthStyle === 'risa'
          ? 'M 104 135 Q 120 160 136 135 Z'
          : mouthStyle === 'feliz'
          ? 'M 106 137 Q 120 156 134 137 Z'
          : mouthStyle === 'confiada'
          ? 'M 108 142 Q 122 152 135 135 Q 122 140 108 142 Z'
          : 'M 108 138 Q 120 152 132 138 Z';
      return (
        <g>
          <path d={pathD} fill="#FFFFFF" stroke="#D6805A" strokeWidth="2.6" strokeLinejoin="round" />
          {showBraces && (
            <g>
              <line x1="110" y1="142" x2="130" y2="142" stroke="#7E8FA0" strokeWidth="1.4" />
              <rect x="112" y="140" width="3" height="3.3" rx="0.7" fill="#25B8B0" />
              <rect x="118.5" y="140.4" width="3" height="3.3" rx="0.7" fill="#25B8B0" />
              <rect x="125" y="140" width="3" height="3.3" rx="0.7" fill="#25B8B0" />
            </g>
          )}
        </g>
      );
    }
    default:
      return <path d="M 109 140 Q 120 150 131 140" stroke="#E48F68" strokeWidth="4.2" strokeLinecap="round" />;
  }
}

function renderVitiligo(vitiligo) {
  if (!vitiligo || vitiligo === 'ninguno') return null;
  switch (vitiligo) {
    case 'ojo-mejilla':
      return (
        <g fill="#FFF4EC" opacity="0.56">
          <ellipse cx="94" cy="117" rx="19" ry="17" />
          <ellipse cx="86" cy="135" rx="11" ry="7" />
        </g>
      );
    case 'simetrico':
      return (
        <g fill="#FFF4EC" opacity="0.54">
          <ellipse cx="87" cy="133" rx="13" ry="9" />
          <ellipse cx="153" cy="133" rx="13" ry="9" />
        </g>
      );
    case 'frente-menton':
      return (
        <g fill="#FFF4EC" opacity="0.54">
          <ellipse cx="132" cy="86" rx="16" ry="9" />
          <ellipse cx="118" cy="153" rx="13" ry="7" />
        </g>
      );
    case 'rostro-manos':
      return (
        <g fill="#FFF4EC" opacity="0.56">
          <ellipse cx="148" cy="132" rx="14" ry="10" />
          <ellipse cx="102" cy="92" rx="10" ry="6" />
        </g>
      );
    case 'amplio':
      return (
        <g fill="#FFF4EC" opacity="0.56">
          <ellipse cx="94" cy="118" rx="18" ry="15" />
          <ellipse cx="150" cy="134" rx="14" ry="10" />
          <ellipse cx="122" cy="154" rx="14" ry="7" />
          <ellipse cx="136" cy="84" rx="12" ry="7" />
        </g>
      );
    default:
      return null;
  }
}

export function DaniAvatar({ config, mode = 'full', className = '', isWalking = false }) {
  const headClipId = useId();
  const cfg = {
    ...DEFAULT_AVATAR_CONFIG,
    ...config,
    prostheses: {
      ...DEFAULT_AVATAR_CONFIG.prostheses,
      ...(config?.prostheses || {}),
    },
  };

  const skin = findById(SKIN_TONES, cfg.skinTone);
  const hair = findById(HAIR_COLORS, cfg.hairColor);
  const shirtCol = findById(CLOTHING_COLORS, cfg.shirtColor);
  const pantsCol = findById(CLOTHING_COLORS, cfg.pantsColor);
  const shoesCol = findById(CLOTHING_COLORS, cfg.shoesColor);
  const fullCol = findById(CLOTHING_COLORS, cfg.fullOutfitColor);
  const wcColor = findById(WHEELCHAIR_COLORS, cfg.wheelchairColor).color;
  const glassColor = findById(GLASSES_COLORS, cfg.glassesColor).color;
  const earringCol = findById(EARRING_COLORS, cfg.earringColor).color;
  const hatCol = findById(HAT_COLORS, cfg.hatColor);
  const headbandCol = findById(HEADBAND_COLORS, cfg.headbandColor).color;
  const hijabCol = findById(HIJAB_COLORS, cfg.hijabColor);
  const hpCol = findById(HEADPHONE_COLORS, cfg.headphonesColor);

  const eyeLeft = findById(EYE_COLORS, cfg.eyeColorLeft).color;
  const eyeRight = findById(
    EYE_COLORS,
    cfg.heterochromia ? cfg.eyeColorRight : cfg.eyeColorLeft
  ).color;

  const body = BODY_METRICS[cfg.bodyBuild] || BODY_METRICS.mediano;
  const facePath = FACE_PATHS[cfg.faceShape] || FACE_PATHS.redondo;
  const headFit = HEAD_FIT[cfg.faceShape] || HEAD_FIT.redondo;
  const headFitTransform = `translate(120, ${112 + headFit.dy}) scale(${headFit.sx}, ${headFit.sy}) translate(-120, -112)`;
  const isWheelchair = cfg.mobility === 'silla-ruedas';
  const hasCrutch =
    cfg.mobility === 'muleta-der' ||
    cfg.mobility === 'muleta-izq' ||
    cfg.mobility === 'muletas-ambas' ||
    cfg.mobility === 'baston';
  const walkRootClass = isWalking
    ? isWheelchair
      ? 'db-avatar-walking-wc'
      : hasCrutch
      ? 'db-avatar-walking-crutch'
      : 'db-avatar-walking'
    : '';
  const hasHijab = cfg.hijab && cfg.hijab !== 'ninguno';
  const hasFull = cfg.fullOutfit && cfg.fullOutfit !== 'ninguno';
  const activeUpperStyle = hasFull ? cfg.fullOutfit : cfg.shirt;
  const isShortSleeve = SHORT_SLEEVE_STYLES.has(activeUpperStyle);
  const sleeveColor = hasFull
    ? fullCol.color
    : cfg.shirt === 'varsity' || cfg.shirt === 'raglan'
    ? '#F2F5F8'
    : shirtCol.color;

  const showBody = mode !== 'head' && mode !== 'face';
  const viewBox = VIEWBOX_BY_MODE[mode] || VIEWBOX_BY_MODE.full;

  const showLeftAid = cfg.hearingAid === 'izquierda' || cfg.hearingAid === 'ambas';
  const showRightAid = cfg.hearingAid === 'derecha' || cfg.hearingAid === 'ambas';

  return (
    <svg
      viewBox={viewBox}
      className={`${className} ${walkRootClass}`.trim()}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Personaje DaniAvatar"
    >
      {/* 1. CABELLO TRASERO / HIYAB TRASERO (ADAPTADO A LA FORMA DE CABEZA) */}
      <g transform={headFitTransform}>
        {hasHijab ? (
          <AvatarHijabBack hijab={cfg.hijab} hijabColor={hijabCol} />
        ) : (
          <AvatarHairBack hairStyle={cfg.hairStyle} hair={hair} />
        )}
      </g>

      {/* 2. SILLA DE RUEDAS (RESPALDO TRASERO) */}
      {showBody && isWheelchair && (
        <g>
          <rect x="64" y="162" width="9" height="74" rx="4.5" fill="#2B3746" />
          <rect x="167" y="162" width="9" height="74" rx="4.5" fill="#2B3746" />
          <rect x="55" y="162" width="15" height="7" rx="3.5" fill="#18222F" />
          <rect x="170" y="162" width="15" height="7" rx="3.5" fill="#18222F" />
          <rect x="70" y="172" width="100" height="64" rx="10" fill={wcColor} />
        </g>
      )}

      {/* 3. ROPA, PIERNAS, PRÓTESIS EN PIERNAS Y ZAPATOS */}
      {showBody && (
        <AvatarClothing
          cfg={cfg}
          body={body}
          skin={skin}
          shirtCol={shirtCol}
          pantsCol={pantsCol}
          shoesCol={shoesCol}
          fullCol={fullCol}
          isWalking={isWalking}
        />
      )}

      {/* 4. CUELLO, OREJAS, IMPLANTES Y ARETES */}
      <path d="M 107 156 L 133 156 L 133 166 Q 120 178 107 166 Z" fill={skin.shade} />
      {!showBody && (
        <path d="M 76 168 Q 120 156 164 168 L 164 186 L 76 186 Z" fill={sleeveColor} />
      )}

      {!hasHijab && (
        <g>
          <circle cx="69" cy="119" r="11.5" fill={skin.color} />
          <circle cx="171" cy="119" r="11.5" fill={skin.color} />

          {/* Implante coclear / audífono (izquierda, derecha o ambas) */}
          {showLeftAid && (
            <g>
              <path d="M 64 109 C 56 109, 55 124, 63 128" stroke="#25B8B0" strokeWidth="4.2" strokeLinecap="round" />
              <circle cx="67" cy="119" r="3.4" fill="#DCE6F0" />
            </g>
          )}
          {showRightAid && (
            <g>
              <path d="M 176 109 C 184 109, 185 124, 177 128" stroke="#25B8B0" strokeWidth="4.2" strokeLinecap="round" />
              <circle cx="173" cy="119" r="3.4" fill="#DCE6F0" />
            </g>
          )}

          {/* Aretes */}
          <AvatarEarrings earring={cfg.earring} color={earringCol} />
        </g>
      )}

      {/* 5. CABEZA Y RASGOS DE PIEL */}
      <defs>
        <clipPath id={headClipId}>
          <path d={facePath} />
        </clipPath>
      </defs>
      <path d={facePath} fill={skin.color} />
      {/* Sello de piel detrás de cortes de frente alta/recta y raya de Box braids (antes de ojos/cejas) */}
      {!hasHijab &&
        [
          'buzz-cut',
          'low-fade',
          'taper-fade',
          'crop-texturizado',
          'quiff',
          'fade-rizado',
          'afro-fade',
          'box-braids',
        ].includes(cfg.hairStyle) && (
          <g transform={headFitTransform}>
            <path
              d="M 74 104 C 74 66, 86 62, 120 62 C 154 62, 166 66, 166 104 Z"
              fill={skin.color}
            />
            {cfg.hairStyle === 'box-braids' && (
              <rect x="116.5" y="47" width="7" height="26" rx="2" fill={skin.color} />
            )}
          </g>
        )}
      {renderVitiligo(cfg.vitiligo)}

      {cfg.blush && (
        <g opacity="0.34">
          <ellipse cx="86" cy="135" rx="9.5" ry="5" fill="#E87A7A" />
          <ellipse cx="154" cy="135" rx="9.5" ry="5" fill="#E87A7A" />
        </g>
      )}

      {cfg.freckles !== 'ninguna' && (
        <g fill="#9C603E" opacity={cfg.freckles === 'marcadas' ? 0.65 : 0.36}>
          <circle cx="84" cy="133" r="1.5" />
          <circle cx="90" cy="136" r="1.4" />
          <circle cx="95" cy="132" r="1.4" />
          <circle cx="145" cy="132" r="1.4" />
          <circle cx="150" cy="136" r="1.4" />
          <circle cx="156" cy="133" r="1.5" />
        </g>
      )}
      {cfg.mole === 'mejilla' && <circle cx="148" cy="138" r="2.1" fill="#4A2D1D" />}
      {cfg.mole === 'labio' && <circle cx="134" cy="140" r="1.9" fill="#4A2D1D" />}
      {cfg.mole === 'menton' && <circle cx="125" cy="154" r="2.1" fill="#4A2D1D" />}

      {/* 6. OJOS (CON HETEROCROMÍA) Y CEJAS */}
      {[
        { cx: 96, irisCx: 99.5, color: eyeLeft, side: -1 },
        { cx: 144, irisCx: 140.5, color: eyeRight, side: 1 },
      ].map((eye) => {
        const scleraRx = cfg.eyeShape === 'rasgados' ? 16.5 : 16;
        const scleraRy =
          cfg.eyeShape === 'grandes'
            ? 17.5
            : cfg.eyeShape === 'rasgados'
            ? 11.5
            : cfg.eyeShape === 'encapuchados'
            ? 13.5
            : 15.5;
        const irisRx = Math.min(6.4, scleraRx * 0.45);
        const irisRy = Math.min(9.4, scleraRy * 0.62);
        const tilt =
          cfg.eyeShape === 'suaves'
            ? eye.side * 7
            : cfg.eyeShape === 'rasgados'
            ? -eye.side * 8
            : 0;

        return (
          <g key={eye.cx} transform={`rotate(${tilt} ${eye.cx} 117)`}>
            <ellipse cx={eye.cx} cy="117" rx={scleraRx} ry={scleraRy} fill="#FFFFFF" />
            <ellipse cx={eye.irisCx} cy="117" rx={irisRx} ry={irisRy} fill={eye.color} />
            <circle cx={eye.irisCx - 3} cy="112.5" r="3.4" fill="#FFFFFF" />
            <circle cx={eye.irisCx + 2.4} cy="121.5" r="1.5" fill="#FFFFFF" />
            {cfg.eyeShape === 'encapuchados' && (
              <path
                d={`M ${eye.cx - scleraRx} 111 Q ${eye.cx} 102 ${eye.cx + scleraRx} 111`}
                stroke={skin.shade}
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}

      {cfg.eyebrowShape !== 'ninguna' && (
        <g
          stroke={hair.shade}
          strokeWidth={
            cfg.eyebrowShape === 'finas'
              ? 2
              : cfg.eyebrowShape === 'pobladas'
              ? 5
              : 3.3
          }
          strokeLinecap="round"
        >
          <path d={`M 83 94 Q 96 ${cfg.eyebrowShape === 'arqueadas' ? 87 : cfg.eyebrowShape === 'rectas' ? 94 : 90} 109 94`} />
          <path d={`M 131 94 Q 144 ${cfg.eyebrowShape === 'arqueadas' ? 87 : cfg.eyebrowShape === 'rectas' ? 94 : 90} 157 94`} />
        </g>
      )}

      {/* 7. NARIZ Y 14 BOCAS */}
      {cfg.noseShape === 'pequena' && (
        <path d="M 117 129 Q 120 132 123 129" stroke={skin.shade} strokeWidth="2.6" strokeLinecap="round" />
      )}
      {cfg.noseShape === 'recta' && (
        <path d="M 120 120 L 120 130 Q 120 133 124 131" stroke={skin.shade} strokeWidth="2.6" strokeLinecap="round" />
      )}
      {cfg.noseShape === 'ancha' && (
        <path d="M 114 130 Q 120 134 126 130" stroke={skin.shade} strokeWidth="2.8" strokeLinecap="round" />
      )}
      {cfg.noseShape === 'aguilena' && (
        <path d="M 120 119 Q 125 127 119 132" stroke={skin.shade} strokeWidth="2.7" strokeLinecap="round" />
      )}

      {renderMouth(cfg.mouthStyle, cfg.braces)}

      {cfg.dimples && (
        <g stroke={skin.shade} strokeWidth="2" strokeLinecap="round">
          <path d="M 101 139 Q 103 142 101 144" />
          <path d="M 139 139 Q 137 142 139 144" />
        </g>
      )}

      {/* 8. VELLO FACIAL */}
      <AvatarFacialHair facialHair={cfg.facialHair} hair={hair} />

      {/* 9A. CAPA DE DEGRADADO / RAPADO RECORTADA AL CONTORNO EXACTO DE CADA CABEZA (0% HUECOS BLANCOS) */}
      {!hasHijab && (
        <AvatarHairFadeClip
          hairStyle={cfg.hairStyle}
          hair={hair}
          clipId={headClipId}
        />
      )}

      {/* 9B. CABELLO FRONTAL / HIYAB + DIADEMA + GORRA + AUDÍFONOS (ADAPTADOS A LA CABEZA) */}
      <g transform={headFitTransform}>
        {hasHijab ? (
          <AvatarHijabFront hijab={cfg.hijab} hijabColor={hijabCol} />
        ) : (
          <AvatarHairFront hairStyle={cfg.hairStyle} hair={hair} skin={skin} />
        )}
        <AvatarHeadband headband={cfg.headband} color={headbandCol} />
        <AvatarHat hat={cfg.hat} hatColor={hatCol} />
        <AvatarHeadphones headphones={cfg.headphones} hpColor={hpCol} />
      </g>
      <AvatarGlasses glasses={cfg.glasses} glassColor={glassColor} />

      {/* 10. BRAZOS, PRÓTESIS DEBAJO DE LAS MANGAS Y 27 POSES */}
      {showBody && (
        <AvatarPoses
          pose={cfg.pose}
          body={body}
          skin={skin}
          sleeveColor={sleeveColor}
          isShortSleeve={isShortSleeve}
          prostheses={cfg.prostheses}
          vitiligo={cfg.vitiligo}
          isWalking={isWalking}
          mobility={cfg.mobility}
        />
      )}

      {/* 11. SILLA DE RUEDAS (RUEDAS LATERALES) */}
      {showBody && isWheelchair && (
        <g>
          <rect x="56" y="206" width="26" height="8" rx="4" fill="#233142" />
          <rect x="158" y="206" width="26" height="8" rx="4" fill="#233142" />
          {[62, 178].map((wx) => (
            <g key={wx} transform={`translate(${wx}, 254)`}>
              <circle cx="0" cy="0" r="34" fill="none" stroke="#1E2938" strokeWidth="7" />
              <circle cx="0" cy="0" r="27" fill="none" stroke={wcColor} strokeWidth="3.2" />
              <g className={isWalking ? 'db-wheel-spin' : ''}>
                {[0, 45, 90, 135].map((deg) => (
                  <line
                    key={deg}
                    x1="-25"
                    y1="0"
                    x2="25"
                    y2="0"
                    stroke="#9EB0C4"
                    strokeWidth="1.6"
                    transform={`rotate(${deg})`}
                  />
                ))}
              </g>
              <circle cx="0" cy="0" r="7" fill="#DCE5F0" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
