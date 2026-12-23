import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Headphones,
  Heart,
  HelpCircle,
  Puzzle,
  RotateCcw,
  Scissors,
  Sparkles,
  Target,
  Timer,
  Volume2,
  BookOpen,
  MessageSquare,
} from 'lucide-react';
import { LESSON_GAMES_CATALOG } from '../../data/grammarBuildData';
import { getAudioUrlForText } from '../../data/audioManifest';

let activeAudioEl = null;

export function speakEnglish(text, rate = 0.94) {
  if (typeof window === 'undefined' || !text) return;

  // Detener cualquier audio previo (MP3 o síntesis) para que no se encimen
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // Silencioso
    }
    activeAudioEl = null;
  }
  if (window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Silencioso
    }
  }

  // 1. Prioridad absoluta: audio real pre-generado con ElevenLabs (Liam / Jessica & Will)
  const mp3Url = getAudioUrlForText(text);
  if (mp3Url) {
    try {
      const audio = new Audio(mp3Url);
      // ElevenLabs ya suena a velocidad natural; solo ralentizamos si se pide explícitamente modo lento
      audio.playbackRate = rate <= 0.78 ? 0.8 : 1.0;
      activeAudioEl = audio;
      audio.play().catch(() => {});
      return;
    } catch {
      // Si falla Audio, cae al respaldo de navegador
    }
  }

  // 2. Respaldo para clases futuras que aún no tienen MP3 de ElevenLabs
  if (!window.speechSynthesis) return;
  try {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  } catch {
    // Silencioso si el navegador no soporta SpeechSynthesis
  }
}

function shuffleDeterministic(list, seedOffset = 0) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = (i * 7 + seedOffset + 3) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Normaliza respuestas escritas en inglés para aceptar distintas formas
 * gramaticalmente válidas (mayúsculas/minúsculas, puntuación final y contracciones
 * equivalentes como I'm = I am, isn't = is not, aren't = are not, sin confundir its vs it's).
 */
