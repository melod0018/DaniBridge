import React from 'react';

export const SHORT_SLEEVE_STYLES = new Set([
  'camiseta-simple',
  'polo',
  'blusa-v',
  'top-deportivo',
  'rayas',
  'manga-corta',
  'crop-top',
  'vestido-casual',
  'vestido-verano',
  'overol-corto',
  'playero',
  'deportivo',
]);

/**
 * Renderiza 20 camisas, 20 pantalones/faldas, 20 zapatos y 20 conjuntos completos,
 * cada uno con detalles visuales únicos correspondientes a su nombre,
 * además de prótesis independientes en pierna izq/der, silla de ruedas y bastón.
 */
export function AvatarClothing({
  cfg,
  body,
  skin,
  shirtCol,
  pantsCol,
  shoesCol,
  fullCol,
  isWalking = false,
}) {
  const isWheelchair = cfg.mobility === 'silla-ruedas';
  const hasRightCrutch =
    cfg.mobility === 'muleta-der' ||
    cfg.mobility === 'muletas-ambas' ||
    cfg.mobility === 'baston';
  const hasLeftCrutch =
    cfg.mobility === 'muleta-izq' || cfg.mobility === 'muletas-ambas';
  const hasFull = cfg.fullOutfit && cfg.fullOutfit !== 'ninguno';
  const leftLegPros = Boolean(cfg.prostheses?.leftLeg);
  const rightLegPros = Boolean(cfg.prostheses?.rightLeg);

  const pCol = hasFull ? fullCol : pantsCol;
  const sCol = hasFull ? fullCol : shirtCol;
  const shCol = hasFull ? { color: fullCol.shade, shade: '#14171C' } : shoesCol;

  const isShortPants =
    !hasFull && ['shorts', 'shorts-deportivos', 'bermudas'].includes(cfg.pants);
  const isSkirt =
    !hasFull &&
    [
      'falda-corta',
      'falda-plisada',
      'falda-lapiz',
      'falda-larga',
      'falda-a',
      'falda-pantalon',
    ].includes(cfg.pants);

  const isDressFull =
    hasFull &&
    [
      'vestido-casual',
      'vestido-largo',
      'vestido-verano',
      'vestido-camisero',
      'noche',
      'kimono',
      'abrigo-largo',
    ].includes(cfg.fullOutfit);

  const renderLeg = (isLeft) => {
    const isPros = isLeft ? leftLegPros : rightLegPros;
    const lx = isLeft ? 120 - body.hipW : 120 + 3.5;
    const lw = body.hipW - 3.5;

    if (isPros) {
      return (
        <g key={isLeft ? 'll' : 'rl'}>
          <rect x={lx + lw * 0.28} y="232" width={lw * 0.44} height="48" rx="4" fill="#3B4654" />
          <rect x={lx + lw * 0.22} y="248" width={lw * 0.56} height="6" rx="2" fill="#25B8B0" />
          <circle cx={lx + lw * 0.5} cy="264" r="4" fill="#CBD6E2" />
        </g>
      );
    }

    if (
      isShortPants ||
      isSkirt ||
      isDressFull ||
      cfg.fullOutfit === 'overol-corto' ||
      cfg.fullOutfit === 'playero' ||
      cfg.fullOutfit === 'deportivo'
    ) {
      return (
        <rect
          key={isLeft ? 'll' : 'rl'}
          x={lx + 2}
          y="236"
          width={lw - 4}
          height="44"
          rx="5"
          fill={skin.color}
        />
      );
    }

    return null;
  };

  /* ============================================================
     20 ESTILOS DE ZAPATOS (CADA UNO VISUALMENTE DISTINTIVO)
  ============================================================ */
  const renderShoes = () => {
    if (isWheelchair) {
      return (
        <g>
          <rect x="83" y="264" width="34" height="18" rx="9" fill={shCol.color} />
          <rect x="123" y="264" width="34" height="18" rx="9" fill={shCol.color} />
          <rect x="80" y="282" width="80" height="6" rx="3" fill="#3B495A" />
        </g>
      );
    }

    const shoeStyle = hasFull ? 'tenis' : cfg.shoes;

    const renderOneShoe = (isLeft) => {
      const sx = isLeft ? 120 - body.hipW - 8 : 120 + 1;
      const sw = body.hipW + 7;
      const legX = isLeft ? 120 - body.hipW - 1 : 120 + 3;
      const legW = body.hipW - 2;

      switch (shoeStyle) {
        case 'medias':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx + 4} y="272" width={sw - 6} height="19" rx="8" fill={shCol.color} />
              <line x1={sx + 5} y1="276" x2={sx + sw - 3} y2="276" stroke="#FFFFFF" strokeWidth="2.4" />
            </g>
          );

        case 'sandalias':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx + 2} y="276" width={sw - 2} height="14" rx="7" fill={skin.color} />
              <rect x={sx} y="286" width={sw + 1} height="6" rx="3" fill={shCol.color} />
              <path d={`M ${sx + 6} 278 L ${sx + sw - 6} 285 M ${sx + sw - 6} 278 L ${sx + 6} 285`} stroke={shCol.color} strokeWidth="3.2" strokeLinecap="round" />
            </g>
          );

        case 'tenis':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx} y="274" width={sw} height="19" rx="9" fill={shCol.color} />
              <rect x={isLeft ? sx : sx + sw - 10} y="278" width="10" height="11" rx="5" fill="#F2F5F8" />
              <rect x={sx} y="288.5" width={sw} height="4.5" rx="2.5" fill="#F2F5F8" />
              <line x1={sx + 10} y1="281" x2={sx + sw - 10} y2="281" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            </g>
          );

        case 'botas-bajas':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={legX} y="263" width={legW} height="18" rx="4" fill={shCol.color} />
              <rect x={sx} y="275" width={sw} height="18" rx="8" fill={shCol.color} />
              <rect x={sx} y="288" width={sw} height="5" rx="2.5" fill={shCol.shade} />
            </g>
          );

        case 'botines-chunky':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={legX} y="264" width={legW} height="16" rx="4" fill={shCol.color} />
              <rect x={sx} y="274" width={sw} height="14" rx="6" fill={shCol.color} />
              <rect x={sx - 1} y="285" width={sw + 2} height="9" rx="3" fill="#181C22" />
              <line x1={sx + 4} y1="292" x2={sx + sw - 4} y2="292" stroke="#4A5563" strokeWidth="2" strokeDasharray="4 3" />
            </g>
          );

        case 'mocasines':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx} y="275" width={sw} height="18" rx="8" fill={shCol.color} />
              <rect x={sx + 6} y="277" width={sw - 12} height="5" rx="2.5" fill={shCol.shade} />
              <rect x={sx + sw / 2 - 4} y="278" width="8" height="3" rx="1.5" fill="#E8C266" />
            </g>
          );

        case 'high-top':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={legX} y="259" width={legW} height="22" rx="4" fill={shCol.color} />
              <circle cx={legX + legW / 2} cy="268" r="4" fill="#FFFFFF" />
              <rect x={sx} y="275" width={sw} height="18" rx="8" fill={shCol.color} />
              <rect x={sx} y="288" width={sw} height="5" rx="2.5" fill="#FFFFFF" />
            </g>
          );

        case 'formales':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <path
                d={`M ${sx} 285 C ${sx} 276, ${sx + sw} 276, ${sx + sw} 285 L ${sx + sw} 292 L ${sx} 292 Z`}
                fill={shCol.color}
              />
              <ellipse cx={sx + sw * 0.4} cy="281" rx="6" ry="2" fill="#FFFFFF" opacity="0.28" />
              <rect x={sx} y="290" width={sw} height="3" rx="1.5" fill="#12151A" />
            </g>
          );

        case 'baletas':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx + 1} y="276" width={sw - 2} height="16" rx="8" fill={shCol.color} />
              <ellipse cx={sx + sw / 2} cy="278" rx={sw * 0.28} ry="4.5" fill={skin.color} />
              <circle cx={sx + sw / 2} cy="283" r="2.6" fill="#F2E4C8" />
            </g>
          );

        case 'plataformas':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx} y="273" width={sw} height="13" rx="6" fill={shCol.color} />
              <rect x={sx - 1} y="284" width={sw + 2} height="10" rx="3.5" fill="#F2F5F8" />
              <line x1={sx} y1="289" x2={sx + sw} y2="289" stroke="#CBD5E1" strokeWidth="1.5" />
            </g>
          );

        case 'bicolores':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx} y="274" width={sw} height="19" rx="9" fill={shCol.color} />
              <rect x={isLeft ? sx : sx + sw * 0.48} y="274" width={sw * 0.52} height="15" rx="7" fill="#F2F5F8" />
              <rect x={sx} y="288.5" width={sw} height="4.5" rx="2.5" fill="#25B8B0" />
            </g>
          );

        case 'botas-altas':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={legX - 1} y="246" width={legW + 2} height="34" rx="4" fill={shCol.color} />
              <rect x={legX - 1} y="253" width={legW + 2} height="4" fill={shCol.shade} />
              <rect x={legX + legW * 0.6} y="252" width="5" height="6" rx="1" fill="#E8C266" />
              <rect x={sx} y="275" width={sw} height="18" rx="8" fill={shCol.color} />
            </g>
          );

        case 'zuecos':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx - 1} y="274" width={sw + 2} height="19" rx="9.5" fill={shCol.color} />
              <circle cx={sx + 10} cy="280" r="1.8" fill={shCol.shade} />
              <circle cx={sx + 16} cy="280" r="1.8" fill={shCol.shade} />
              <circle cx={sx + 13} cy="284" r="1.8" fill={shCol.shade} />
              <path d={`M ${sx + sw - 12} 275 Q ${sx + sw - 4} 282 ${sx + sw - 10} 290`} stroke={shCol.shade} strokeWidth="3" fill="none" />
            </g>
          );

        case 'pantuflas':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx} y="275" width={sw} height="18" rx="9" fill={shCol.color} />
              <rect x={sx + 3} y="272" width={sw - 6} height="8" rx="4" fill="#F6F4EE" />
            </g>
          );

        case 'running':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx} y="274" width={sw} height="17" rx="8.5" fill={shCol.color} />
              <path d={`M ${sx - 1} 289 Q ${sx + sw / 2} 285 ${sx + sw + 1} 289 L ${sx + sw + 1} 293 L ${sx - 1} 293 Z`} fill="#FFFFFF" />
              <path d={`M ${sx + 7} 284 L ${sx + sw - 8} 278`} stroke="#25B8B0" strokeWidth="3" strokeLinecap="round" />
            </g>
          );

        case 'cordones':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx} y="274" width={sw} height="19" rx="9" fill={shCol.color} />
              <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round">
                <line x1={sx + 8} y1="277" x2={sx + sw - 8} y2="277" />
                <line x1={sx + 8} y1="281" x2={sx + sw - 8} y2="281" />
                <line x1={sx + 8} y1="285" x2={sx + sw - 8} y2="285" />
              </g>
            </g>
          );

        case 'botas-lluvia':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={legX} y="250" width={legW} height="30" rx="4" fill={shCol.color} />
              <rect x={legX - 1} y="249" width={legW + 2} height="5" rx="2" fill="#F2F5F8" />
              <rect x={sx} y="275" width={sw} height="18" rx="8" fill={shCol.color} />
              <rect x={sx} y="288" width={sw} height="5" rx="2" fill="#1F2937" />
            </g>
          );

        case 'alpargatas':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <rect x={sx} y="275" width={sw} height="13" rx="6.5" fill={shCol.color} />
              <rect x={sx} y="286" width={sw} height="7" rx="3.5" fill="#D9B982" />
              <line x1={sx + 3} y1="289.5" x2={sx + sw - 3} y2="289.5" stroke="#B08D55" strokeWidth="1.5" strokeDasharray="3 2" />
            </g>
          );

        case 'tacon-bajo':
          return (
            <g key={isLeft ? 'sl' : 'sr'}>
              <path d={`M ${sx + 2} 284 Q ${sx + sw / 2} 274 ${sx + sw - 2} 284 L ${sx + sw - 2} 290 L ${sx + 2} 290 Z`} fill={shCol.color} />
              <rect x={isLeft ? sx + sw - 10 : sx + 3} y="287" width="7" height="7" rx="1.5" fill={shCol.shade} />
            </g>
          );

        default:
          // zapatos-simples
          return (
            <rect key={isLeft ? 'sl' : 'sr'} x={sx} y="274" width={sw} height="19" rx="9.5" fill={shCol.color} />
          );
      }
    };

    return (
      <g>
        {renderOneShoe(true)}
        {renderOneShoe(false)}
      </g>
    );
  };

  /* ============================================================
     20 PANTALONES Y FALDAS (CADA UNO DISTINTIVO)
  ============================================================ */
  const renderLowerClothing = () => {
    if (isWheelchair) {
      return (
        <g>
          <rect x="91" y="224" width="24" height="44" rx="10" fill={pCol.color} />
          <rect x="125" y="224" width="24" height="44" rx="10" fill={pCol.color} />
        </g>
      );
    }

    if (isDressFull) {
      const longHem = ['vestido-largo', 'noche', 'abrigo-largo', 'kimono'].includes(cfg.fullOutfit) ? 278 : 260;
      const flare = cfg.fullOutfit === 'vestido-verano' || cfg.fullOutfit === 'vestido-largo' ? 16 : 11;
      return (
        <g>
          <path
            d={`M ${120 - body.hipW - 2} 218 L ${120 + body.hipW + 2} 218 L ${120 + body.hipW + flare} ${longHem} Q 120 ${longHem + 6} ${120 - body.hipW - flare} ${longHem} Z`}
            fill={fullCol.color}
          />
          {cfg.fullOutfit === 'noche' && (
            <line x1={120 - body.hipW - 6} y1={longHem - 8} x2={120 + body.hipW + 6} y2={longHem - 8} stroke="#F2C86B" strokeWidth="3" />
          )}
          {cfg.fullOutfit === 'vestido-verano' && (
            <path d={`M ${120 - body.hipW - 10} ${longHem - 4} Q 120 ${longHem + 4} ${120 + body.hipW + 10} ${longHem - 4}`} stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.7" />
          )}
        </g>
      );
    }

    if (isSkirt) {
      const hemY = cfg.pants === 'falda-larga' ? 276 : cfg.pants === 'falda-lapiz' ? 264 : 254;
      const flare =
        cfg.pants === 'falda-lapiz'
          ? 1
          : cfg.pants === 'falda-a' || cfg.pants === 'falda-plisada'
          ? 14
          : 7;
      return (
        <g>
          <path
            d={`M ${120 - body.hipW} 218 L ${120 + body.hipW} 218 L ${120 + body.hipW + flare} ${hemY} Q 120 ${hemY + 4} ${120 - body.hipW - flare} ${hemY} Z`}
            fill={pCol.color}
          />
          {cfg.pants === 'falda-plisada' && (
            <g stroke={pCol.shade} strokeWidth="2.2">
              <line x1="106" y1="220" x2="100" y2={hemY} />
              <line x1="120" y1="220" x2="120" y2={hemY} />
              <line x1="134" y1="220" x2="140" y2={hemY} />
            </g>
          )}
          {cfg.pants === 'falda-lapiz' && (
            <line x1="120" y1={hemY - 12} x2="120" y2={hemY + 1} stroke={skin.color} strokeWidth="3" />
          )}
          {cfg.pants === 'falda-a' && (
            <rect x={120 - body.hipW} y="218" width={body.hipW * 2} height="6" fill={pCol.shade} />
          )}
          {cfg.pants === 'falda-pantalon' && (
            <path d={`M ${120 - body.hipW} 222 L 136 254`} stroke={pCol.shade} strokeWidth="2.5" />
          )}
          {cfg.pants === 'falda-larga' && (
            <path d={`M ${120 - body.hipW - 4} 268 Q 120 274 ${120 + body.hipW + 4} 268`} stroke={pCol.shade} strokeWidth="2" fill="none" />
          )}
        </g>
      );
    }

    if (
      isShortPants ||
      cfg.fullOutfit === 'overol-corto' ||
      cfg.fullOutfit === 'playero' ||
      cfg.fullOutfit === 'deportivo'
    ) {
      const shortH = cfg.pants === 'bermudas' ? 32 : 24;
      return (
        <g>
          <rect x={120 - body.hipW} y="220" width={body.hipW * 2} height="16" fill={pCol.color} />
          <rect x={120 - body.hipW} y="226" width={body.hipW - 3} height={shortH} rx="4" fill={pCol.color} />
          <rect x={120 + 3} y="226" width={body.hipW - 3} height={shortH} rx="4" fill={pCol.color} />
          {(cfg.pants === 'shorts-deportivos' || cfg.fullOutfit === 'deportivo') && (
            <g stroke="#FFFFFF" strokeWidth="2.6" opacity="0.85">
              <line x1={120 - body.hipW + 3} y1="224" x2={120 - body.hipW + 3} y2={226 + shortH - 2} />
              <line x1={120 + body.hipW - 3} y1="224" x2={120 + body.hipW - 3} y2={226 + shortH - 2} />
            </g>
          )}
          {cfg.pants === 'bermudas' && (
            <g fill={pCol.shade}>
              <rect x={120 - body.hipW} y={226 + shortH - 5} width={body.hipW - 3} height="5" rx="2" />
              <rect x={120 + 3} y={226 + shortH - 5} width={body.hipW - 3} height="5" rx="2" />
            </g>
          )}
        </g>
      );
    }

    // Pantalones largos
    const pStyle = hasFull ? 'pantalon-simple' : cfg.pants;
    const isWide = pStyle === 'wide-leg';
    const isSlim = pStyle === 'leggings';
    const legExtra = isWide ? 4 : isSlim ? -3 : 0;

    return (
      <g>
        <rect x={120 - body.hipW} y="220" width={body.hipW * 2} height="22" fill={pCol.color} />
        {!leftLegPros && (
          <rect
            x={120 - body.hipW - legExtra}
            y="232"
            width={body.hipW - 3.5 + legExtra}
            height="48"
            rx={isSlim ? 6 : 3}
            fill={pCol.color}
          />
        )}
        {!rightLegPros && (
          <rect
            x={120 + 3.5}
            y="232"
            width={body.hipW - 3.5 + legExtra}
            height="48"
            rx={isSlim ? 6 : 3}
            fill={pCol.color}
          />
        )}

        {/* Distintivos únicos por tipo de pantalón */}
        {pStyle === 'jeans' && (
          <g stroke="#E2C078" strokeWidth="1.5" fill="none" opacity="0.85">
            <path d={`M ${120 - body.hipW + 2} 226 Q ${120 - body.hipW + 10} 234 ${120 - body.hipW + 14} 224`} />
            <path d={`M ${120 + body.hipW - 2} 226 Q ${120 + body.hipW - 10} 234 ${120 + body.hipW - 14} 224`} />
            <line x1="120" y1="222" x2="120" y2="234" />
          </g>
        )}
        {pStyle === 'leggings' && (
          <rect x={120 - body.hipW} y="220" width={body.hipW * 2} height="6" fill={pCol.shade} />
        )}
        {pStyle === 'formal' && (
          <g>
            <rect x={120 - body.hipW} y="220" width={body.hipW * 2} height="5.5" fill="#23272E" />
            <rect x="115" y="220" width="10" height="5.5" rx="1" fill="#E8C266" />
            {!leftLegPros && <line x1={120 - body.hipW / 2 - 1} y1="234" x2={120 - body.hipW / 2 - 1} y2="276" stroke={pCol.shade} strokeWidth="1.6" />}
            {!rightLegPros && <line x1={120 + body.hipW / 2 + 1} y1="234" x2={120 + body.hipW / 2 + 1} y2="276" stroke={pCol.shade} strokeWidth="1.6" />}
          </g>
        )}
        {pStyle === 'cargo' && (
          <g fill={pCol.shade}>
            {!leftLegPros && <rect x={120 - body.hipW - 2} y="246" width="10" height="14" rx="2" />}
            {!rightLegPros && <rect x={120 + body.hipW - 8} y="246" width="10" height="14" rx="2" />}
          </g>
        )}
        {pStyle === 'doblez' && (
          <g fill="#E6ECF2" opacity="0.85">
            {!leftLegPros && <rect x={120 - body.hipW} y="272" width={body.hipW - 3.5} height="6.5" rx="2" />}
            {!rightLegPros && <rect x={120 + 3.5} y="272" width={body.hipW - 3.5} height="6.5" rx="2" />}
          </g>
        )}
        {(pStyle === 'joggers' || cfg.fullOutfit === 'tracksuit' || cfg.fullOutfit === 'urbano') && (
          <g>
            <line x1="117" y1="222" x2="117" y2="232" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="123" y1="222" x2="123" y2="232" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            {!leftLegPros && <rect x={120 - body.hipW + 2} y="273" width={body.hipW - 7} height="7" rx="3" fill={pCol.shade} />}
            {!rightLegPros && <rect x={120 + 5} y="273" width={body.hipW - 7} height="7" rx="3" fill={pCol.shade} />}
          </g>
        )}
        {pStyle === 'jeans-rotos' && (
          <g fill={skin.color}>
            {!leftLegPros && <rect x={120 - body.hipW + 4} y="252" width="13" height="6" rx="2" />}
            {!rightLegPros && <rect x={120 + 7} y="256" width="13" height="5" rx="2" />}
          </g>
        )}
        {(pStyle === 'rayas' || cfg.fullOutfit === 'tracksuit') && (
          <g stroke="#FFFFFF" strokeWidth="2" opacity="0.55">
            {!leftLegPros && <line x1={120 - body.hipW + 4} y1="224" x2={120 - body.hipW + 4} y2="278" />}
            {!rightLegPros && <line x1={120 + body.hipW - 4} y1="224" x2={120 + body.hipW - 4} y2="278" />}
          </g>
        )}
      </g>
    );
  };

  /* ============================================================
     20 CAMISAS Y 20 CONJUNTOS COMPLETOS (CADA UNO DISTINTIVO)
  ============================================================ */
  const renderUpperClothing = () => {
    const style = hasFull ? cfg.fullOutfit : cfg.shirt;
    const w = body.torsoW + 3;

    // Prendas abiertas sobre camiseta blanca
    if (
      ['chaqueta', 'blazer', 'chaqueta-jean', 'cardigan', 'traje-ejecutivo', 'traje-corbata', 'abrigo-largo'].includes(style)
    ) {
      return (
        <g>
          <rect x={120 - w + 4} y="160" width={(w - 4) * 2} height="64" rx="6" fill="#FFFFFF" />
          <path
            d={`M ${120 - w - 1} 166 C ${120 - w + 1} 159, 100 157, 109 158 L 109 228 Q ${120 - w + 4} 232 ${120 - w - 2} 225 Z`}
            fill={sCol.color}
          />
          <path
            d={`M ${120 + w + 1} 166 C ${120 + w - 1} 159, 140 157, 131 158 L 131 228 Q ${120 + w - 4} 232 ${120 + w + 2} 225 Z`}
            fill={sCol.color}
          />
          {style !== 'cardigan' && (
            <>
              <polygon points="109,158 96,173 109,190" fill={sCol.shade} />
              <polygon points="131,158 144,173 131,190" fill={sCol.shade} />
            </>
          )}
          {style === 'chaqueta' && (
            <>
              <line x1={120 - w + 6} y1="216" x2="103" y2="207" stroke={sCol.shade} strokeWidth="3.2" strokeLinecap="round" />
              <line x1={120 + w - 6} y1="216" x2="137" y2="207" stroke={sCol.shade} strokeWidth="3.2" strokeLinecap="round" />
            </>
          )}
          {style === 'blazer' && (
            <>
              <rect x="133" y="184" width="11" height="4" rx="1" fill="#F2F5F8" />
              <circle cx="114" cy="204" r="2.6" fill="#E8C266" />
            </>
          )}
          {style === 'chaqueta-jean' && (
            <g stroke="#E2C078" strokeWidth="1.4" fill="none">
              <rect x="96" y="182" width="10" height="10" rx="1.5" />
              <rect x="134" y="182" width="10" height="10" rx="1.5" />
              <line x1="101" y1="194" x2="101" y2="224" />
              <line x1="139" y1="194" x2="139" y2="224" />
            </g>
          )}
          {style === 'cardigan' && (
            <g fill="#E8DFCE">
              <circle cx="105" cy="184" r="2.6" />
              <circle cx="105" cy="198" r="2.6" />
              <circle cx="105" cy="212" r="2.6" />
            </g>
          )}
          {style === 'traje-corbata' && (
            <polygon points="117,168 123,168 125,210 120,218 115,210" fill="#C94444" />
          )}
          {style === 'abrigo-largo' && (
            <g fill="#E8C266">
              <circle cx="104" cy="194" r="2.8" />
              <circle cx="136" cy="194" r="2.8" />
              <circle cx="104" cy="210" r="2.8" />
              <circle cx="136" cy="210" r="2.8" />
            </g>
          )}
        </g>
      );
    }

    const isCrop = style === 'crop-top' || style === 'top-deportivo';
    const isLongTop = style === 'tunica';
    const topH = isCrop ? 50 : isLongTop ? 78 : 68;

    return (
      <g>
        {isCrop && (
          <rect x={120 - w + 4} y="206" width={(w - 4) * 2} height="16" fill={skin.color} />
        )}
        <rect x={120 - w} y="159" width={w * 2} height={topH} rx="11" fill={sCol.color} />

        {/* Distintivos por cada prenda superior */}
        {(style === 'hoodie' || style === 'urbano' || style === 'tracksuit' || style === 'danibridge') && (
          <g>
            <path d="M 103 160 Q 120 175 137 160" stroke={sCol.shade} strokeWidth="6" strokeLinecap="round" />
            <line x1="112" y1="170" x2="112" y2="194" stroke="#F4F8FC" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="128" y1="170" x2="128" y2="194" stroke="#F4F8FC" strokeWidth="2.6" strokeLinecap="round" />
            <rect x={120 - w * 0.65} y="200" width={w * 1.3} height="19" rx="8" fill={sCol.shade} opacity="0.55" />
          </g>
        )}

        {style === 'sueter' && (
          <g>
            <path d="M 102 160 Q 120 172 138 160" stroke={sCol.shade} strokeWidth="6" strokeLinecap="round" />
            <polygon points="104,188 112,178 120,188 112,198" fill="#FFFFFF" opacity="0.24" />
            <polygon points="120,188 128,178 136,188 128,198" fill="#FFFFFF" opacity="0.24" />
            <rect x={120 - w} y="218" width={w * 2} height="8" rx="4" fill={sCol.shade} />
          </g>
        )}

        {style === 'camisa-formal' && (
          <g>
            <polygon points="105,159 120,174 111,179 99,164" fill="#F4F8FC" />
            <polygon points="135,159 120,174 129,179 141,164" fill="#F4F8FC" />
            <line x1="120" y1="174" x2="120" y2="224" stroke={sCol.shade} strokeWidth="2.2" />
            <circle cx="120" cy="186" r="2.2" fill="#F4F8FC" />
            <circle cx="120" cy="200" r="2.2" fill="#F4F8FC" />
            <circle cx="120" cy="214" r="2.2" fill="#F4F8FC" />
          </g>
        )}

        {style === 'polo' && (
          <g>
            <polygon points="104,159 120,172 110,177 98,164" fill={sCol.shade} />
            <polygon points="136,159 120,172 130,177 142,164" fill={sCol.shade} />
            <rect x="116" y="170" width="8" height="22" rx="3" fill={sCol.shade} />
            <circle cx="120" cy="178" r="2" fill="#FFFFFF" />
            <circle cx="120" cy="186" r="2" fill="#FFFFFF" />
          </g>
        )}

        {style === 'cuello-tortuga' && (
          <g>
            <rect x="103" y="150" width="34" height="16" rx="6" fill={sCol.shade} />
            <line x1="106" y1="158" x2="134" y2="158" stroke={sCol.color} strokeWidth="2" />
          </g>
        )}

        {(style === 'varsity' || style === 'universitario') && (
          <g>
            <line x1="120" y1="164" x2="120" y2="225" stroke="#F4F8FC" strokeWidth="3.2" />
            <circle cx="105" cy="184" r="6.5" fill="#F29F38" />
            <rect x={120 - w} y="218" width={w * 2} height="7" rx="3" fill="#F4F8FC" />
          </g>
        )}

        {style === 'blusa-v' && (
          <path d="M 105 159 L 120 184 L 135 159 Z" fill={skin.color} />
        )}

        {style === 'top-deportivo' && (
          <g>
            <path d="M 106 159 Q 120 174 134 159 Z" fill={skin.color} />
            <rect x={120 - w} y="200" width={w * 2} height="9" rx="3" fill="#FFFFFF" opacity="0.85" />
          </g>
        )}

        {style === 'rayas' && (
          <g stroke="#FFFFFF" strokeWidth="4.2" opacity="0.78">
            <line x1={120 - w + 2} y1="176" x2={120 + w - 2} y2="176" />
            <line x1={120 - w + 2} y1="192" x2={120 + w - 2} y2="192" />
            <line x1={120 - w + 2} y1="208" x2={120 + w - 2} y2="208" />
          </g>
        )}

        {style === 'chaleco' && (
          <g>
            <path d="M 104 159 L 120 190 L 136 159 Z" fill="#FFFFFF" />
            <polygon points="104,159 116,174 108,178 99,164" fill="#E6EEF5" />
            <polygon points="136,159 124,174 132,178 141,164" fill="#E6EEF5" />
          </g>
        )}

        {style === 'zip-hoodie' && (
          <g>
            <line x1="120" y1="160" x2="120" y2="226" stroke="#E2E8F0" strokeWidth="3.2" />
            <rect x="117" y="172" width="6" height="6" rx="1.5" fill="#F29F38" />
            <rect x={120 - w + 6} y="202" width={w - 11} height="16" rx="4" fill={sCol.shade} opacity="0.55" />
            <rect x="125" y="202" width={w - 11} height="16" rx="4" fill={sCol.shade} opacity="0.55" />
          </g>
        )}

        {style === 'raglan' && (
          <g>
            <path d={`M ${120 - w} 162 L ${120 - w + 14} 160 L ${120 - w} 188 Z`} fill="#F2F5F8" />
            <path d={`M ${120 + w} 162 L ${120 + w - 14} 160 L ${120 + w} 188 Z`} fill="#F2F5F8" />
          </g>
        )}

        {style === 'manga-corta' && (
          <g>
            <line x1="120" y1="162" x2="120" y2="225" stroke={sCol.shade} strokeWidth="2.4" />
            <rect x="128" y="182" width="12" height="12" rx="2" fill={sCol.shade} opacity="0.65" />
          </g>
        )}

        {style === 'tunica' && (
          <g>
            <path d="M 114 159 L 120 180 L 126 159 Z" fill={skin.color} />
            <rect x={120 - w} y="226" width={w * 2} height="6" fill="#F2C86B" opacity="0.85" />
          </g>
        )}

        {(style === 'overol-largo' || style === 'overol-corto' || cfg.pants === 'tirantes') && (
          <g>
            <rect x={120 - w + 2} y="160" width={(w - 2) * 2} height="34" rx="8" fill="#F2F5F8" />
            <rect x={120 - w + 8} y="160" width="9" height="44" rx="3" fill={sCol.color} />
            <rect x={120 + w - 17} y="160" width="9" height="44" rx="3" fill={sCol.color} />
            <rect x={120 - w + 6} y="186" width={(w - 6) * 2} height="40" rx="4" fill={sCol.color} />
            <circle cx={120 - w + 12.5} cy="192" r="2.8" fill="#F2B84B" />
            <circle cx={120 + w - 12.5} cy="192" r="2.8" fill="#F2B84B" />
          </g>
        )}

        {style === 'jumpsuit' && (
          <rect x={120 - w} y="210" width={w * 2} height="8" fill={sCol.shade} />
        )}

        {style === 'deportivo' && (
          <text x="120" y="200" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" fontFamily="Inter, sans-serif">
            10
          </text>
        )}

        {style === 'kimono' && (
          <g>
            <path d="M 102 160 L 126 196" stroke={sCol.shade} strokeWidth="6" />
            <rect x={120 - w} y="198" width={w * 2} height="10" fill="#F29F38" />
          </g>
        )}

        {style === 'pijama' && (
          <g fill="#FFFFFF" opacity="0.7">
            <circle cx="104" cy="182" r="3.2" />
            <circle cx="134" cy="188" r="3.2" />
            <circle cx="114" cy="206" r="3.2" />
            <circle cx="130" cy="212" r="2.6" />
          </g>
        )}

        {style === 'playero' && (
          <g fill="#F8E7A2" opacity="0.85">
            <circle cx="106" cy="184" r="4.5" />
            <circle cx="134" cy="198" r="4.5" />
            <circle cx="114" cy="210" r="3.5" />
          </g>
        )}

        {style === 'creativo' && (
          <g>
            <rect x={120 - w + 7} y="176" width={(w - 7) * 2} height="50" rx="5" fill="#E8DFCE" />
            <rect x="110" y="196" width="20" height="14" rx="3" fill="#C9B99B" />
          </g>
        )}

        {(style === 'vestido-casual' || style === 'vestido-largo' || style === 'vestido-verano' || style === 'vestido-camisero' || style === 'noche') && (
          <g>
            <rect x={120 - w} y="212" width={w * 2} height="6" fill={sCol.shade} />
            {style === 'vestido-verano' && (
              <path d="M 104 159 Q 120 176 136 159 Z" fill={skin.color} />
            )}
            {style === 'vestido-camisero' && (
              <g fill="#FFFFFF">
                <circle cx="120" cy="178" r="2.2" />
                <circle cx="120" cy="192" r="2.2" />
                <circle cx="120" cy="206" r="2.2" />
              </g>
            )}
          </g>
        )}
      </g>
    );
  };

  const renderCrutch = (side) => {
    const isLeft = side === 'left';
    // Muleta pegada al brazo/axila según la complexión (body.torsoW)
    const cx = isLeft ? 120 - body.torsoW - 18 : 120 + body.torsoW + 18;
    const animClass = isWalking
      ? isLeft
        ? 'db-crutch-walk-l'
        : 'db-crutch-walk-r'
      : '';
    return (
      <g
        key={`crutch-${side}`}
        className={animClass}
        style={{ transformOrigin: `${cx}px 180px` }}
      >
        {/* Soporte axilar acolchado */}
        <rect x={cx - 10} y="176" width="20" height="7" rx="3.5" fill="#475569" />
        {/* Doble tubo metálico superior */}
        <line x1={cx - 6} y1="183" x2={cx - 2.5} y2="254" stroke="#94A3B8" strokeWidth="3.2" strokeLinecap="round" />
        <line x1={cx + 6} y1="183" x2={cx + 2.5} y2="254" stroke="#CBD5E1" strokeWidth="3.2" strokeLinecap="round" />
        {/* Empuñadura a la altura de la mano */}
        <rect x={cx - 7} y="226" width="14" height="6" rx="3" fill="#334155" />
        {/* Tubo inferior único */}
        <line x1={cx} y1="252" x2={cx} y2="291" stroke="#94A3B8" strokeWidth="4.2" strokeLinecap="round" />
        {/* Taco de goma antideslizante */}
        <rect x={cx - 4.5} y="288" width="9" height="5.5" rx="2" fill="#1E293B" />
      </g>
    );
  };

  return (
    <g>
      {!isWheelchair && (
        <g className={isWalking ? 'db-walk-legs' : ''}>
          {renderLeg(true)}
          {renderLeg(false)}
        </g>
      )}
      <g className={isWalking && !isWheelchair ? 'db-walk-lower' : ''}>
        {renderLowerClothing()}
        {renderShoes()}
      </g>
      {renderUpperClothing()}

      {hasLeftCrutch && renderCrutch('left')}
      {hasRightCrutch && renderCrutch('right')}
    </g>
  );
}
