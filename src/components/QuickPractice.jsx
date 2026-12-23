import React, { useState, useMemo } from 'react';
import {
  Zap,
  Volume2,
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  Trophy,
  Sparkles,
} from 'lucide-react';
import { VOCABULARY_BANK } from '../data/vocabularyData';
import { speakEnglish } from './lesson/GrammarBuildGames';

function buildQuickRound(unlockedWords, seed) {
  const pool = unlockedWords.length >= 4 ? unlockedWords : VOCABULARY_BANK.slice(0, 8);
  const shuffled = [...pool].sort((a, b) => {
    const ha = (a.id.charCodeAt(a.id.length - 1) + seed * 7) % 19;
    const hb = (b.id.charCodeAt(b.id.length - 1) + seed * 7) % 19;
    return ha - hb;
  });

  const selected = shuffled.slice(0, Math.min(5, shuffled.length));

  return selected.map((item, idx) => {
    const distractors = pool
      .filter((other) => other.id !== item.id)
      .slice(0, 2)
      .map((other) => other.translation);
    const allOptions = [item.translation, ...distractors];
    // Rotación determinística para que la correcta no siempre sea la primera
    const shift = (idx + seed) % allOptions.length;
    const options = allOptions.map((_, i) => allOptions[(i + shift) % allOptions.length]);
    const correctIndex = options.indexOf(item.translation);

    return {
      id: `${item.id}-${seed}-${idx}`,
      word: item.word,
      ipa: item.ipa,
      example: item.example,
      category: item.category,
      options,
      correctIndex,
    };
  });
}

/**
 * Vista "Práctica — Repaso Relámpago (3 min)":
 * Mezcla preguntas rápidas únicamente de las clases ya completadas para reforzar memoria.
 */
export function QuickPractice({ completedSet, onGoToBridge, onGoToVocab }) {
  const [roundSeed, setRoundSeed] = useState(1);
  const [stepIndex, setStepIndex] = useState(0);
  const [pickedIndex, setPickedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const unlockedWords = useMemo(
    () => VOCABULARY_BANK.filter((item) => completedSet.has(item.lessonId)),
    [completedSet]
  );

  const questions = useMemo(
    () => buildQuickRound(unlockedWords, roundSeed),
    [unlockedWords, roundSeed]
  );

  const current = questions[stepIndex];
  const answered = pickedIndex !== null;
  const isCorrect = answered && pickedIndex === current?.correctIndex;

  const handlePick = (idx) => {
    if (answered) return;
    setPickedIndex(idx);
    if (idx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (stepIndex + 1 < questions.length) {
      setStepIndex((i) => i + 1);
      setPickedIndex(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setRoundSeed((s) => s + 1);
    setStepIndex(0);
    setPickedIndex(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <main className="db-hub">
      <div className="db-hub__container db-hub__container--narrow">
        <header className="db-hub__header">
          <div>
            <span className="db-hub__eyebrow">
              <Zap size={14} /> REPASO RELÁMPAGO · 3 MIN
            </span>
            <h1>Práctica inteligente</h1>
            <p>
              Refuerza rápidamente las expresiones que ya desbloqueaste en tus clases completadas ({unlockedWords.length} palabras activas).
            </p>
          </div>
          <button type="button" className="db-btn db-btn--outline" onClick={onGoToVocab}>
            Ver Baúl de Palabras
          </button>
        </header>

        {!finished && current ? (
          <section className="db-practice-card">
            <div className="db-practice-card__progress">
              <div className="db-practice-bar">
                <div
                  className="db-practice-bar__fill"
                  style={{ width: `${((stepIndex + (answered ? 1 : 0)) / questions.length) * 100}%` }}
                />
              </div>
              <span>
                Pregunta {stepIndex + 1} de {questions.length}
              </span>
            </div>

            <div className="db-practice-prompt">
              <span className="db-vocab-card__meta">{current.category}</span>
              <div className="db-practice-word-row">
                <h2>{current.word}</h2>
                <button
                  type="button"
                  className="db-audio-btn db-audio-btn--lg"
                  title="Escuchar pronunciación"
                  onClick={() => speakEnglish(current.word)}
                >
                  <Volume2 size={18} />
                </button>
              </div>
              <span className="db-vocab-card__ipa">{current.ipa}</span>
              <p className="db-practice-example">“{current.example}”</p>
            </div>

            <p className="db-practice-question">¿Cuál es el significado correcto?</p>

            <div className="db-minigame__options">
              {current.options.map((opt, idx) => {
                let stateClass = '';
                if (answered) {
                  if (idx === current.correctIndex) stateClass = 'db-minigame__opt--correct';
                  else if (idx === pickedIndex) stateClass = 'db-minigame__opt--wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`db-minigame__opt ${stateClass}`}
                    onClick={() => handlePick(idx)}
                  >
                    <span className="db-minigame__letter">{String.fromCharCode(65 + idx)}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {answered && (
              <div
                className={`db-minigame__feedback ${
                  isCorrect ? 'db-minigame__feedback--ok' : 'db-minigame__feedback--err'
                }`}
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 size={17} />
                    <span>¡Correcto! Excelente memoria activa.</span>
                  </>
                ) : (
                  <span>
                    Respuesta correcta: <strong>{current.options[current.correctIndex]}</strong>
                  </span>
                )}
                <button
                  type="button"
                  className="db-btn db-btn--primary db-btn--sm"
                  onClick={handleNext}
                >
                  <span>{stepIndex + 1 < questions.length ? 'Siguiente' : 'Ver resultado'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </section>
        ) : (
          <section className="db-practice-summary">
            <div className="db-practice-summary__icon">
              <Trophy size={34} color="#F29F38" />
            </div>
            <h2>¡Repaso relámpago completado!</h2>
            <p>
              Acertaste <strong>{score} de {questions.length}</strong> expresiones desbloqueadas en tu ruta de DaniBridge.
            </p>
            <div className="db-practice-summary__actions">
              <button type="button" className="db-btn db-btn--outline" onClick={handleRestart}>
                <RotateCcw size={15} />
                <span>Nuevo repaso</span>
              </button>
              <button type="button" className="db-btn db-btn--primary" onClick={onGoToBridge}>
                <Sparkles size={15} />
                <span>Volver al Puente</span>
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