function canonicalizeEnglish(text) {
  let s = String(text || '')
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[.,!?¿¡;:"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const replacements = [
    [/\bi'm\b/g, 'i am'],
    [/\byou're\b/g, 'you are'],
    [/\bhe's\b/g, 'he is'],
    [/\bshe's\b/g, 'she is'],
    [/\bit's\b/g, 'it is'],
    [/\bwe're\b/g, 'we are'],
    [/\bthey're\b/g, 'they are'],
    [/\bisn't\b/g, 'is not'],
    [/\baren't\b/g, 'are not'],
    [/\bdon't\b/g, 'do not'],
    [/\bdoesn't\b/g, 'does not'],
    [/\bcan't\b/g, 'cannot'],
  ];

  for (const [pattern, target] of replacements) {
    s = s.replace(pattern, target);
  }
  return s.replace(/\s+/g, ' ').trim();
}

function GameIcon({ name, color }) {
  const props = { size: 22, color, strokeWidth: 2.2 };
  switch (name) {
    case 'abc':
      return <span className="db-game-abc" style={{ color }}>abc</span>;
    case 'scissors':
      return <Scissors {...props} />;
    case 'hearts':
      return <Heart {...props} fill={color} />;
    case 'target':
      return <Target {...props} />;
    case 'puzzle':
      return <Puzzle {...props} />;
    case 'quiz':
      return <HelpCircle {...props} />;
    case 'headphones':
      return <Headphones {...props} />;
    default:
      return <Sparkles {...props} />;
  }
}

/* ===========================
   1. ORDENAR LA ORACIÓN
=========================== */
function OrderSentenceGame({ items, typingMode = false, onFinish }) {
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState([]); // indices from scrambled (tap mode)
  const [typed, setTyped] = useState(''); // keyboard mode (Grammar Build)
  const [showAnswer, setShowAnswer] = useState(false);
  const [hadWrong, setHadWrong] = useState(false);
  const [status, setStatus] = useState(null); // 'ok' | 'err' | null
  const [score, setScore] = useState(0);

  const current = items[idx];
  const scrambled = useMemo(() => {
    if (!current) return [];
    const indexed = current.tokens.map((word, i) => ({ id: `${current.id}-${i}`, word }));
    const sh = shuffleDeterministic(indexed, idx + 2);
    // Evitar que salga exactamente en el mismo orden si hay > 2 fichas
    if (sh.length > 2 && sh.every((t, i) => t.word === current.tokens[i])) {
      [sh[0], sh[1]] = [sh[1], sh[0]];
    }
    return sh;
  }, [current, idx]);

  if (!current) return null;

  const builtWords = placed.map((i) => scrambled[i]?.word || '');
  const expectedText = current.tokens.join(' ');
  const builtText = builtWords.join(' ');

  const handleAddTile = (tileIdx) => {
    if (status === 'ok' || placed.includes(tileIdx)) return;
    setPlaced((prev) => [...prev, tileIdx]);
    setStatus(null);
  };

  const handleRemoveTile = (posIdx) => {
    if (status === 'ok') return;
    setPlaced((prev) => prev.filter((_, i) => i !== posIdx));
    setStatus(null);
  };

  const handleCheck = (e) => {
    if (e) e.preventDefault();
    if (status === 'ok') {
      handleNext();
      return;
    }
    if (typingMode) {
      if (!typed.trim()) return;
      const isMatch = canonicalizeEnglish(typed) === canonicalizeEnglish(expectedText);
      if (isMatch) {
        setStatus('ok');
        if (!hadWrong) setScore((s) => s + 1);
        speakEnglish(expectedText);
      } else {
        setStatus('err');
        setHadWrong(true);
      }
      return;
    }
    if (builtText === expectedText) {
      setStatus('ok');
      if (!hadWrong) setScore((s) => s + 1);
      speakEnglish(expectedText);
    } else {
      setStatus('err');
      setHadWrong(true);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= items.length) {
      onFinish(score, items.length);
    } else {
      setIdx((i) => i + 1);
      setPlaced([]);
      setTyped('');
      setShowAnswer(false);
      setHadWrong(false);
      setStatus(null);
    }
  };

  return (
    <div className="db-play-stage">
      <div className="db-play-topbar">
        <span className="db-play-step">Oración {idx + 1} de {items.length}</span>
        <div className="db-play-bar">
          <div style={{ width: `${((idx + (status === 'ok' ? 1 : 0)) / items.length) * 100}%` }} />
        </div>
      </div>

      <div className="db-play-prompt-card">
        <span className="db-play-eyebrow">
          {typingMode ? 'Escribe esta oración en inglés en el orden correcto' : 'Arma esta oración en inglés'}
        </span>
        <h4>{current.promptEs}</h4>
      </div>

      {typingMode ? (
        <>
          <div className="db-order-ref-wrap">
            <span className="db-order-ref-label">Palabras desordenadas (guía):</span>
            <div className="db-order-bank">
              {scrambled.map((tile) => (
                <span key={tile.id} className="db-word-chip db-word-chip--ref">
                  {tile.word}
                </span>
              ))}
            </div>
          </div>

          <form onSubmit={handleCheck} className="db-dictation-form">
            <input
              type="text"
              className={`db-dictation-input ${status === 'ok' ? 'is-ok' : status === 'err' ? 'is-err' : ''}`}
              value={typed}
              onChange={(e) => {
                setTyped(e.target.value);
                if (status === 'err') setStatus(null);
              }}
              placeholder="Escribe la oración completa en inglés..."
              disabled={status === 'ok'}
              autoFocus
            />
            {status !== 'ok' ? (
              <button type="submit" className="db-btn db-btn--primary" disabled={!typed.trim()}>
                Comprobar
              </button>
            ) : (
              <button type="button" className="db-btn db-btn--primary" onClick={handleNext}>
                {idx + 1 >= items.length ? 'Ver resultado' : 'Siguiente oración'}
              </button>
            )}
          </form>

          {status === 'err' && (
            <div className="db-play-feedback db-play-feedback--err">
              <span>
                Revisa el orden o la escritura (puedes usar forma completa o contracción).
                {showAnswer && (
                  <>
                    {' '}Respuesta esperada: <strong>{expectedText}</strong>
                  </>
                )}
              </span>
              {!showAnswer && (
                <button
                  type="button"
                  className="db-btn db-btn--outline db-btn--sm"
                  onClick={() => setShowAnswer(true)}
                >
                  Ver respuesta
                </button>
              )}
            </div>
          )}

          {status === 'ok' && (
            <div className="db-play-feedback db-play-feedback--ok">
              <CheckCircle2 size={17} />
              <span>¡Perfecto! <strong>{expectedText}</strong></span>
              <button type="button" className="db-icon-audio" onClick={() => speakEnglish(expectedText)} title="Escuchar">
                <Volume2 size={15} />
              </button>
            </div>
          )}
        </>
      ) : (
        <>
          <div className={`db-order-dropzone ${status === 'ok' ? 'is-ok' : status === 'err' ? 'is-err' : ''}`}>
            {placed.length === 0 ? (
              <span className="db-order-placeholder">Toca las palabras de abajo en orden...</span>
            ) : (
              placed.map((tileIdx, posIdx) => (
                <button
                  key={`placed-${tileIdx}`}
                  type="button"
                  className="db-word-chip db-word-chip--placed"
                  onClick={() => handleRemoveTile(posIdx)}
                >
                  {scrambled[tileIdx]?.word}
                </button>
              ))
            )}
          </div>

          <div className="db-order-bank">
            {scrambled.map((tile, tileIdx) => {
              const used = placed.includes(tileIdx);
              return (
                <button
                  key={tile.id}
                  type="button"
                  disabled={used}
                  className={`db-word-chip ${used ? 'is-used' : ''}`}
                  onClick={() => handleAddTile(tileIdx)}
                >
                  {tile.word}
                </button>
              );
            })}
          </div>

          {status === 'err' && (
            <div className="db-play-feedback db-play-feedback--err">
              Revisa el orden (recuerda: Quién + To be + complemento). Toca una ficha para quitarla.
            </div>
          )}

          {status === 'ok' && (
            <div className="db-play-feedback db-play-feedback--ok">
              <CheckCircle2 size={17} />
              <span>¡Perfecto! <strong>{expectedText}</strong></span>
              <button type="button" className="db-icon-audio" onClick={() => speakEnglish(expectedText)} title="Escuchar">
                <Volume2 size={15} />
              </button>
            </div>
          )}

          <div className="db-play-actions">
            <button
              type="button"
              className="db-btn db-btn--outline db-btn--sm"
              onClick={() => {
                setPlaced([]);
                setStatus(null);
              }}
              disabled={placed.length === 0 || status === 'ok'}
            >
              <RotateCcw size={14} />
              <span>Limpiar</span>
            </button>

            {status !== 'ok' ? (
              <button
                type="button"
                className="db-btn db-btn--primary"
                onClick={handleCheck}
                disabled={placed.length !== scrambled.length}
              >
                Comprobar
              </button>
            ) : (
              <button type="button" className="db-btn db-btn--primary" onClick={handleNext}>
                {idx + 1 >= items.length ? 'Ver resultado' : 'Siguiente oración'}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* ===========================
   2. COMPLETA LA ORACIÓN
=========================== */
function FillBlankGame({ items, typingMode = false, onFinish }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [typed, setTyped] = useState('');
  const [checkedStatus, setCheckedStatus] = useState(null); // 'ok' | 'err' | null (typing mode)
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [hadWrong, setHadWrong] = useState(false);

  const current = items[idx];
  const shuffledOpts = useMemo(
    () => (current ? shuffleDeterministic(current.options, idx + 5) : []),
    [current, idx]
  );

  if (!current) return null;

  const isCorrect = typingMode ? checkedStatus === 'ok' : picked === current.answer;
  const fullSentence = `${current.sentenceBefore}${current.answer}${current.sentenceAfter}`;

  const handlePick = (opt) => {
    if (isCorrect) return;
    setPicked(opt);
    if (opt === current.answer) {
      if (!hadWrong) setScore((s) => s + 1);
      speakEnglish(fullSentence);
    } else {
      setHadWrong(true);
    }
  };

  const handleTypingCheck = (e) => {
    e.preventDefault();
    if (isCorrect) {
      handleNext();
      return;
    }
    const cleanInput = typed.trim();
    if (!cleanInput) return;

    const acceptedList = [current.answer, ...(current.acceptedAnswers || [])];
    const directMatch = acceptedList.some(
      (ans) => canonicalizeEnglish(cleanInput) === canonicalizeEnglish(ans)
    );
    const sentenceMatch =
      canonicalizeEnglish(`${current.sentenceBefore}${cleanInput}${current.sentenceAfter}`) ===
      canonicalizeEnglish(fullSentence);

    if (directMatch || sentenceMatch) {
      setCheckedStatus('ok');
      if (!hadWrong) setScore((s) => s + 1);
      speakEnglish(fullSentence);
    } else {
      setCheckedStatus('err');
      setHadWrong(true);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= items.length) {
      onFinish(score, items.length);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
      setTyped('');
      setCheckedStatus(null);
      setShowAnswer(false);
      setHadWrong(false);
    }
  };

  const slotText = typingMode ? typed.trim() || '_____' : picked || '_____';
  const slotHasErr = typingMode ? checkedStatus === 'err' : Boolean(picked && !isCorrect);

  return (
    <div className="db-play-stage">
      <div className="db-play-topbar">
        <span className="db-play-step">Ejercicio {idx + 1} de {items.length}</span>
        <div className="db-play-bar">
          <div style={{ width: `${((idx + (isCorrect ? 1 : 0)) / items.length) * 100}%` }} />
        </div>
      </div>

      <div className="db-play-prompt-card">
        <span className="db-play-eyebrow">{current.hintEs}</span>
        <h4 className="db-fill-sentence">
          {current.sentenceBefore}
          <span className={`db-fill-slot ${isCorrect ? 'is-ok' : slotHasErr ? 'is-err' : ''}`}>
            {slotText}
          </span>
          {current.sentenceAfter}
        </h4>
      </div>

      {typingMode ? (
        <form onSubmit={handleTypingCheck} className="db-dictation-form">
          <input
            type="text"
            className={`db-dictation-input ${isCorrect ? 'is-ok' : checkedStatus === 'err' ? 'is-err' : ''}`}
            value={typed}
            onChange={(e) => {
              setTyped(e.target.value);
              if (checkedStatus === 'err') setCheckedStatus(null);
            }}
            placeholder="Escribe la palabra que falta en inglés..."
            disabled={isCorrect}
            autoFocus
          />
          {!isCorrect ? (
            <button type="submit" className="db-btn db-btn--primary" disabled={!typed.trim()}>
              Comprobar
            </button>
          ) : (
            <button type="button" className="db-btn db-btn--primary" onClick={handleNext}>
              {idx + 1 >= items.length ? 'Finalizar juego' : 'Siguiente'}
            </button>
          )}
        </form>
      ) : (
        <div className="db-fill-options">
          {shuffledOpts.map((opt) => {
            const isChosen = picked === opt;
            const cls = isChosen
              ? opt === current.answer
                ? 'is-ok'
                : 'is-err'
              : '';
            return (
              <button
                key={opt}
                type="button"
                className={`db-fill-pill ${cls}`}
                onClick={() => handlePick(opt)}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {slotHasErr && (
        <div className="db-play-feedback db-play-feedback--err">
          <span>
            Casi. Piensa en el sujeto o el dueño y vuelve a intentarlo.
            {typingMode && showAnswer && (
              <>
                {' '}Respuesta: <strong>{current.answer}</strong>
              </>
            )}
          </span>
          {typingMode && !showAnswer && (
            <button
              type="button"
              className="db-btn db-btn--outline db-btn--sm"
              onClick={() => setShowAnswer(true)}
            >
              Ver respuesta
            </button>
          )}
        </div>
      )}

      {isCorrect && (
        <div className="db-play-feedback db-play-feedback--ok">
          <CheckCircle2 size={17} />
          <span>{current.explanation}</span>
          <button type="button" className="db-icon-audio" onClick={() => speakEnglish(fullSentence)}>
            <Volume2 size={15} />
          </button>
        </div>
      )}

      {!typingMode && (
        <div className="db-play-actions db-play-actions--end">
          <button
            type="button"
            className="db-btn db-btn--primary"
            disabled={!isCorrect}
            onClick={handleNext}
          >
            {idx + 1 >= items.length ? 'Finalizar juego' : 'Siguiente'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ===========================
   3. EMPAREJAR ORACIONES / PALABRAS
=========================== */
function MatchPairsGame({ items, onFinish }) {
  const ROUND_SIZE = 4;
  const totalRounds = Math.max(1, Math.ceil(items.length / ROUND_SIZE));
  const [round, setRound] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongPair, setWrongPair] = useState(null);
  const [mistakes, setMistakes] = useState(0);

  const roundItems = useMemo(() => {
    const start = round * ROUND_SIZE;
    return items.slice(start, start + ROUND_SIZE);
  }, [items, round]);

  const rightOrder = useMemo(
    () => shuffleDeterministic(roundItems, round + 4),
    [roundItems, round]
  );

  const allRoundMatched = matchedIds.length === roundItems.length && roundItems.length > 0;

  const handleSelectLeft = (id, text) => {
    if (matchedIds.includes(id)) return;
    setSelectedLeft(id);
    setWrongPair(null);
    speakEnglish(text);
  };

  const handleSelectRight = (rightId) => {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      setMatchedIds((prev) => [...prev, rightId]);
      setSelectedLeft(null);
      setWrongPair(null);
    } else {
      setWrongPair({ left: selectedLeft, right: rightId });
      setMistakes((m) => m + 1);
      setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
      }, 520);
    }
  };

  const handleNextRound = () => {
    if (round + 1 >= totalRounds) {
      const score = Math.max(1, items.length - Math.floor(mistakes / 2));
      onFinish(score, items.length);
    } else {
      setRound((r) => r + 1);
      setMatchedIds([]);
      setSelectedLeft(null);
      setWrongPair(null);
    }
  };

  return (
    <div className="db-play-stage">
      <div className="db-play-topbar">
        <span className="db-play-step">
          Ronda {round + 1} de {totalRounds} · Une inglés con español
        </span>
        <div className="db-play-bar">
          <div style={{ width: `${((round + matchedIds.length / roundItems.length) / totalRounds) * 100}%` }} />
        </div>
      </div>

      <div className="db-match-grid">
        <div className="db-match-col">
          <span className="db-match-col__head">Inglés</span>
          {roundItems.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedLeft === item.id;
            const isWrong = wrongPair?.left === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                className={`db-match-tile ${isMatched ? 'is-matched' : ''} ${isSelected ? 'is-selected' : ''} ${isWrong ? 'is-wrong' : ''}`}
                onClick={() => handleSelectLeft(item.id, item.en)}
              >
                <Volume2 size={13} className="db-match-audio" />
                <span>{item.en}</span>
              </button>
            );
          })}
        </div>

        <div className="db-match-col">
          <span className="db-match-col__head">Español</span>
          {rightOrder.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isWrong = wrongPair?.right === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                className={`db-match-tile ${isMatched ? 'is-matched' : ''} ${isWrong ? 'is-wrong' : ''}`}
                onClick={() => handleSelectRight(item.id)}
              >
                <span>{item.es}</span>
              </button>
            );
          })}
        </div>
      </div>

      {allRoundMatched && (
        <div className="db-play-feedback db-play-feedback--ok">
          <CheckCircle2 size={17} />
          <span>¡Ronda completada! Todas las parejas coinciden.</span>
          <button type="button" className="db-btn db-btn--primary db-btn--sm" onClick={handleNextRound}>
            {round + 1 >= totalRounds ? 'Ver resultado' : 'Siguiente ronda'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ===========================
   4. TRADUCCIÓN EXPRÉS (CONTRARRELOJ) & QUIZ VOCAB
=========================== */
function SpeedTranslateGame({ items, timed = true, onFinish }) {
  const MAX_SECONDS = 12;
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(MAX_SECONDS);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  const current = items[idx];
  const promptText = current?.en || current?.word || '';
  const options = useMemo(
    () => (current ? shuffleDeterministic(current.options, idx + 3) : []),
    [current, idx]
  );

  useEffect(() => {
    if (!timed || picked !== null || !current) return undefined;
    if (timeLeft <= 0) {
      setPicked('__TIMEOUT__');
      return undefined;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timed, timeLeft, picked, current]);

  if (!current) return null;

  const isCorrect = picked === current.correct;

  const handlePick = (opt) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === current.correct) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (idx + 1 >= items.length) {
      onFinish(score, items.length);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
      setTimeLeft(MAX_SECONDS);
    }
  };

  return (
    <div className="db-play-stage">
      <div className="db-play-topbar">
        <span className="db-play-step">
          Reto {idx + 1} de {items.length} · Aciertos: {score}
        </span>
        {timed && (
          <span className={`db-timer-pill ${timeLeft <= 4 && picked === null ? 'is-urgent' : ''}`}>
            <Timer size={13} />
            {timeLeft}s
          </span>
        )}
      </div>

      {timed && (
        <div className="db-play-bar db-play-bar--timer">
          <div style={{ width: `${(timeLeft / MAX_SECONDS) * 100}%` }} />
        </div>
      )}

      <div className="db-play-prompt-card db-play-prompt-card--audio">
        <div>
          <span className="db-play-eyebrow">
            {timed ? 'Elige la traducción correcta antes de que acabe el tiempo' : '¿Qué significa o cuál es la respuesta correcta?'}
          </span>
          <h4>{promptText}</h4>
        </div>
        {(getAudioUrlForText(promptText) || !/[¿¡áéíóúñ]/i.test(promptText)) && (
          <button type="button" className="db-icon-audio db-icon-audio--lg" onClick={() => speakEnglish(promptText)}>
            <Volume2 size={18} />
          </button>
        )}
      </div>

      <div className="db-minigame__options">
        {options.map((opt, i) => {
          let extra = '';
          if (picked !== null) {
            if (opt === current.correct) extra = 'db-minigame__opt--correct';
            else if (opt === picked) extra = 'db-minigame__opt--wrong';
          }
          return (
            <button
              key={opt}
              type="button"
              className={`db-minigame__opt ${extra}`}
              onClick={() => handlePick(opt)}
            >
              <span className="db-minigame__letter">{String.fromCharCode(65 + i)}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className={`db-play-feedback ${isCorrect ? 'db-play-feedback--ok' : 'db-play-feedback--err'}`}>
          <span>
            {isCorrect
              ? '¡Exacto! Velocidad y precisión.'
              : picked === '__TIMEOUT__'
              ? `¡Tiempo agotado! Respuesta: "${current.correct}".`
              : `Respuesta correcta: "${current.correct}".`}
          </span>
          <button type="button" className="db-btn db-btn--primary db-btn--sm" onClick={handleNext}>
            {idx + 1 >= items.length ? 'Ver resultado' : 'Siguiente'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ===========================
   5. DICTADO: ESCUCHA Y ESCRIBE (Watch Party)
=========================== */
function DictationGame({ items, onFinish }) {
  const [idx, setIdx] = useState(0);
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState(null); // 'ok' | 'err' | null
  const [score, setScore] = useState(0);

  const current = items[idx];
  if (!current) return null;

  const normalize = (s) =>
    s
      .toLowerCase()
      .replace(/[.,!?']/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const handleCheck = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    if (normalize(value) === normalize(current.en)) {
      setChecked('ok');
      setScore((s) => s + 1);
    } else {
      setChecked('err');
    }
  };

  const handleNext = () => {
    if (idx + 1 >= items.length) {
      onFinish(score, items.length);
    } else {
      setIdx((i) => i + 1);
      setValue('');
      setChecked(null);
    }
  };

  return (
    <div className="db-play-stage">
      <div className="db-play-topbar">
        <span className="db-play-step">Audio {idx + 1} de {items.length}</span>
      </div>

      <div className="db-play-prompt-card">
        <span className="db-play-eyebrow">Escucha y escribe en inglés · Pista: {current.hintEs}</span>
        <div className="db-dictation-btns">
          <button type="button" className="db-btn db-btn--primary db-btn--sm" onClick={() => speakEnglish(current.en, 0.95)}>
            <Volume2 size={15} />
            <span>Escuchar normal</span>
          </button>
          <button type="button" className="db-btn db-btn--outline db-btn--sm" onClick={() => speakEnglish(current.en, 0.7)}>
            <Headphones size={15} />
            <span>Escuchar lento</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleCheck} className="db-dictation-form">
        <input
          type="text"
          className="db-dictation-input"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (checked) setChecked(null);
          }}
          placeholder="Escribe la oración que escuchas..."
          autoFocus
        />
        <button type="submit" className="db-btn db-btn--primary" disabled={!value.trim()}>
          Comprobar
        </button>
      </form>

      {checked === 'ok' && (
        <div className="db-play-feedback db-play-feedback--ok">
          <CheckCircle2 size={17} />
          <span>¡Excelente oído! <strong>{current.en}</strong></span>
          <button type="button" className="db-btn db-btn--primary db-btn--sm" onClick={handleNext}>
            {idx + 1 >= items.length ? 'Ver resultado' : 'Siguiente'}
          </button>
        </div>
      )}

      {checked === 'err' && (
        <div className="db-play-feedback db-play-feedback--err">
          <span>Casi — escucha de nuevo o revisa: <strong>{current.en}</strong></span>
          <button type="button" className="db-btn db-btn--outline db-btn--sm" onClick={handleNext}>
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

/* ===========================
   GALERÍA + ORQUESTADOR DE JUEGOS
=========================== */
export function LessonGamesHub({
  gameIds,
  datasets,
  completedGameIds = [],
  onCompleteGame,
  lessonFormat,
}) {
  const [activeGameId, setActiveGameId] = useState(null);
  const [result, setResult] = useState(null); // { score, total }

  const activeMeta = activeGameId ? LESSON_GAMES_CATALOG[activeGameId] : null;
  const activeItems = activeGameId ? datasets[activeGameId] || [] : [];

  const handleFinish = (score, total) => {
    setResult({ score, total });
    if (activeGameId) {
      onCompleteGame?.(activeGameId);
    }
  };

  if (!activeGameId) {
    return (
      <div className="db-games-gallery-wrap">
        <div className="db-games-gallery-head">
          <div>
            <h4>Juegos de {lessonFormat}</h4>
            <p>Practica exactamente la habilidad de esta clase con juegos interactivos en inglés.</p>
          </div>
          <span className="db-games-count-badge">
            {gameIds.filter((id) => completedGameIds.includes(id)).length}/{gameIds.length} jugados
          </span>
        </div>

        <div className="db-games-grid">
          {gameIds.map((gid) => {
            const meta = LESSON_GAMES_CATALOG[gid];
            const items = datasets[gid] || [];
            if (!meta || items.length === 0) return null;
            const isDone = completedGameIds.includes(gid);
            const isWords = meta.unitLabel === 'palabras';
            return (
              <div
                key={gid}
                className={`db-game-card ${isDone ? 'db-game-card--done' : ''}`}
              >
                <div className="db-game-card__top">
                  <div className="db-game-card__icon" style={{ background: meta.tint }}>
                    <GameIcon name={meta.icon} color={meta.iconColor} />
                  </div>
                  <div className="db-game-card__copy">
                    <div className="db-game-card__title-row">
                      <h5>{meta.title}</h5>
                      {isDone && (
                        <span className="db-game-card__check" title="Completado">
                          <Check size={12} strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <p>
                      {lessonFormat === 'Grammar Build' && gid === 'order'
                        ? 'Escribe la oración en inglés en el orden gramatical correcto.'
                        : lessonFormat === 'Grammar Build' && gid === 'fill'
                        ? 'Falta una palabra clave en la oración: escríbela desde el teclado.'
                        : meta.description}
                    </p>
                  </div>
                </div>

                <div className="db-game-card__bottom">
                  <span className="db-game-card__pill">
                    {isWords ? <BookOpen size={12} /> : <MessageSquare size={12} />}
                    {items.length} {meta.unitLabel}
                  </span>
                  <button
                    type="button"
                    className="db-game-card__play"
                    onClick={() => {
                      setActiveGameId(gid);
                      setResult(null);
                    }}
                  >
                    {isDone ? 'Jugar otra vez' : 'Jugar'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="db-game-runner">
      <div className="db-game-runner__bar">
        <button
          type="button"
          className="db-minigame__back"
          onClick={() => {
            setActiveGameId(null);
            setResult(null);
          }}
        >
          <ArrowLeft size={14} />
          <span>Volver a los juegos</span>
        </button>
        <span className="db-game-runner__title">{activeMeta?.title}</span>
      </div>

      {result ? (
        <div className="db-game-result">
          <div className="db-game-result__badge">
            <Sparkles size={26} color="#25B8B0" />
          </div>
          <h4>¡Juego completado!</h4>
          <p>
            Lograste <strong>{result.score} de {result.total}</strong> en <strong>{activeMeta?.title}</strong>.
          </p>
          <div className="db-game-result__actions">
            <button
              type="button"
              className="db-btn db-btn--outline"
              onClick={() => setResult(null)}
            >
              <RotateCcw size={14} />
              <span>Repetir juego</span>
            </button>
            <button
              type="button"
              className="db-btn db-btn--primary"
              onClick={() => {
                setActiveGameId(null);
                setResult(null);
              }}
            >
              <span>Elegir otro juego</span>
            </button>
          </div>
        </div>
      ) : activeGameId === 'order' ? (
        <OrderSentenceGame
          items={activeItems}
          typingMode={lessonFormat === 'Grammar Build'}
          onFinish={handleFinish}
        />
      ) : activeGameId === 'fill' ? (
        <FillBlankGame
          items={activeItems}
          typingMode={lessonFormat === 'Grammar Build'}
          onFinish={handleFinish}
        />
      ) : activeGameId === 'matchSentences' || activeGameId === 'matchWords' ? (
        <MatchPairsGame items={activeItems} onFinish={handleFinish} />
      ) : activeGameId === 'speedTranslate' ? (
        <SpeedTranslateGame items={activeItems} timed={true} onFinish={handleFinish} />
      ) : activeGameId === 'vocabQuiz' ? (
        <SpeedTranslateGame items={activeItems} timed={false} onFinish={handleFinish} />
      ) : activeGameId === 'dictation' ? (
        <DictationGame items={activeItems} onFinish={handleFinish} />
      ) : null}
    </div>
  );
}
