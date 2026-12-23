import { useRef, useState, useEffect, useCallback } from 'react';
import { WORLD_HEIGHT } from '../data/mapGeometry';

const DRAG_CLICK_THRESHOLD = 5; // px: >5px se interpreta estrictamente como arrastre
const FRICTION = 0.88; // Inercia suave (~0.25s de desaceleración a 60fps)
const ELASTIC_LIMIT = 90; // Tope elástico suave en los extremos

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Motor de cámara horizontal 2D a 60 fps para PC.
 * Soporta arrastre con inercia, topes elásticos, rueda/trackpad,
 * transiciones animadas suaves y atajos de teclado.
 */
export function useCamera({
  containerRef,
  worldWidth,
  initialFocusWorldX,
  onClearSelection,
  onFocusActiveLesson,
}) {
  const [viewport, setViewport] = useState({ width: 1280, height: 720 });
  const [cameraX, setCameraX] = useState(0); // Coordenada worldX del borde izquierdo visible
  const [isDragging, setIsDragging] = useState(false);

  const scale = viewport.height > 0 ? viewport.height / WORLD_HEIGHT : 1;
  const visibleWorldWidth = viewport.width / scale;
  const maxCameraX = Math.max(0, worldWidth - visibleWorldWidth);

  const stateRef = useRef({
    x: 0,
    vx: 0,
    isPointerDown: false,
    isDragging: false,
    didDrag: false,
    startClientX: 0,
    startClientY: 0,
    lastClientX: 0,
    lastTime: 0,
    anim: null, // { from, to, startTime, duration }
    initialized: false,
    maxCameraX: 0,
    scale: 1,
  });

  stateRef.current.maxCameraX = maxCameraX;
  stateRef.current.scale = scale;

  // Observar tamaño del lienzo central
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewport({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerRef]);

  const clampX = useCallback((x) => {
    const max = stateRef.current.maxCameraX;
    return Math.max(0, Math.min(max, x));
  }, []);

  // Posicionamiento inicial centrando la clase activa
  useEffect(() => {
    if (
      !stateRef.current.initialized &&
      viewport.width > 0 &&
      viewport.height > 0 &&
      typeof initialFocusWorldX === 'number'
    ) {
      const target = clampX(initialFocusWorldX - visibleWorldWidth / 2);
      stateRef.current.x = target;
      stateRef.current.initialized = true;
      setCameraX(target);
    }
  }, [viewport.width, viewport.height, initialFocusWorldX, visibleWorldWidth, clampX]);

  // Mantener dentro de límites al redimensionar la ventana
  useEffect(() => {
    if (!stateRef.current.initialized) return;
    const clamped = clampX(stateRef.current.x);
    if (clamped !== stateRef.current.x) {
      stateRef.current.x = clamped;
      setCameraX(clamped);
    }
  }, [maxCameraX, clampX]);

  // Bucle principal de física y animación a 60 fps
  useEffect(() => {
    let rafId = 0;

    const tick = (now) => {
      const s = stateRef.current;
      let changed = false;

      if (s.anim) {
        const elapsed = now - s.anim.startTime;
        const t = Math.min(1, elapsed / s.anim.duration);
        const eased = easeOutCubic(t);
        s.x = s.anim.from + (s.anim.to - s.anim.from) * eased;
        changed = true;
        if (t >= 1) {
          s.x = s.anim.to;
          s.anim = null;
        }
      } else if (!s.isPointerDown) {
        // Inercia tras soltar arrastre
        if (Math.abs(s.vx) > 0.15) {
          s.x += s.vx;
          s.vx *= FRICTION;
          changed = true;
        } else {
          s.vx = 0;
        }

        // Retorno elástico suave en los extremos
        if (s.x < 0) {
          s.x *= 0.78;
          s.vx *= 0.5;
          if (Math.abs(s.x) < 0.35) s.x = 0;
          changed = true;
        } else if (s.x > s.maxCameraX) {
          const overshoot = s.x - s.maxCameraX;
          s.x = s.maxCameraX + overshoot * 0.78;
          s.vx *= 0.5;
          if (overshoot < 0.35) s.x = s.maxCameraX;
          changed = true;
        }
      }

      if (changed) {
        setCameraX(s.x);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  /**
   * Desplazamiento animado suave hacia una coordenada worldX centrada en pantalla.
   */
  const panToWorldX = useCallback(
    (targetWorldX, duration = 700) => {
      const s = stateRef.current;
      const curVisibleW = viewport.width / (s.scale || 1);
      const target = clampX(targetWorldX - curVisibleW / 2);
      s.vx = 0;
      s.anim = {
        from: s.x,
        to: target,
        startTime: performance.now(),
        duration,
      };
    },
    [viewport.width, clampX]
  );

  /**
   * Desplazamiento relativo suave en unidades de mundo (usado para micro-paneos o flechas).
   */
  const panByWorldDelta = useCallback(
    (deltaWorldX, duration = 260) => {
      const s = stateRef.current;
      const base = s.anim ? s.anim.to : s.x;
      const target = clampX(base + deltaWorldX);
      s.vx = 0;
      s.anim = {
        from: s.x,
        to: target,
        startTime: performance.now(),
        duration,
      };
    },
    [clampX]
  );

  // Handlers de mouse (Panning horizontal con botón izquierdo)
  const handlePointerDown = useCallback((e) => {
    if (e.button !== 0) return;
    // No iniciar arrastre si el usuario hizo clic dentro de controles o tarjeta flotante
    if (e.target.closest('[data-camera-ignore="true"]')) return;

    const s = stateRef.current;
    s.isPointerDown = true;
    s.isDragging = false;
    s.didDrag = false;
    s.anim = null;
    s.vx = 0;
    s.startClientX = e.clientX;
    s.startClientY = e.clientY;
    s.lastClientX = e.clientX;
    s.lastTime = performance.now();
  }, []);

  useEffect(() => {
    const handlePointerMove = (e) => {
      const s = stateRef.current;
      if (!s.isPointerDown) return;

      const totalDx = e.clientX - s.startClientX;
      const totalDy = e.clientY - s.startClientY;
      const dist = Math.hypot(totalDx, totalDy);

      if (!s.isDragging && dist > DRAG_CLICK_THRESHOLD) {
        s.isDragging = true;
        s.didDrag = true;
        setIsDragging(true);
      }

      if (s.isDragging) {
        const now = performance.now();
        const dt = Math.max(1, now - s.lastTime);
        const dxScreen = e.clientX - s.lastClientX;
        // Arrastrar a la izquierda avanza hacia la derecha
        let dxWorld = -dxScreen / (s.scale || 1);

        // Resistencia elástica al pasar los límites
        if ((s.x < 0 && dxWorld < 0) || (s.x > s.maxCameraX && dxWorld > 0)) {
          dxWorld *= 0.28;
        }

        s.x = Math.max(-ELASTIC_LIMIT, Math.min(s.maxCameraX + ELASTIC_LIMIT, s.x + dxWorld));
        s.vx = (dxWorld / dt) * 16.6;
        s.lastClientX = e.clientX;
        s.lastTime = now;
        setCameraX(s.x);
      }
    };

    const handlePointerUp = () => {
      const s = stateRef.current;
      if (!s.isPointerDown) return;
      s.isPointerDown = false;
      if (s.isDragging) {
        s.isDragging = false;
        setIsDragging(false);
        // Mantener didDrag activo durante este frame para bloquear el click sintético
        setTimeout(() => {
          stateRef.current.didDrag = false;
        }, 40);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  // Rueda del mouse (vertical -> horizontal) y trackpad horizontal nativo
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (e.target.closest('[data-camera-ignore="true"]')) return;
      e.preventDefault();

      const s = stateRef.current;
      s.anim = null;
      s.vx = 0;

      // Soporta trackpad horizontal (deltaX) y rueda vertical (deltaY)
      const dominantDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const worldDelta = (dominantDelta * 1.15) / (s.scale || 1);
      s.x = clampX(s.x + worldDelta);
      setCameraX(s.x);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [containerRef, clampX]);

  // Atajos de teclado: ←, →, Espacio, Esc
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.isContentEditable
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        panByWorldDelta(320, 280);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        panByWorldDelta(-320, 280);
      } else if (e.key === ' ') {
        e.preventDefault();
        onFocusActiveLesson?.();
      } else if (e.key === 'Escape') {
        onClearSelection?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [panByWorldDelta, onFocusActiveLesson, onClearSelection]);

  const wasDragged = useCallback(() => stateRef.current.didDrag, []);

  /**
   * Convierte una coordenada del mundo SVG a coordenadas (px) dentro del contenedor.
   */
  const worldToScreen = useCallback(
    (worldX, worldY) => ({
      x: (worldX - cameraX) * scale,
      y: worldY * scale,
    }),
    [cameraX, scale]
  );

  return {
    viewport,
    scale,
    cameraX,
    visibleWorldWidth,
    maxCameraX,
    isDragging,
    handlePointerDown,
    panToWorldX,
    panByWorldDelta,
    wasDragged,
    worldToScreen,
  };
}
