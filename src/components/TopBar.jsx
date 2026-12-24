import React, { useState, useRef, useEffect } from 'react';
import { Dumbbell, BookOpen, User, Flame, ChevronDown, Check, Layers, Lock } from 'lucide-react';
import { DaniAvatar } from './DaniAvatar';

/**
 * Ícono de puente pequeño para la pestaña "Puente".
 */
function BridgeTabIcon() {
  return (
    <svg width="17" height="14" viewBox="0 0 22 16" fill="none" aria-hidden="true">
      <path d="M1 12H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M5 4V14M17 4V14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M2 11Q5 6 5 4Q11 11 17 4Q17 6 20 11" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

const NAV_TABS = [
  { id: 'puente', label: 'Puente', icon: BridgeTabIcon },
  { id: 'practica', label: 'Práctica', icon: Dumbbell },
  { id: 'vocabulario', label: 'Vocabulario', icon: BookOpen },
  { id: 'perfil', label: 'Mi Perfil', icon: User },
];

export function TopBar({
  activeTab,
  onSelectTab,
  levels = [],
  currentLevel,
  onSelectLevel,
  getLevelStats,
  activeCrossing,
  activeCrossingStats,
  streak,
  userName,
  avatarConfig,
}) {
  const [levelMenuOpen, setLevelMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!levelMenuOpen) return undefined;
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setLevelMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutside);
    return () => window.removeEventListener('mousedown', handleOutside);
  }, [levelMenuOpen]);

  return (
    <header className="db-topbar" data-camera-ignore="true">
      {/* Izquierda: Logo + Selector de Nivel + Menú horizontal */}
      <div className="db-topbar__left">
        <button
          type="button"
          className="db-brand"
          onClick={() => onSelectTab('puente')}
        >
          <span className="db-brand__text">DaniBridge</span>
        </button>

        {/* Selector de Nivel (Starter Kit -> A1 -> A2 -> B1 -> B2) */}
        {currentLevel && levels.length > 0 && (
          <div className="db-level-switcher" ref={dropdownRef} data-tour="top-level">
            <button
              type="button"
              className={`db-level-pill ${levelMenuOpen ? 'db-level-pill--open' : ''}`}
              onClick={() => setLevelMenuOpen((v) => !v)}
              aria-expanded={levelMenuOpen}
            >
              <span
                className="db-level-pill__dot"
                style={{ backgroundColor: currentLevel.accent || '#25B8B0' }}
              />
              <span className="db-level-pill__code">{currentLevel.code}</span>
              <ChevronDown size={14} className="db-level-pill__chev" />
            </button>

            {levelMenuOpen && (
              <div className="db-level-menu" role="menu">
                <div className="db-level-menu__header">
                  <Layers size={13} />
                  <span>Ruta de niveles DaniBridge</span>
                </div>
                {levels.map((lvl) => {
                  const stats = getLevelStats
                    ? getLevelStats(lvl.id)
                    : { completed: 0, total: lvl.crossingCount * 10, percent: 0, unlocked: true };
                  const isCurrent = lvl.id === currentLevel.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      role="menuitem"
                      className={`db-level-option ${isCurrent ? 'db-level-option--active' : ''} ${
                        !stats.unlocked ? 'db-level-option--locked' : ''
                      }`}
                      onClick={() => {
                        onSelectLevel?.(lvl.id);
                        setLevelMenuOpen(false);
                        onSelectTab('puente');
                      }}
                    >
                      <span
                        className="db-level-option__badge"
                        style={{ backgroundColor: lvl.accent || '#25B8B0' }}
                      >
                        {lvl.code === 'Starter Kit' ? 'SK' : lvl.code}
                      </span>
                      <div className="db-level-option__info">
                        <div className="db-level-option__top">
                          <strong>{lvl.label}</strong>
                          <span>
                            {lvl.crossingCount} Crossings · {stats.completed}/{stats.total}
                          </span>
                        </div>
                        <div className="db-level-option__bar">
                          <div
                            className="db-level-option__fill"
                            style={{
                              width: `${stats.percent}%`,
                              backgroundColor: lvl.accent || '#25B8B0',
                            }}
                          />
                        </div>
                      </div>
                      {!stats.unlocked ? (
                        <Lock size={13} className="db-level-option__lock" />
                      ) : isCurrent ? (
                        <Check size={15} className="db-level-option__check" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <nav className="db-nav" aria-label="Navegación principal" data-tour="top-nav">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`db-nav__item ${isActive ? 'db-nav__item--active' : ''}`}
                onClick={() => onSelectTab(tab.id)}
              >
                <Icon size={16} strokeWidth={2} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Derecha: Progreso del Crossing en curso + Racha + Usuario */}
      <div className="db-topbar__right" data-tour="top-profile">
        <div className="db-progress-widget">
          <div className="db-progress-widget__header">
            <span className="db-progress-widget__crossing">{activeCrossing.title}</span>
          </div>
          <div className="db-progress-bar" aria-label="Progreso del crossing actual">
            <div
              className="db-progress-bar__fill"
              style={{ width: `${activeCrossingStats.percent}%` }}
            />
          </div>
          <div className="db-progress-widget__meta">
            <span>
              {activeCrossingStats.completed} / {activeCrossingStats.total} Clases
            </span>
            <span>·</span>
            <span>{activeCrossingStats.percent}% completado</span>
          </div>
        </div>

        <div className="db-streak-pill" title="Racha de días estudiando">
          <Flame size={15} fill="#F29F38" color="#F29F38" />
          <span>{streak}</span>
        </div>

        <button
          type="button"
          className="db-user-chip"
          onClick={() => onSelectTab('perfil')}
        >
          <span className="db-user-chip__avatar" aria-hidden="true">
            {avatarConfig ? (
              <DaniAvatar
                config={avatarConfig}
                mode="head"
                className="db-user-chip__avatar-svg"
              />
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="9" r="4" fill="#F2C8A0" />
                <path d="M5 20C5 16.5 8 14.5 12 14.5C16 14.5 19 16.5 19 20" fill="#25B8B0" />
              </svg>
            )}
          </span>
          <span className="db-user-chip__name">{userName}</span>
        </button>
      </div>
    </header>
  );
}
