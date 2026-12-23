import React, { useState, useMemo } from 'react';
import { Volume2, Search, Lock, BookOpen, Sparkles, ArrowRight } from 'lucide-react';
import { VOCABULARY_BANK } from '../data/vocabularyData';
import { COURSE_LEVELS } from '../data/courseData';
import { speakEnglish } from './lesson/GrammarBuildGames';

/**
 * Vista "Mi Baúl de Palabras":
 * Recolecta automáticamente el vocabulario desbloqueado al completar las clases de Word Talk.
 */
export function VocabularyVault({
  completedSet,
  currentLevelId,
  onGoToPractice,
  onGoToBridge,
}) {
  const [levelFilter, setLevelFilter] = useState(currentLevelId || 'all');
  const [crossingFilter, setCrossingFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [showLocked, setShowLocked] = useState(false);

  const unlockedCount = useMemo(
    () => VOCABULARY_BANK.filter((item) => completedSet.has(item.lessonId)).length,
    [completedSet]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCABULARY_BANK.filter((item) => {
      const unlocked = completedSet.has(item.lessonId);
      if (!showLocked && !unlocked) return false;
      if (levelFilter !== 'all' && item.levelId !== levelFilter) return false;
      if (crossingFilter !== 'all' && item.crossingNumber !== Number(crossingFilter)) return false;
      if (q) {
        const hay = `${item.word} ${item.translation} ${item.category} ${item.example}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [completedSet, levelFilter, crossingFilter, query, showLocked]);

  return (
    <main className="db-hub">
      <div className="db-hub__container">
        {/* Encabezado */}
        <header className="db-hub__header">
          <div>
            <span className="db-hub__eyebrow">
              <BookOpen size={14} /> MI BAÚL DE PALABRAS
            </span>
            <h1>Vocabulario desbloqueado</h1>
            <p>
              Aquí se guarda el vocabulario real de las clases que vas completando en el puente para repasarlo cuando quieras.
            </p>
          </div>
          <div className="db-hub__stats">
            <div className="db-stat-box">
              <strong>{unlockedCount}</strong>
              <span>Desbloqueadas</span>
            </div>
            <button
              type="button"
              className="db-btn db-btn--primary"
              onClick={onGoToPractice}
            >
              <Sparkles size={15} />
              <span>Practicar vocabulario</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </header>

        {/* Barra de filtros */}
        <div className="db-vocab-toolbar">
          <div className="db-search-box">
            <Search size={15} />
            <input
              type="text"
              placeholder="Buscar palabra, traducción o categoría..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="db-filter-group">
            <button
              type="button"
              className={`db-filter-pill ${levelFilter === 'all' ? 'db-filter-pill--active' : ''}`}
              onClick={() => setLevelFilter('all')}
            >
              Todos los niveles
            </button>
            {COURSE_LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                className={`db-filter-pill ${levelFilter === lvl.id ? 'db-filter-pill--active' : ''}`}
                onClick={() => setLevelFilter(lvl.id)}
              >
                {lvl.code}
              </button>
            ))}
          </div>

          <div className="db-filter-row-bottom">
            <div className="db-filter-group">
              {['all', '1', '2', '3'].map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`db-filter-pill db-filter-pill--sm ${
                    crossingFilter === c ? 'db-filter-pill--active' : ''
                  }`}
                  onClick={() => setCrossingFilter(c)}
                >
                  {c === 'all' ? 'Todos los Crossings' : `Crossing ${c}`}
                </button>
              ))}
            </div>

            <label className="db-inline-check">
              <input
                type="checkbox"
                checked={showLocked}
                onChange={(e) => setShowLocked(e.target.checked)}
              />
              <span>Mostrar próximas palabras bloqueadas</span>
            </label>
          </div>
        </div>

        {/* Tarjetas de vocabulario */}
        {filteredItems.length === 0 ? (
          <div className="db-empty-state">
            <BookOpen size={30} color="#25B8B0" />
            <h3>Aún no hay palabras en este filtro</h3>
            <p>
              Completa las clases de <strong>Word Talk</strong> en este nivel o activa “Mostrar próximas palabras bloqueadas” para ver qué viene.
            </p>
            <button type="button" className="db-btn db-btn--primary" onClick={onGoToBridge}>
              Ir al Puente
            </button>
          </div>
        ) : (
          <div className="db-vocab-grid">
            {filteredItems.map((item) => {
              const unlocked = completedSet.has(item.lessonId);
              const lvlMeta = COURSE_LEVELS.find((l) => l.id === item.levelId);
              return (
                <article
                  key={item.id}
                  className={`db-vocab-card ${!unlocked ? 'db-vocab-card--locked' : ''}`}
                >
                  <div className="db-vocab-card__top">
                    <span className="db-vocab-card__meta">
                      {lvlMeta?.code || 'Starter Kit'} · Crossing {item.crossingNumber} · {item.category}
                    </span>
                    {unlocked ? (
                      <button
                        type="button"
                        className="db-audio-btn"
                        title="Escuchar pronunciación"
                        onClick={() => speakEnglish(item.word)}
                      >
                        <Volume2 size={15} />
                      </button>
                    ) : (
                      <span className="db-vocab-card__lock" title="Completa Word Talk para desbloquear">
                        <Lock size={14} />
                      </span>
                    )}
                  </div>

                  <h3 className="db-vocab-card__word">{item.word}</h3>
                  <span className="db-vocab-card__ipa">{item.ipa}</span>
                  <p className="db-vocab-card__trans">{item.translation}</p>

                  <div className="db-vocab-card__example">
                    <span>“{item.example}”</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
