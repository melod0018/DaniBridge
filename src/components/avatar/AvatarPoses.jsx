import React from 'react';

/**
 * Renderiza las 27 poses expresivas (7 rápidas + 20 adicionales).
 * Las prótesis de brazo SIEMPRE salen DEBAJO de la manga de la ropa (manga corta o larga),
 * nunca reemplazando la manga del hombro.
 */
export function AvatarPoses({
  pose,
  body,
  skin,
  sleeveColor,
  isShortSleeve,
  prostheses,
  vitiligo,
  isWalking = false,
  mobility = 'de-pie',
}) {
  const leftPros = Boolean(prostheses?.leftArm);
  const rightPros = Boolean(prostheses?.rightArm);

  // En manga corta: el antebrazo es piel (o prótesis gris #3B4654 si tiene prótesis)
  // En manga larga: toda la manga es sleeveColor y la prótesis se ve en la muñeca/mano
  const leftLowerCol = leftPros ? '#3B4654' : isShortSleeve ? skin.color : sleeveColor;
  const rightLowerCol = rightPros ? '#3B4654' : isShortSleeve ? skin.color : sleeveColor;
  const leftHandCol = leftPros ? '#25B8B0' : skin.color;
  const rightHandCol = rightPros ? '#25B8B0' : skin.color;
  const showHandVit = vitiligo === 'rostro-manos' || vitiligo === 'amplio';

  const lx0 = 120 - body.torsoW;
  const rx0 = 120 + body.torsoW;
  const sw = body.sleeveW;

  /**
   * Dibuja un brazo en pose con manga superior siempre en `sleeveColor`
   * y antebrazo/prótesis emergiendo limpiamente debajo de la manga.
   */
  const renderLimb = (dFull, dUpperSleeve, isLeft, handX, handY) => {
    const lowerCol = isLeft ? leftLowerCol : rightLowerCol;
    const isPros = isLeft ? leftPros : rightPros;
    return (
      <g>
        {/* Antebrazo / prótesis estrictamente más delgado que la manga para no sobresalir jamás */}
        <path
          d={dFull}
          stroke={lowerCol}
          strokeWidth={isPros && isShortSleeve ? sw - 4.5 : sw - 3}
          strokeLinecap="round"
        />
        {/* Manga de la ropa encima (siempre cubre por completo el brazo superior) */}
        <path
          d={isShortSleeve ? dUpperSleeve : dFull}
          stroke={sleeveColor}
          strokeWidth={sw + 2}
          strokeLinecap="round"
        />
        {isPros && typeof handX === 'number' && typeof handY === 'number' && (
          <circle cx={handX} cy={handY} r="10.2" fill="#3B4654" />
        )}
      </g>
    );
  };

  const LeftRelaxed = () => (
    <g>
      {/* Antebrazo nace DENTRO de la manga (y=192) para nunca sobresalir arriba */}
      <line
        x1={lx0 - 9}
        y1="192"
        x2={lx0 - 18}
        y2="226"
        stroke={leftLowerCol}
        strokeWidth={leftPros && isShortSleeve ? sw - 4 : sw - 2.5}
        strokeLinecap="round"
      />
      {leftPros && <rect x={lx0 - 25} y="217" width="14" height="7" rx="3" fill="#3B4654" />}
      <rect x={lx0 - 29} y="222" width="21" height="24" rx="10.5" fill={leftHandCol} />
      {showHandVit && !leftPros && <circle cx={lx0 - 18} cy="234" r="5" fill="#FFF2E8" opacity="0.6" />}
      {/* Manga con hombro redondeado que envuelve 100% el brazo */}
      {isShortSleeve ? (
        <path
          d={`M ${lx0 + 4} 161 Q ${lx0 - 6} 160 ${lx0 - 11} 170 L ${lx0 - 20} 198 L ${lx0 - 1} 202 L ${lx0 + 9} 172 Z`}
          fill={sleeveColor}
        />
      ) : (
        <path
          d={`M ${lx0 + 4} 161 Q ${lx0 - 6} 160 ${lx0 - 11} 170 L ${lx0 - 28} 222 L ${lx0 - 7} 227 L ${lx0 + 9} 172 Z`}
          fill={sleeveColor}
        />
      )}
    </g>
  );

  const RightRelaxed = () => (
    <g>
      <line
        x1={rx0 + 9}
        y1="192"
        x2={rx0 + 18}
        y2="226"
        stroke={rightLowerCol}
        strokeWidth={rightPros && isShortSleeve ? sw - 4 : sw - 2.5}
        strokeLinecap="round"
      />
      {rightPros && <rect x={rx0 + 11} y="217" width="14" height="7" rx="3" fill="#3B4654" />}
      <rect x={rx0 + 8} y="222" width="21" height="24" rx="10.5" fill={rightHandCol} />
      {showHandVit && !rightPros && <circle cx={rx0 + 18} cy="234" r="5" fill="#FFF2E8" opacity="0.6" />}
      {isShortSleeve ? (
        <path
          d={`M ${rx0 - 4} 161 Q ${rx0 + 6} 160 ${rx0 + 11} 170 L ${rx0 + 20} 198 L ${rx0 + 1} 202 L ${rx0 - 9} 172 Z`}
          fill={sleeveColor}
        />
      ) : (
        <path
          d={`M ${rx0 - 4} 161 Q ${rx0 + 6} 160 ${rx0 + 11} 170 L ${rx0 + 28} 222 L ${rx0 + 7} 227 L ${rx0 - 9} 172 Z`}
          fill={sleeveColor}
        />
      )}
    </g>
  );

  // Modo caminata / desplazamiento en el mapa (según movilidad: de pie, muleta izq/der/ambas, silla de ruedas)
  if (isWalking) {
    if (mobility === 'silla-ruedas') {
      // Manos sobre los aros de las ruedas laterales empujando hacia adelante en ciclo continuo
      return (
        <g>
          <g className="db-wc-push-l" style={{ transformOrigin: `${lx0}px 172px` }}>
            {renderLimb(`M ${lx0} 170 Q ${lx0 - 18} 204 62 234`, `M ${lx0} 170 L ${lx0 - 10} 192`, true, 62, 234)}
            <circle cx="62" cy="234" r="9.5" fill={leftHandCol} />
          </g>
          <g className="db-wc-push-r" style={{ transformOrigin: `${rx0}px 172px` }}>
            {renderLimb(`M ${rx0} 170 Q ${rx0 + 18} 204 178 234`, `M ${rx0} 170 L ${rx0 + 10} 192`, false, 178, 234)}
            <circle cx="178" cy="234" r="9.5" fill={rightHandCol} />
          </g>
        </g>
      );
    }

    const hasLeftCrutch = mobility === 'muleta-izq' || mobility === 'muletas-ambas';
    const hasRightCrutch = mobility === 'muleta-der' || mobility === 'muletas-ambas' || mobility === 'baston';

    return (
      <g>
        <g
          className={hasLeftCrutch ? 'db-crutch-walk-l' : 'db-walk-arm-l'}
          style={{ transformOrigin: `${lx0}px 172px` }}
        >
          <LeftRelaxed />
        </g>
        <g
          className={hasRightCrutch ? 'db-crutch-walk-r' : 'db-walk-arm-r'}
          style={{ transformOrigin: `${rx0}px 172px` }}
        >
          <RightRelaxed />
        </g>
      </g>
    );
  }

  switch (pose) {
    case 'sonriendo':
      return (
        <g>
          <LeftRelaxed />
          <RightRelaxed />
        </g>
      );

    case 'corazon':
      return (
        <g>
          {renderLimb(`M ${lx0} 170 Q ${lx0 - 16} 198 105 192`, `M ${lx0} 170 L ${lx0 - 8} 186`, true, 107, 192)}
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 16} 198 135 192`, `M ${rx0} 170 L ${rx0 + 8} 186`, false, 133, 192)}
          <circle cx="107" cy="192" r="9.5" fill={leftHandCol} />
          <circle cx="133" cy="192" r="9.5" fill={rightHandCol} />
          <path d="M 120 208 C 120 208, 105 197, 105 188 C 105 182, 111 178, 116 182 L 120 186 L 124 182 C 129 178, 135 182, 135 188 C 135 197, 120 208, 120 208 Z" fill="#F25C66" />
        </g>
      );

    case 'saludando':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 24} 164 ${rx0 + 30} 136`, `M ${rx0} 170 L ${rx0 + 16} 162`, false, rx0 + 31, 130)}
          <circle cx={rx0 + 31} cy="130" r="10.5" fill={rightHandCol} />
          <path d={`M ${rx0 + 44} 120 Q ${rx0 + 50} 130 ${rx0 + 44} 140`} stroke="#F29F38" strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'pulgar-arriba':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 22} 188 ${rx0 + 24} 170`, `M ${rx0} 170 L ${rx0 + 12} 178`, false, rx0 + 22, 168)}
          <rect x={rx0 + 15} y="160" width="16" height="15" rx="6" fill={rightHandCol} />
          <rect x={rx0 + 17} y="147" width="6.5" height="15" rx="3.2" fill={rightHandCol} />
        </g>
      );

    case 'paz':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 22} 176 ${rx0 + 24} 150`, `M ${rx0} 170 L ${rx0 + 14} 168`, false, rx0 + 24, 146)}
          <circle cx={rx0 + 24} cy="146" r="9.5" fill={rightHandCol} />
          <line x1={rx0 + 20} y1="142" x2={rx0 + 15} y2="126" stroke={rightHandCol} strokeWidth="5" strokeLinecap="round" />
          <line x1={rx0 + 28} y1="142" x2={rx0 + 33} y2="126" stroke={rightHandCol} strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'celebrando':
      return (
        <g>
          {renderLimb(`M ${lx0} 170 Q ${lx0 - 22} 154 ${lx0 - 24} 124`, `M ${lx0} 170 L ${lx0 - 14} 156`, true, lx0 - 24, 118)}
          <circle cx={lx0 - 24} cy="118" r="10" fill={leftHandCol} />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 22} 154 ${rx0 + 24} 124`, `M ${rx0} 170 L ${rx0 + 14} 156`, false, rx0 + 24, 118)}
          <circle cx={rx0 + 24} cy="118" r="10" fill={rightHandCol} />
          <circle cx="44" cy="98" r="3.5" fill="#F29F38" />
          <circle cx="196" cy="98" r="3.5" fill="#25B8B0" />
        </g>
      );

    case 'pensando':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 18} 192 136 156`, `M ${rx0} 170 L ${rx0 + 10} 182`, false, 134, 154)}
          <circle cx="134" cy="154" r="9.5" fill={rightHandCol} />
        </g>
      );

    case 'brazos-cruzados':
      return (
        <g>
          {renderLimb(`M ${lx0} 172 Q ${lx0 - 10} 196 132 194`, `M ${lx0} 172 L ${lx0 - 4} 188`, true, 136, 194)}
          {renderLimb(`M ${rx0} 172 Q ${rx0 + 10} 196 108 198`, `M ${rx0} 172 L ${rx0 + 4} 188`, false, 104, 198)}
          <circle cx="104" cy="198" r="8" fill={rightHandCol} />
          <circle cx="136" cy="194" r="8" fill={leftHandCol} />
        </g>
      );

    case 'cintura':
      return (
        <g>
          {renderLimb(`M ${lx0} 170 Q ${lx0 - 24} 194 ${lx0 - 2} 214`, `M ${lx0} 170 L ${lx0 - 12} 186`, true, lx0, 214)}
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 24} 194 ${rx0 + 2} 214`, `M ${rx0} 170 L ${rx0 + 12} 186`, false, rx0, 214)}
          <circle cx={lx0} cy="214" r="8.5" fill={leftHandCol} />
          <circle cx={rx0} cy="214" r="8.5" fill={rightHandCol} />
        </g>
      );

    case 'doble-pulgar':
      return (
        <g>
          {renderLimb(`M ${lx0} 170 Q ${lx0 - 22} 188 ${lx0 - 24} 170`, `M ${lx0} 170 L ${lx0 - 12} 178`, true, lx0 - 22, 168)}
          <rect x={lx0 - 31} y="160" width="16" height="15" rx="6" fill={leftHandCol} />
          <rect x={lx0 - 23} y="147" width="6.5" height="15" rx="3.2" fill={leftHandCol} />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 22} 188 ${rx0 + 24} 170`, `M ${rx0} 170 L ${rx0 + 12} 178`, false, rx0 + 22, 168)}
          <rect x={rx0 + 15} y="160" width="16" height="15" rx="6" fill={rightHandCol} />
          <rect x={rx0 + 17} y="147" width="6.5" height="15" rx="3.2" fill={rightHandCol} />
        </g>
      );

    case 'doble-paz':
      return (
        <g>
          {renderLimb(`M ${lx0} 170 Q ${lx0 - 22} 176 ${lx0 - 24} 150`, `M ${lx0} 170 L ${lx0 - 14} 168`, true, lx0 - 24, 146)}
          <circle cx={lx0 - 24} cy="146" r="9.5" fill={leftHandCol} />
          <line x1={lx0 - 20} y1="142" x2={lx0 - 15} y2="126" stroke={leftHandCol} strokeWidth="5" strokeLinecap="round" />
          <line x1={lx0 - 28} y1="142" x2={lx0 - 33} y2="126" stroke={leftHandCol} strokeWidth="5" strokeLinecap="round" />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 22} 176 ${rx0 + 24} 150`, `M ${rx0} 170 L ${rx0 + 14} 168`, false, rx0 + 24, 146)}
          <circle cx={rx0 + 24} cy="146" r="9.5" fill={rightHandCol} />
          <line x1={rx0 + 20} y1="142" x2={rx0 + 15} y2="126" stroke={rightHandCol} strokeWidth="5" strokeLinecap="round" />
          <line x1={rx0 + 28} y1="142" x2={rx0 + 33} y2="126" stroke={rightHandCol} strokeWidth="5" strokeLinecap="round" />
        </g>
      );

    case 'saludo-doble':
      return (
        <g>
          {renderLimb(`M ${lx0} 170 Q ${lx0 - 24} 164 ${lx0 - 30} 136`, `M ${lx0} 170 L ${lx0 - 16} 162`, true, lx0 - 31, 130)}
          <circle cx={lx0 - 31} cy="130" r="10.5" fill={leftHandCol} />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 24} 164 ${rx0 + 30} 136`, `M ${rx0} 170 L ${rx0 + 16} 162`, false, rx0 + 31, 130)}
          <circle cx={rx0 + 31} cy="130" r="10.5" fill={rightHandCol} />
        </g>
      );

    case 'corazon-cabeza':
      return (
        <g>
          {renderLimb(`M ${lx0} 168 C ${lx0 - 44} 130, 62 34, 112 24`, `M ${lx0} 168 L ${lx0 - 18} 150`, true, 114, 24)}
          {renderLimb(`M ${rx0} 168 C ${rx0 + 44} 130, 178 34, 128 24`, `M ${rx0} 168 L ${rx0 + 18} 150`, false, 126, 24)}
          <circle cx="114" cy="24" r="8.5" fill={leftHandCol} />
          <circle cx="126" cy="24" r="8.5" fill={rightHandCol} />
        </g>
      );

    case 'mano-pecho':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 172 Q ${rx0 + 14} 194 124 186`, `M ${rx0} 172 L ${rx0 + 8} 186`, false, 120, 186)}
          <circle cx="120" cy="186" r="9.5" fill={rightHandCol} />
        </g>
      );

    case 'hombros':
      return (
        <g>
          {renderLimb(`M ${lx0} 170 Q ${lx0 - 22} 188 ${lx0 - 26} 168`, `M ${lx0} 170 L ${lx0 - 12} 178`, true, lx0 - 28, 164)}
          <ellipse cx={lx0 - 28} cy="164" rx="11" ry="6" fill={leftHandCol} />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 22} 188 ${rx0 + 26} 168`, `M ${rx0} 170 L ${rx0 + 12} 178`, false, rx0 + 28, 164)}
          <ellipse cx={rx0 + 28} cy="164" rx="11" ry="6" fill={rightHandCol} />
        </g>
      );

    case 'aplaudiendo':
      return (
        <g>
          {renderLimb(`M ${lx0} 172 Q ${lx0 - 12} 196 112 190`, `M ${lx0} 172 L ${lx0 - 6} 186`, true, 115, 190)}
          {renderLimb(`M ${rx0} 172 Q ${rx0 + 12} 196 128 190`, `M ${rx0} 172 L ${rx0 + 6} 186`, false, 125, 190)}
          <circle cx="115" cy="190" r="9" fill={leftHandCol} />
          <circle cx="125" cy="190" r="9" fill={rightHandCol} />
          <line x1="120" y1="176" x2="120" y2="168" stroke="#F29F38" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="112" y1="178" x2="106" y2="172" stroke="#F29F38" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="128" y1="178" x2="134" y2="172" stroke="#F29F38" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'libro':
      return (
        <g>
          {renderLimb(`M ${lx0} 172 Q ${lx0 - 14} 198 104 198`, `M ${lx0} 172 L ${lx0 - 8} 188`, true, 100, 198)}
          {renderLimb(`M ${rx0} 172 Q ${rx0 + 14} 198 136 198`, `M ${rx0} 172 L ${rx0 + 8} 188`, false, 140, 198)}
          <rect x="98" y="182" width="44" height="32" rx="4" fill="#25B8B0" />
          <rect x="102" y="185" width="17" height="26" rx="2" fill="#FFFFFF" />
          <rect x="121" y="185" width="17" height="26" rx="2" fill="#F2F7FA" />
          <circle cx="100" cy="198" r="7.5" fill={leftHandCol} />
          <circle cx="140" cy="198" r="7.5" fill={rightHandCol} />
        </g>
      );

    case 'cafe':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 172 Q ${rx0 + 16} 196 ${rx0 + 14} 184`, `M ${rx0} 172 L ${rx0 + 10} 184`, false, rx0 + 14, 184)}
          <rect x={rx0 + 6} y="166" width="18" height="20" rx="4" fill="#F4F8FC" />
          <path d={`M ${rx0 + 24} 170 Q ${rx0 + 30} 176 ${rx0 + 24} 182`} stroke="#F4F8FC" strokeWidth="3" fill="none" />
          <rect x={rx0 + 8} y="172" width="14" height="6" rx="2" fill="#25B8B0" />
          <circle cx={rx0 + 14} cy="184" r="7.5" fill={rightHandCol} />
        </g>
      );

    case 'microfono':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 172 Q ${rx0 + 20} 188 ${rx0 + 16} 166`, `M ${rx0} 172 L ${rx0 + 12} 178`, false, rx0 + 16, 166)}
          <rect x={rx0 + 13} y="150" width="6" height="20" rx="3" fill="#2B3440" />
          <circle cx={rx0 + 16} cy="146" r="7.5" fill="#7D8C9C" />
          <circle cx={rx0 + 16} cy="166" r="8" fill={rightHandCol} />
        </g>
      );

    case 'saludo-militar':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 24} 148 156 100`, `M ${rx0} 170 L ${rx0 + 14} 156`, false, 152, 98)}
          <ellipse cx="152" cy="98" rx="10" ry="6" fill={rightHandCol} />
        </g>
      );

    case 'manos-atras':
      return (
        <g>
          {renderLimb(`M ${lx0} 170 Q ${lx0 - 14} 194 ${lx0 + 4} 214`, `M ${lx0} 170 L ${lx0 - 8} 188`, true)}
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 14} 194 ${rx0 - 4} 214`, `M ${rx0} 170 L ${rx0 + 8} 188`, false)}
        </g>
      );

    case 'puno-animo':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 22} 172 ${rx0 + 22} 142`, `M ${rx0} 170 L ${rx0 + 14} 164`, false, rx0 + 21, 138)}
          <rect x={rx0 + 12} y="128" width="18" height="17" rx="7" fill={rightHandCol} />
        </g>
      );

    case 'rock':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 22} 176 ${rx0 + 24} 148`, `M ${rx0} 170 L ${rx0 + 14} 166`, false, rx0 + 24, 145)}
          <circle cx={rx0 + 24} cy="145" r="9" fill={rightHandCol} />
          <line x1={rx0 + 18} y1="142" x2={rx0 + 14} y2="126" stroke={rightHandCol} strokeWidth="4.5" strokeLinecap="round" />
          <line x1={rx0 + 30} y1="142" x2={rx0 + 34} y2="126" stroke={rightHandCol} strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'abrazandose':
      return (
        <g>
          {renderLimb(`M ${lx0} 172 Q ${lx0 - 8} 194 140 184`, `M ${lx0} 172 L ${lx0 - 4} 186`, true, 144, 184)}
          {renderLimb(`M ${rx0} 172 Q ${rx0 + 8} 194 100 184`, `M ${rx0} 172 L ${rx0 + 4} 186`, false, 96, 184)}
          <circle cx="96" cy="184" r="8" fill={rightHandCol} />
          <circle cx="144" cy="184" r="8" fill={leftHandCol} />
        </g>
      );

    case 'bolsillos':
      return (
        <g>
          {renderLimb(`M ${lx0} 170 Q ${lx0 - 16} 198 ${lx0 + 6} 222`, `M ${lx0} 170 L ${lx0 - 10} 188`, true)}
          {renderLimb(`M ${rx0} 170 Q ${rx0 + 16} 198 ${rx0 - 6} 222`, `M ${rx0} 170 L ${rx0 + 10} 188`, false)}
        </g>
      );

    case 'estrella':
      return (
        <g>
          <LeftRelaxed />
          {renderLimb(`M ${rx0} 168 Q ${rx0 + 24} 150 ${rx0 + 26} 122`, `M ${rx0} 168 L ${rx0 + 14} 156`, false, rx0 + 26, 118)}
          <circle cx={rx0 + 26} cy="118" r="9.5" fill={rightHandCol} />
          <polygon points={`${rx0 + 26},92 ${rx0 + 30},101 ${rx0 + 40},102 ${rx0 + 32},108 ${rx0 + 34},118 ${rx0 + 26},113 ${rx0 + 18},118 ${rx0 + 20},108 ${rx0 + 12},102 ${rx0 + 22},101`} fill="#F2B84B" />
        </g>
      );

    case 'estirandose':
      return (
        <g>
          {renderLimb(`M ${lx0} 166 Q ${lx0 - 26} 138 ${lx0 - 16} 102`, `M ${lx0} 166 L ${lx0 - 16} 150`, true, lx0 - 16, 98)}
          <circle cx={lx0 - 16} cy="98" r="9.5" fill={leftHandCol} />
          {renderLimb(`M ${rx0} 166 Q ${rx0 + 26} 138 ${rx0 + 16} 102`, `M ${rx0} 166 L ${rx0 + 16} 150`, false, rx0 + 16, 98)}
          <circle cx={rx0 + 16} cy="98" r="9.5" fill={rightHandCol} />
        </g>
      );

    default:
      return (
        <g>
          <LeftRelaxed />
          <RightRelaxed />
        </g>
      );
  }
}
