import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Clapperboard,
  Compass,
  FileText,
  Gamepad2,
  Layers,
  LifeBuoy,
  Map,
  MessageSquareQuote,
  Mic,
  Play,
  PlayCircle,
  RefreshCw,
  RotateCw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { getClassHubData } from '../../data/grammarBuildData';
import { LessonGamesHub, speakEnglish } from './GrammarBuildGames';
import { toDrivePreviewUrl } from '../../lib/supabase';

function SatelliteIcon({ name }) {
  const props = { size: 20, color: '#FFFFFF' };
  switch (name) {
    case 'layers': return <Layers {...props} />;
    case 'quote': return <MessageSquareQuote {...props} />;
    case 'book': return <BookOpen {...props} />;
    case 'gamepad': return <Gamepad2 {...props} />;
    case 'map': return <Map {...props} />;
    case 'fileText': return <FileText {...props} />;
    case 'clapperboard': return <Clapperboard {...props} />;
    case 'compass': return <Compass {...props} />;
    case 'lifebuoy': return <LifeBuoy {...props} />;
    case 'mic': return <Mic {...props} />;
    default: return <Sparkles {...props} />;
  }
}

function toYouTubeEmbedUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
    if (u.hostname.includes('youtube.com')) {
      if (u.pathname.startsWith('/embed/')) return url;
      const id = u.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
  } catch {
    return null;
  }
  return null;
}

/* ===========================
   VISTA PRINCIPAL: MATERIAL (VIDEO + DIAPOSITIVAS)
=========================== */
function RecordedClassView({ data, classSession }) {
  const [clickedPlay, setClickedPlay] = useState(false);
  const driveVideoUrl = classSession?.drive_video_url?.trim() || '';
  const driveVideoEmbed = driveVideoUrl ? toDrivePreviewUrl(driveVideoUrl) : null;
  const slidesUrl = classSession?.slides_url?.trim() || '';
  const slidesEmbed = slidesUrl ? toDrivePreviewUrl(slidesUrl) : null;

  const fallbackVideoUrl = data.recordedClass?.videoUrl?.trim() || '';
  const ytEmbed = toYouTubeEmbedUrl(fallbackVideoUrl);
  const isDirectVideo = fallbackVideoUrl && !ytEmbed;

  return (
    <div className="db-gb-section" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* 1. Video de la clase (reproduce dentro de DaniBridge) */}
      <div className="db-yt-player">
        {driveVideoEmbed ? (
          <iframe
            className="db-yt-player__frame"
            src={driveVideoEmbed}
            title={data.title}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : ytEmbed ? (
          <iframe
            className="db-yt-player__frame"
            src={ytEmbed}
            title={data.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : isDirectVideo ? (
          <video className="db-yt-player__frame" src={fallbackVideoUrl} controls />
        ) : (
          <div className="db-yt-player__placeholder" onClick={() => setClickedPlay(true)} role="button" tabIndex={0}>
            <div className="db-yt-player__top-bar">
              <span className="db-yt-player__title">{data.title}</span>
              <span className="db-yt-player__badge">{data.recordedClass?.duration || 'Video'}</span>
            </div>

            <button
              type="button"
              className="db-yt-play-btn"
              aria-label="Reproducir material de la clase"
              onClick={(e) => {
                e.stopPropagation();
                setClickedPlay(true);
              }}
            >
              <Play size={34} fill="#FFFFFF" color="#FFFFFF" />
            </button>

            <div className="db-yt-player__bottom">
              <div className="db-yt-progress">
                <div className="db-yt-progress__fill" style={{ width: clickedPlay ? '6%' : '0%' }} />
              </div>
              <div className="db-yt-controls-row">
                <span>{clickedPlay ? 'Video pendiente de subir por tu profesor en DaniCenter' : 'Haz clic en Play para ver la clase'}</span>
                <span>16:9 HD</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. Diapositivas de la clase (vista previa visual + clic para abrir completo en Drive) */}
      {slidesUrl && (
        <a
          href={slidesUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            display: 'block',
            textDecoration: 'none',
            borderRadius: 14,
            overflow: 'hidden',
            border: '1px solid rgba(56, 189, 248, 0.35)',
            background: '#0f172a',
            boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px 14px',
              background: 'rgba(56, 189, 248, 0.14)',
              color: '#e2e8f0',
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileText size={16} color="#38bdf8" />
              Diapositivas de la clase
            </span>
            <span style={{ fontSize: 12, color: '#38bdf8' }}>Abrir completo en Drive ↗</span>
          </div>
          {slidesEmbed && (
            <div style={{ position: 'relative', width: '100%', height: 220, pointerEvents: 'none', background: '#1e293b' }}>
              <iframe
                src={slidesEmbed}
                title="Vista previa diapositivas"
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            </div>
          )}
        </a>
      )}
    </div>
  );
}

/* ===========================
   VISTA REPASO VISUAL (Grammar Build)
=========================== */
function RepasoVisualView({ repaso }) {
  return (
    <div className="db-gb-section db-repaso">
      <div className="db-repaso-hero">
        <span className="db-repaso-badge">{repaso.heroIdea.badge}</span>
        <div className="db-repaso-equation">
          <span className="db-eq-pill db-eq-pill--teal">{repaso.heroIdea.formulaLeft}</span>
          <span className="db-eq-symbol">{repaso.heroIdea.formulaSymbol}</span>
          <span className="db-eq-pill db-eq-pill--navy">{repaso.heroIdea.formulaRight}</span>
        </div>
        <p className="db-repaso-caption">{repaso.heroIdea.caption}</p>
        <div className="db-repaso-minis">
          {repaso.heroIdea.miniExamples.map((ex) => (
            <button
              key={ex.en}
              type="button"
              className="db-mini-eq-card"
              onClick={() => speakEnglish(ex.en)}
              title="Escuchar pronunciación"
            >
              <strong>{ex.en}</strong>
              <span>{ex.visual}</span>
              <Volume2 size={13} className="db-mini-eq-card__spk" />
            </button>
          ))}
        </div>
      </div>

      <div className="db-repaso-block">
        <h5>Los disfraces de To be y sus contracciones</h5>
        <div className="db-disguises-grid">
          {repaso.disguises.map((d) => (
            <div key={d.subject} className="db-disguise-card" style={{ borderTopColor: d.color }}>
              <div className="db-disguise-card__top">
                <span className="db-disguise-subj" style={{ background: d.color }}>
                  {d.subject}
                </span>
                <span className="db-disguise-es">{d.meaning}</span>
              </div>
              <div className="db-disguise-forms">
                <div>
                  <small>Forma</small>
                  <strong>{d.subject} {d.verb}</strong>
                </div>
                <div>
                  <small>Corta</small>
                  <strong>{d.contraction}</strong>
                </div>
                <div>
                  <small>Negativa</small>
                  <strong className="is-neg">{d.negative}</strong>
                </div>
              </div>
              <span className="db-disguise-note">{d.note}</span>
            </div>
          ))}
        </div>
      </div>

      {repaso.owners && (
        <div className="db-repaso-block">
          <div className="db-owners-head">
            <h5>{repaso.owners.ruleTitle}</h5>
            <p>{repaso.owners.ruleText}</p>
          </div>
          <div className="db-owners-grid">
            {repaso.owners.items.map((o) => (
              <button
                key={o.word}
                type="button"
                className="db-owner-card"
                onClick={() => speakEnglish(o.sample)}
              >
                <span className="db-owner-card__who">{o.owner}</span>
                <span className="db-owner-card__word" style={{ color: o.color }}>
                  {o.word}
                </span>
                <strong>{o.sample}</strong>
                <small>{o.es}</small>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="db-repaso-block">
        <h5>Recetas en bloques</h5>
        <div className="db-recipes-stack">
          {repaso.recipes.map((r) => (
            <div key={r.label} className="db-recipe-row">
              <span className="db-recipe-row__label">{r.label}</span>
              <div className="db-recipe-blocks">
                {r.blocks.map((b, i) => (
                  <React.Fragment key={`${r.label}-${i}`}>
                    <span className={`db-lego-chip db-lego-chip--${b.tone}`}>{b.text}</span>
                    {i < r.blocks.length - 1 && <span className="db-lego-plus">+</span>}
                  </React.Fragment>
                ))}
              </div>
              <span className="db-recipe-row__ex">{r.example}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="db-repaso-block">
        <h5 className="db-traps-title">
          <AlertTriangle size={16} color="#D97706" />
          <span>Trampas comunes que debes evitar</span>
        </h5>
        <div className="db-traps-grid">
          {repaso.traps.map((t) => (
            <div key={t.title} className="db-trap-card">
              <strong>{t.title}</strong>
              <div className="db-trap-line db-trap-line--wrong">
                <XCircle size={14} />
                <span>{t.wrong}</span>
              </div>
              <div className="db-trap-line db-trap-line--right">
                <CheckCircle2 size={14} />
                <span>{t.right}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===========================
   VISTA EXPRESIONES FRESCAS (Grammar Build)
=========================== */
function ExpresionesView({ expresiones }) {
  const [variantByCard, setVariantByCard] = useState({});

  const cycleVariant = (exp) => {
    setVariantByCard((prev) => {
      const current = prev[exp.id] ?? 0;
      const next = (current + 1) % exp.variants.length;
      return { ...prev, [exp.id]: next };
    });
  };

  return (
    <div className="db-gb-section">
      <div className="db-exp-intro">
        <Sparkles size={16} color="#48A9E6" />
        <span>
          Ejemplos <strong>nuevos</strong> (diferentes a los de las diapositivas) usando exactamente la misma gramática. Toca <strong>Cambiar persona</strong> para ver cómo se adapta el verbo.
        </span>
      </div>

      <div className="db-exp-grid">
        {expresiones.map((exp) => {
          const vIdx = variantByCard[exp.id] ?? 0;
          const activeVar = exp.variants?.[vIdx];
          const showingBase = vIdx === 0;
          const speakText = activeVar ? activeVar.text : exp.fullText;

          return (
            <div key={exp.id} className="db-exp-card">
              <div className="db-exp-card__top">
                <span className="db-exp-cat">{exp.category}</span>
                <div className="db-exp-card__controls">
                  {exp.variants && exp.variants.length > 1 && (
                    <button
                      type="button"
                      className="db-exp-switch"
                      onClick={() => cycleVariant(exp)}
                    >
                      <RefreshCw size={12} />
                      <span>{activeVar?.label}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="db-icon-audio"
                    onClick={() => speakEnglish(speakText)}
                    title="Escuchar pronunciación"
                  >
                    <Volume2 size={15} />
                  </button>
                </div>
              </div>

              <div className="db-exp-sentence">
                {showingBase ? (
                  exp.parts.map((p, i) => (
                    <span
                      key={`${exp.id}-p-${i}`}
                      className={p.role !== 'normal' ? `db-token db-token--${p.role}` : ''}
                    >
                      {p.text}{' '}
                    </span>
                  ))
                ) : (
                  <span className="db-exp-variant-text">{activeVar.text}</span>
                )}
              </div>

              <p className="db-exp-es">{activeVar ? activeVar.es : exp.translation}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ===========================
   VISTA VOCABULARIO DIDÁCTICO (TARJETAS FLIP)
=========================== */
function VocabularioDidacticoView({ vocabulario }) {
  const [flippedIds, setFlippedIds] = useState({});
  const [knownIds, setKnownIds] = useState({});

  const toggleFlip = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleKnown = (e, id) => {
    e.stopPropagation();
    setKnownIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const knownCount = Object.values(knownIds).filter(Boolean).length;

  if (!vocabulario || vocabulario.length === 0) {
    return (
      <div className="db-gb-section">
        <div className="db-empty-state">
          <BookOpen size={28} color="#25B8B0" />
          <h3>Vocabulario próximamente</h3>
          <p>El vocabulario oficial de esta clase aparecerá aquí cuando se carguen sus diapositivas.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="db-gb-section">
      <div className="db-vocab-top">
        <div>
          <h4>Palabras de las diapositivas en contexto</h4>
          <p>Lee el ejemplo en inglés, escucha el audio y voltea la tarjeta para confirmar el significado y el truco de memoria.</p>
        </div>
        <span className="db-games-count-badge">
          {knownCount}/{vocabulario.length} dominadas
        </span>
      </div>

      <div className="db-flip-grid">
        {vocabulario.map((card) => {
          const isFlipped = !!flippedIds[card.id];
          const isKnown = !!knownIds[card.id];

          return (
            <div
              key={card.id}
              className={`db-flip-card ${isFlipped ? 'is-flipped' : ''} ${isKnown ? 'is-known' : ''}`}
              onClick={() => toggleFlip(card.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleFlip(card.id);
                }
              }}
            >
              {!isFlipped ? (
                <div className="db-flip-card__face db-flip-card__front">
                  <div className="db-flip-card__head">
                    <span className="db-flip-emoji">{card.emoji}</span>
                    <span className="db-flip-cat">{card.category}</span>
                    <button
                      type="button"
                      className="db-icon-audio"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEnglish(`${card.word}. ${card.example}`);
                      }}
                      title="Escuchar palabra y ejemplo"
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                  <strong className="db-flip-word">{card.word}</strong>
                  <span className="db-flip-ipa">{card.ipa}</span>
                  <p className="db-flip-example">“{card.example}”</p>
                  <span className="db-flip-hint-cta">
                    <RotateCw size={12} />
                    Toca para ver significado y truco
                  </span>
                </div>
              ) : (
                <div className="db-flip-card__face db-flip-card__back">
                  <div className="db-flip-card__head">
                    <span className="db-flip-emoji">{card.emoji}</span>
                    <strong className="db-flip-word-sm">{card.word}</strong>
                    <button
                      type="button"
                      className="db-icon-audio"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEnglish(card.word);
                      }}
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                  <div className="db-flip-meaning">{card.translation}</div>
                  <p className="db-flip-memory">💡 {card.memoryHint}</p>
                  <button
                    type="button"
                    className={`db-known-btn ${isKnown ? 'is-known' : ''}`}
                    onClick={(e) => toggleKnown(e, card.id)}
                  >
                    <Check size={13} strokeWidth={3} />
                    <span>{isKnown ? '¡Ya la sé!' : 'Marcar como aprendida'}</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ===========================
   VISTAS ADAPTADAS: WORD TALK · WATCH PARTY · FREE FLOW
=========================== */
function WordMapView({ wordMap }) {
  const [selectedTabByItem, setSelectedTabByItem] = useState({});

  return (
    <div className="db-gb-section db-wordmap">
      {wordMap.soundTip && (
        <div className="db-exp-intro">
          <Sparkles size={16} color="#25B8B0" />
          <span>{wordMap.soundTip}</span>
        </div>
      )}

      {/* Grupos temáticos (Saludos, Despedidas, Supervivencia) */}
      <div className="db-wm-groups">
        {wordMap.groups.map((grp) => (
          <div key={grp.id} className="db-wm-group-card" style={{ borderTopColor: grp.color }}>
            <div className="db-wm-group-head">
              <span className="db-wm-group-emoji">{grp.emoji}</span>
              <h5>{grp.title}</h5>
            </div>
            <div className="db-wm-items">
              {grp.items.map((item) => {
                const enParts = item.en.split('/').map((v) => v.trim()).filter(Boolean);
                const soundParts = item.sound.split('/').map((v) => v.trim()).filter(Boolean);
                const esParts = item.es.split('/').map((v) => v.trim()).filter(Boolean);
                const hasTabs = enParts.length > 1;
                const activeIdx = hasTabs ? (selectedTabByItem[item.en] ?? 0) : 0;
                const activeEn = enParts[activeIdx] || enParts[0];
                const activeSound =
                  hasTabs && soundParts.length === enParts.length
                    ? soundParts[activeIdx]
                    : item.sound;
                const activeEs =
                  hasTabs && esParts.length === enParts.length
                    ? esParts[activeIdx]
                    : item.es;

                return (
                  <div key={item.en} className="db-wm-item">
                    {hasTabs && (
                      <div className="db-wm-tabs" role="tablist" aria-label={`Versiones de ${item.en}`}>
                        {enParts.map((label, idx) => (
                          <button
                            key={label}
                            type="button"
                            role="tab"
                            aria-selected={activeIdx === idx}
                            className={`db-wm-tab ${activeIdx === idx ? 'is-active' : ''}`}
                            onClick={() =>
                              setSelectedTabByItem((prev) => ({ ...prev, [item.en]: idx }))
                            }
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    )}
                    <div className="db-wm-item__top">
                      <div>
                        <strong className="db-wm-item__en">{activeEn}</strong>
                        <span className="db-wm-item__sound">({activeSound})</span>
                      </div>
                      <button
                        type="button"
                        className="db-icon-audio"
                        onClick={() => speakEnglish(activeEn)}
                        title={`Escuchar "${activeEn}"`}
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                    <div className="db-wm-item__es">{activeEs}</div>
                    <div className="db-wm-item__ex">“{item.example}”</div>
                    <div className="db-wm-item__tip">💡 {item.tip}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Alfabeto A–Z por familias de sonido */}
      {wordMap.alphabetFamilies && (
        <div className="db-repaso-block">
          <h5>Alfabeto A–Z por familias de sonido (toca cualquier letra para escucharla)</h5>
          <div className="db-alpha-families">
            {wordMap.alphabetFamilies.map((fam) => (
              <div key={fam.id} className="db-alpha-family" style={{ borderLeftColor: fam.color }}>
                <span className="db-alpha-family__label" style={{ color: fam.color }}>
                  {fam.label}
                </span>
                <div className="db-alpha-tiles">
                  {fam.letters.map((item) => (
                    <button
                      key={item.l}
                      type="button"
                      className={`db-alpha-tile ${item.bee ? 'is-bee' : ''}`}
                      onClick={() => speakEnglish(item.l, 0.85)}
                      title={`Escuchar letra ${item.l}`}
                    >
                      <strong>{item.l}</strong>
                      <small>{item.p}</small>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {wordMap.zonaAbejita && (
            <div className="db-bee-box">
              <strong>🐝 {wordMap.zonaAbejita.title}</strong>
              <ul>
                {wordMap.zonaAbejita.rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Números 0–20 + Teléfonos */}
      {wordMap.numbers && (
        <div className="db-repaso-block">
          <h5>Números del 0 al 20 y teléfonos (toca para escuchar)</h5>
          {wordMap.numbersTip && <p className="db-wm-subtip">{wordMap.numbersTip}</p>}
          <div className="db-num-grid">
            {wordMap.numbers.map((item) => (
              <div
                key={item.n}
                className={`db-num-tile ${item.n >= 13 && item.n <= 19 ? 'is-teen' : ''}`}
                role="button"
                tabIndex={0}
                onClick={() => speakEnglish(item.en, 0.9)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    speakEnglish(item.en, 0.9);
                  }
                }}
                title={`Escuchar ${item.en}`}
              >
                <span className="db-num-tile__digit">{item.n}</span>
                <strong>{item.en}</strong>
                {item.n === 0 ? (
                  <div className="db-num-zero-row">
                    <small>zírou</small>
                    <button
                      type="button"
                      className="db-num-oh-pill"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakEnglish('oh', 0.9);
                      }}
                      title='Escuchar "oh" (en teléfonos)'
                    >
                      <Volume2 size={10} />
                      <span>oh</span>
                    </button>
                  </div>
                ) : (
                  <small>{item.sound}</small>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trampas comunes */}
      {wordMap.traps && wordMap.traps.length > 0 && (
        <div className="db-repaso-block">
          <h5 className="db-traps-title">
            <AlertTriangle size={16} color="#D97706" />
            <span>Trampas clásicas que debes evitar</span>
          </h5>
          <div className="db-traps-grid">
            {wordMap.traps.map((t) => (
              <div key={t.title} className="db-trap-card">
                <strong>{t.title}</strong>
                <div className="db-trap-line db-trap-line--wrong">
                  <XCircle size={14} />
                  <span>{t.wrong}</span>
                </div>
                <div className="db-trap-line db-trap-line--right">
                  <CheckCircle2 size={14} />
                  <span>{t.right}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ContextReadingView({ contextReading }) {
  const [answers, setAnswers] = useState({});

  const handleSelect = (qId, option) => {
    setAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const correctCount = contextReading.questions.filter(
    (q) => answers[q.id] === q.answer
  ).length;

  return (
    <div className="db-gb-section db-context-reading">
      <div className="db-exp-intro">
        <FileText size={16} color="#48A9E6" />
        <span>{contextReading.intro}</span>
      </div>

      {/* Gafetes y lista de contactos */}
      <div className="db-cr-badges-grid">
        {contextReading.badges.map((b) => (
          <button
            key={b.name}
            type="button"
            className="db-cr-badge-card"
            style={{ borderTopColor: b.color }}
            onClick={() =>
              speakEnglish(`Hello, I am ${b.name} ${b.lastName}. ${b.room}.`, 0.9)
            }
            title="Escuchar presentación"
          >
            <span className="db-cr-badge-card__hello" style={{ color: b.color }}>
              HELLO, I'm
            </span>
            <strong className="db-cr-badge-card__name">
              {b.name} {b.lastName}
            </strong>
            <div className="db-cr-badge-card__meta">
              <span className="db-cr-room-pill">{b.room}</span>
              <span className="db-cr-phone">📱 {b.phone}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Chat de bienvenida con vocabulario resaltado */}
      <div className="db-cr-chat-card">
        <div className="db-cr-chat-head">
          <strong>💬 {contextReading.chatTitle}</strong>
          <button
            type="button"
            className="db-btn db-btn--primary db-btn--sm"
            onClick={() => speakEnglish(contextReading.chatAudio, 0.9)}
          >
            <Volume2 size={14} />
            <span>Escuchar diálogo</span>
          </button>
        </div>
        <div className="db-cr-chat-body">
          {contextReading.chatMessages.map((msg, idx) => (
            <div
              key={`${msg.speaker}-${idx}`}
              className={`db-cr-bubble db-cr-bubble--${msg.side}`}
            >
              <span className="db-cr-bubble__who">{msg.speaker}</span>
              <p>
                {msg.segments.map((seg, sIdx) =>
                  seg.highlight ? (
                    <mark key={sIdx} className="db-cr-highlight">
                      {seg.text}
                    </mark>
                  ) : (
                    <React.Fragment key={sIdx}>{seg.text}</React.Fragment>
                  )
                )}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Preguntas interactivas de comprensión lectora */}
      <div className="db-cr-questions-block">
        <div className="db-cr-questions-head">
          <h5>Comprueba tu lectura</h5>
          <span className="db-games-count-badge">
            {correctCount}/{contextReading.questions.length} correctas
          </span>
        </div>

        <div className="db-cr-questions-list">
          {contextReading.questions.map((q) => {
            const picked = answers[q.id];
            const isRight = picked === q.answer;
            return (
              <div key={q.id} className="db-cr-q-card">
                <p className="db-cr-q-prompt">{q.question}</p>
                <div className="db-cr-q-options">
                  {q.options.map((opt) => {
                    let cls = 'db-cr-q-opt';
                    if (picked) {
                      if (opt === q.answer) cls += ' is-correct';
                      else if (opt === picked) cls += ' is-wrong';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={cls}
                        onClick={() => handleSelect(q.id, opt)}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked && (
                  <div
                    className={`db-cr-q-feedback ${
                      isRight ? 'is-ok' : 'is-err'
                    }`}
                  >
                    {isRight ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ComingSoonModule({ icon: Icon, title, description }) {
  return (
    <div className="db-gb-section">
      <div className="db-empty-state">
        <Icon size={28} color="#25B8B0" />
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

function FreeFlowTheMapView({ steps }) {
  return (
    <div className="db-gb-section">
      <div className="db-flow-steps">
        {steps.map((s) => (
          <div key={s.step} className="db-flow-step-card">
            <span className="db-flow-step-num">{s.step}</span>
            <div>
              <strong>{s.title}</strong>
              <p>{s.hint}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FreeFlowLifelinesView({ phrases }) {
  return (
    <div className="db-gb-section">
      <div className="db-exp-grid">
        {phrases.map((p) => (
          <div key={p.id} className="db-exp-card">
            <div className="db-exp-card__top">
              <span className="db-exp-cat">Frase salvavidas</span>
              <button
                type="button"
                className="db-icon-audio"
                onClick={() => speakEnglish(p.en)}
                title="Escuchar pronunciación"
              >
                <Volume2 size={15} />
              </button>
            </div>
            <div className="db-exp-sentence">{p.en}</div>
            <p className="db-exp-es">{p.es}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FreeFlowOralView({ prompts }) {
  return (
    <div className="db-gb-section">
      <div className="db-flow-steps">
        {prompts.map((item, idx) => (
          <div key={item.id} className="db-flow-step-card">
            <span className="db-flow-step-num">
              <Mic size={16} />
            </span>
            <div>
              <strong>Reto {idx + 1}</strong>
              <p>{item.prompt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===========================
   HUB RADIAL UNIVERSAL PARA CLASES REGULARES
   (Grammar Build · Word Talk · Watch Party · Free Flow)
=========================== */
export function GrammarBuildHub({
  lesson,
  classSession = null,
  completedActivityIds = [],
  onCompleteActivity,
}) {
  const data = getClassHubData(lesson);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeModule, setActiveModule] = useState(null);

  useEffect(() => {
    setActiveModule(null);
    setIsExpanded(false);
    const t = setTimeout(() => setIsExpanded(true), 120);
    return () => clearTimeout(t);
  }, [lesson?.id]);

  if (!data) return null;

  const doneSet = new Set(completedActivityIds);
  const gameIds = data.gamesData?.gameIds || [];
  const completedGameIds = gameIds.filter((gid) => doneSet.has(`${lesson.id}-game-${gid}`));

  const openModule = (modId) => {
    setActiveModule(modId);
    onCompleteActivity?.(lesson.id, `${lesson.id}-mod-${modId}`);
  };

  const handleCompleteGame = (gid) => {
    onCompleteActivity?.(lesson.id, `${lesson.id}-game-${gid}`);
    onCompleteActivity?.(lesson.id, `${lesson.id}-mod-juegos`);
  };

  const isModDone = (modId) => doneSet.has(`${lesson.id}-mod-${modId}`);
  const allModIds = ['grabada', ...data.satellites.map((s) => s.id)];
  const visitedCount = allModIds.filter(isModDone).length;

  if (!activeModule) {
    return (
      <div className="db-bloom-wrapper">
        <div className="db-bloom-header">
          <p className="db-bloom-subtitle">{data.subtitle}</p>
          <span className="db-modal-progress-pill">{visitedCount}/5 módulos explorados</span>
        </div>

        <div className={`db-bloom-stage ${isExpanded ? 'is-expanded' : ''}`}>
          <svg className="db-bloom-lines" viewBox="0 0 600 320" aria-hidden="true">
            <line x1="300" y1="160" x2="128" y2="66" />
            <line x1="300" y1="160" x2="472" y2="66" />
            <line x1="300" y1="160" x2="128" y2="254" />
            <line x1="300" y1="160" x2="472" y2="254" />
          </svg>

          {data.satellites.map((sat, idx) => {
            const done = isModDone(sat.id);
            return (
              <button
                key={sat.id}
                type="button"
                className={`db-bloom-sat ${sat.posClass} ${done ? 'is-done' : ''}`}
                style={{ '--sat-delay': `${idx * 65}ms`, '--sat-color': sat.color }}
                onClick={() => openModule(sat.id)}
              >
                <span className="db-bloom-sat__icon" style={{ background: sat.color }}>
                  <SatelliteIcon name={sat.icon} />
                </span>
                <span className="db-bloom-sat__text">
                  <strong>{sat.label}</strong>
                  <small>{sat.sub}</small>
                </span>
                {done && (
                  <span className="db-bloom-check">
                    <Check size={11} strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}

          <div className="db-bloom-center">
            <button
              type="button"
              className={`db-bloom-main ${isModDone('grabada') ? 'is-done' : ''}`}
              onClick={() => openModule('grabada')}
            >
              <span className="db-bloom-main__pulse" aria-hidden="true" />
              <span className="db-bloom-main__badge">PRINCIPAL · DANICALL</span>
              <PlayCircle size={32} strokeWidth={2.2} />
              <strong>Material</strong>
              <small>Video y diapositivas</small>
            </button>

            <button
              type="button"
              className="db-bloom-toggle"
              onClick={() => setIsExpanded((v) => !v)}
            >
              {isExpanded ? 'Contraer opciones' : 'Desplegar opciones'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="db-gb-active-view">
      <div className="db-gb-nav">
        <button
          type="button"
          className="db-minigame__back"
          onClick={() => setActiveModule(null)}
        >
          <ArrowLeft size={14} />
          <span>Volver al menú de la clase</span>
        </button>

        <div className="db-gb-pills">
          <button
            type="button"
            className={`db-gb-pill ${activeModule === 'grabada' ? 'is-active' : ''}`}
            onClick={() => openModule('grabada')}
          >
            Material
          </button>
          {data.satellites.map((sat) => (
            <button
              key={sat.id}
              type="button"
              className={`db-gb-pill ${activeModule === sat.id ? 'is-active' : ''}`}
              onClick={() => openModule(sat.id)}
            >
              {sat.label}
            </button>
          ))}
        </div>
      </div>

      <h3 className="db-gb-view-title">{data.moduleTitles[activeModule]}</h3>

      {activeModule === 'grabada' && <RecordedClassView data={data} classSession={classSession} />}
      {activeModule === 'repaso' && data.repaso && <RepasoVisualView repaso={data.repaso} />}
      {activeModule === 'expresiones' && data.expresiones && <ExpresionesView expresiones={data.expresiones} />}
      {activeModule === 'vocabulario' && <VocabularioDidacticoView vocabulario={data.vocabulario} />}

      {/* Word Talk */}
      {activeModule === 'mapaPalabras' &&
        (data.wordMap ? (
          <WordMapView wordMap={data.wordMap} />
        ) : (
          <ComingSoonModule
            icon={Map}
            title="Mapa visual de palabras próximamente"
            description="Cuando carguemos las diapositivas de esta clase de Word Talk, aquí verás las palabras agrupadas visualmente por tema e ícono."
          />
        ))}
      {activeModule === 'enContexto' &&
        (data.contextReading ? (
          <ContextReadingView contextReading={data.contextReading} />
        ) : (
          <ComingSoonModule
            icon={FileText}
            title="Lectura en contexto próximamente"
            description="Aquí aparecerá una mini-lectura con audio y el vocabulario clave resaltado dentro de frases reales."
          />
        ))}

      {/* Watch Party */}
      {activeModule === 'guiaEscena' && (
        <ComingSoonModule
          icon={Clapperboard}
          title="Guía de la escena próximamente"
          description="Aquí verás el contexto rápido de la película (personajes, lugar y 3 pistas clave para entrenar tu oído antes de darle Play)."
        />
      )}
      {activeModule === 'frasesPeli' && (
        <ComingSoonModule
          icon={MessageSquareQuote}
          title="Frases de la película próximamente"
          description="Aquí se cargarán las expresiones reales que dicen los personajes con botón de audio a velocidad normal y lenta."
        />
      )}

      {/* Free Flow */}
      {activeModule === 'theMap' && data.theMapSteps && <FreeFlowTheMapView steps={data.theMapSteps} />}
      {activeModule === 'salvavidas' && data.lifelinePhrases && <FreeFlowLifelinesView phrases={data.lifelinePhrases} />}
      {activeModule === 'retoOral' && data.oralPrompts && <FreeFlowOralView prompts={data.oralPrompts} />}

      {/* Juegos filtrados por habilidad */}
      {activeModule === 'juegos' && data.gamesData && (
        <LessonGamesHub
          gameIds={data.gamesData.gameIds}
          datasets={data.gamesData.datasets}
          completedGameIds={completedGameIds}
          onCompleteGame={handleCompleteGame}
          lessonFormat={data.format}
        />
      )}
    </div>
  );
}
