import { useRef, useState, useEffect, useCallback } from 'react';
import { WORLD_HEIGHT, TILE_WIDTH } from '../data/mapGeometry';

const DRAG_CLICK_THRESHOLD = 5; // px: >5px se interpreta estrictamente como arrastre
const FRICTION = 0.88; // Inercia suave (~0.25s de desaceleración a 60fps)
const ELASTIC_LIMIT = 90; // Tope elástico suave en los extremos
const MIN_ZOOM = 1;
const MAX_ZOOM = 2.4;
const BRIDGE_FOCUS_Y = 445; // Centro vertical del puente, nodos y personaje en mundo 1440x810

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Motor de cámara 2D a 60 fps para PC, Tablet y Celular.
 * Soporta arrastre con inercia, topes elásticos, rueda/trackpad,
 * pinch-to-zoom con dos dedos (zoom in / zoom out), paneo vertical al hacer zoom,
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
  const [cameraY, setCameraY] = useState(0); // Coordenada worldY del borde superior visible
  const [zoom, setZoom] = useState(1); // Factor de zoom (1 = vista panorámica completa)
  const [isDragging, setIsDragging] = useState(false);

  const heightScale = viewport.height > 0 ? viewport.height / WORLD_HEIGHT : 1;
  const widthScale = viewport.width > 0 ? viewport.width / TILE_WIDTH : 1;
  // En teléfonos panorámicos (19.5:9 / 20:9 en horizontal), widthScale > heightScale:
  // usar el mayor garantiza que SIEMPRE se vea exactamente 1 solo puente grande de lado a lado.
  const baseScale = Math.max(heightScale, widthScale);
  const scale = baseScale * zoom;
  const visibleWorldWidth = viewport.width / scale;
  const visibleWorldHeight = viewport.height / scale;
  const maxCameraX = Math.max(0, worldWidth - visibleWorldWidth);
  const maxCameraY = Math.max(0, WORLD_HEIGHT - visibleWorldHeight);

  const stateRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    zoom: 1,
    isPointerDown: false,
    isDragging: false,
    isPinching: false,
    didDrag: false,
    startClientX: 0,
    startClientY: 0,
    lastClientX: 0,
    lastClientY: 0,
    lastTime: 0,
    anim: null, // { from, to, fromY, toY, startTime, duration }
    initialized: false,
    maxCameraX: 0,
    maxCameraY: 0,
    baseScale: 1,
    scale: 1,
    viewportWidth: 1280,
    viewportHeight: 720,
    pinchStartDist: 0,
    pinchStartZoom: 1,
    pinchWorldX: 0,
    pinchWorldY: 0,
  });

  stateRef.current.maxCameraX = maxCameraX;
  stateRef.current.maxCameraY = maxCameraY;
  stateRef.current.baseScale = baseScale;
  stateRef.current.scale = scale;
  stateRef.current.viewportWidth = viewport.width;
  stateRef.current.viewportHeight = viewport.height;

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

  const clampX = useCallback((x, customMaxX) => {
    const max = typeof customMaxX === 'number' ? customMaxX : stateRef.current.maxCameraX;
    return Math.max(0, Math.min(max, x));
  }, []);

  const clampY = useCallback((y, customMaxY) => {
    const max = typeof customMaxY === 'number' ? customMaxY : stateRef.current.maxCameraY;
    return Math.max(0, Math.min(max, y));
  }, []);

  // Posicionamiento inicial centrando el primer puente / clase activa (horizontal y verticalmente sobre el tablero)
  useEffect(() => {
    if (
      !stateRef.current.initialized &&
      viewport.width > 0 &&
      viewport.height > 0 &&
      typeof initialFocusWorldX === 'number'
    ) {
      const targetX = clampX(initialFocusWorldX - visibleWorldWidth / 2);
      const targetY = clampY(BRIDGE_FOCUS_Y - visibleWorldHeight / 2);
      stateRef.current.x = targetX;
      stateRef.current.y = targetY;
      stateRef.current.initialized = true;
      setCameraX(targetX);
      setCameraY(targetY);
    }
  }, [
    viewport.width,
    viewport.height,
    initialFocusWorldX,
    visibleWorldWidth,
    visibleWorldHeight,
    clampX,
    clampY,
  ]);

  // Mantener dentro de límites al redimensionar o cambiar zoom (y centrar en el puente al rotar el teléfono)
  useEffect(() => {
    if (!stateRef.current.initialized) return;
    const clampedX = clampX(stateRef.current.x);
    const desiredY =
      stateRef.current.zoom === 1 && stateRef.current.y === 0 && maxCameraY > 0
        ? clampY(BRIDGE_FOCUS_Y - visibleWorldHeight / 2)
        : clampY(stateRef.current.y);
    if (clampedX !== stateRef.current.x) {
      stateRef.current.x = clampedX;
      setCameraX(clampedX);
    }
    if (desiredY !== stateRef.current.y) {
      stateRef.current.y = desiredY;
      setCameraY(desiredY);
    }
  }, [maxCameraX, maxCameraY, visibleWorldHeight, clampX, clampY]);

  // Helper para aplicar un nuevo zoom anclado a un punto en pantalla (clientX, clientY)
  const applyZoomAtPoint = useCallback(
    (nextZoomRaw, clientX, clientY) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const s = stateRef.current;
      const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoomRaw));
      const nextScale = (s.baseScale || 1) * nextZoom;

      const localX = clientX - rect.left;
      const localY = clientY - rect.top;

      const focusWorldX = s.x + localX / (s.scale || 1);
      const focusWorldY = s.y + localY / (s.scale || 1);

      const nextVisW = rect.width / nextScale;
      const nextVisH = rect.height / nextScale;
      const nextMaxX = Math.max(0, worldWidth - nextVisW);
      const nextMaxY = Math.max(0, WORLD_HEIGHT - nextVisH);

      const nextX = clampX(focusWorldX - localX / nextScale, nextMaxX);
      const nextY = clampY(focusWorldY - localY / nextScale, nextMaxY);

      s.zoom = nextZoom;
      s.scale = nextScale;
      s.maxCameraX = nextMaxX;
      s.maxCameraY = nextMaxY;
      s.x = nextX;
      s.y = nextY;
      s.vx = 0;
      s.vy = 0;
      s.anim = null;

      setZoom(nextZoom);
      setCameraX(nextX);
      setCameraY(nextY);
    },
    [containerRef, worldWidth, clampX, clampY]
  );

  const resetZoom = useCallback(() => {
    const el = containerRef.current;
    if (!el) {
      stateRef.current.zoom = 1;
      stateRef.current.y = 0;
      setZoom(1);
      setCameraY(0);
      return;
    }
    const rect = el.getBoundingClientRect();
    applyZoomAtPoint(1, rect.left + rect.width / 2, rect.top + rect.height / 2);
  }, [containerRef, applyZoomAtPoint]);

  // Bucle principal de física y animación a 60 fps
  useEffect(() => {
    let rafId = 0;

    const tick = (now) => {
      const s = stateRef.current;
      let changedX = false;
      let changedY = false;

      if (s.anim) {
        const elapsed = now - s.anim.startTime;
        const t = Math.min(1, elapsed / s.anim.duration);
        const eased = easeOutCubic(t);
        s.x = s.anim.from + (s.anim.to - s.anim.from) * eased;
        changedX = true;
        if (typeof s.anim.toY === 'number') {
          s.y = s.anim.fromY + (s.anim.toY - s.anim.fromY) * eased;
          changedY = true;
        }
        if (t >= 1) {
          s.x = s.anim.to;
          if (typeof s.anim.toY === 'number') s.y = s.anim.toY;
          s.anim = null;
        }
      } else if (!s.isPointerDown && !s.isPinching) {
        // Inercia X
        if (Math.abs(s.vx) > 0.15) {
          s.x += s.vx;
          s.vx *= FRICTION;
          changedX = true;
        } else {
          s.vx = 0;
        }

        // Inercia Y (cuando hay zoom)
        if (Math.abs(s.vy) > 0.15 && s.maxCameraY > 0) {
          s.y = Math.max(0, Math.min(s.maxCameraY, s.y + s.vy));
          s.vy *= FRICTION;
          changedY = true;
        } else {
          s.vy = 0;
        }

        // Retorno elástico suave en los extremos X
        if (s.x < 0) {
          s.x *= 0.78;
          s.vx *= 0.5;
          if (Math.abs(s.x) < 0.35) s.x = 0;
          changedX = true;
        } else if (s.x > s.maxCameraX) {
          const overshoot = s.x - s.maxCameraX;
          s.x = s.maxCameraX + overshoot * 0.78;
          s.vx *= 0.5;
          if (overshoot < 0.35) s.x = s.maxCameraX;
          changedX = true;
        }
      }

      if (changedX) setCameraX(s.x);
      if (changedY) setCameraY(s.y);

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
      s.vy = 0;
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
      s.vy = 0;
      s.anim = {
        from: s.x,
        to: target,
        startTime: performance.now(),
        duration,
      };
    },
    [clampX]
  );

  // Handlers de mouse / 1 dedo (Panning con botón izquierdo o toque simple)
  const handlePointerDown = useCallback((e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (stateRef.current.isPinching) return;
    if (e.target.closest('[data-camera-ignore="true"]')) return;

    const s = stateRef.current;
    s.isPointerDown = true;
    s.isDragging = false;
    s.didDrag = false;
    s.anim = null;
    s.vx = 0;
    s.vy = 0;
    s.startClientX = e.clientX;
    s.startClientY = e.clientY;
    s.lastClientX = e.clientX;
    s.lastClientY = e.clientY;
    s.lastTime = performance.now();
  }, []);

  useEffect(() => {
    const handlePointerMove = (e) => {
      const s = stateRef.current;
      if (!s.isPointerDown || s.isPinching) return;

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
        const dyScreen = e.clientY - s.lastClientY;

        let dxWorld = -dxScreen / (s.scale || 1);
        if ((s.x < 0 && dxWorld < 0) || (s.x > s.maxCameraX && dxWorld > 0)) {
          dxWorld *= 0.28;
        }
        s.x = Math.max(-ELASTIC_LIMIT, Math.min(s.maxCameraX + ELASTIC_LIMIT, s.x + dxWorld));
        s.vx = (dxWorld / dt) * 16.6;
        s.lastClientX = e.clientX;
        setCameraX(s.x);

        if (s.maxCameraY > 0) {
          const dyWorld = -dyScreen / (s.scale || 1);
          s.y = clampY(s.y + dyWorld);
          s.vy = (dyWorld / dt) * 16.6;
          setCameraY(s.y);
        }

        s.lastClientY = e.clientY;
        s.lastTime = now;
      }
    };

    const handlePointerUp = () => {
      const s = stateRef.current;
      if (!s.isPointerDown) return;
      s.isPointerDown = false;
      if (s.isDragging) {
        s.isDragging = false;
        setIsDragging(false);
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
  }, [clampY]);

  // Pinch-to-zoom táctil con 2 dedos (celulares y tablets)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const getTouchDist = (t1, t2) =>
      Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    const handleTouchStart = (e) => {
      if (e.target.closest('[data-camera-ignore="true"]')) return;
      if (e.touches.length === 2) {
        e.preventDefault();
        const s = stateRef.current;
        const [t1, t2] = e.touches;
        const rect = el.getBoundingClientRect();
        const midX = (t1.clientX + t2.clientX) / 2;
        const midY = (t1.clientY + t2.clientY) / 2;

        s.isPinching = true;
        s.isPointerDown = false;
        s.isDragging = false;
        s.didDrag = true;
        s.anim = null;
        s.vx = 0;
        s.vy = 0;
        s.pinchStartDist = Math.max(10, getTouchDist(t1, t2));
        s.pinchStartZoom = s.zoom;
        s.pinchWorldX = s.x + (midX - rect.left) / (s.scale || 1);
        s.pinchWorldY = s.y + (midY - rect.top) / (s.scale || 1);
        setIsDragging(false);
      }
    };

    const handleTouchMove = (e) => {
      const s = stateRef.current;
      if (!s.isPinching || e.touches.length !== 2) return;
      e.preventDefault();

      const [t1, t2] = e.touches;
      const rect = el.getBoundingClientRect();
      const dist = getTouchDist(t1, t2);
      const midX = (t1.clientX + t2.clientX) / 2;
      const midY = (t1.clientY + t2.clientY) / 2;

      const nextZoom = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, s.pinchStartZoom * (dist / s.pinchStartDist))
      );
      const nextScale = (s.baseScale || 1) * nextZoom;
      const nextVisW = rect.width / nextScale;
      const nextVisH = rect.height / nextScale;
      const nextMaxX = Math.max(0, worldWidth - nextVisW);
      const nextMaxY = Math.max(0, WORLD_HEIGHT - nextVisH);

      const nextX = clampX(s.pinchWorldX - (midX - rect.left) / nextScale, nextMaxX);
      const nextY = clampY(s.pinchWorldY - (midY - rect.top) / nextScale, nextMaxY);

      s.zoom = nextZoom;
      s.scale = nextScale;
      s.maxCameraX = nextMaxX;
      s.maxCameraY = nextMaxY;
      s.x = nextX;
      s.y = nextY;

      setZoom(nextZoom);
      setCameraX(nextX);
      setCameraY(nextY);
    };

    const handleTouchEnd = (e) => {
      const s = stateRef.current;
      if (s.isPinching && e.touches.length < 2) {
        s.isPinching = false;
        setTimeout(() => {
          stateRef.current.didDrag = false;
        }, 80);
      }
    };

    el.addEventListener('touchstart', handleTouchStart, { passive: false });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd);
    el.addEventListener('touchcancel', handleTouchEnd);
    return () => {
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
      el.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [containerRef, worldWidth, clampX, clampY]);

  // Rueda del mouse (vertical -> horizontal), trackpad horizontal y Ctrl+Wheel (pinch trackpad)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (e.target.closest('[data-camera-ignore="true"]')) return;
      e.preventDefault();

      const s = stateRef.current;
      if (e.ctrlKey) {
        const factor = Math.exp(-e.deltaY * 0.006);
        applyZoomAtPoint(s.zoom * factor, e.clientX, e.clientY);
        return;
      }

      s.anim = null;
      s.vx = 0;

      const dominantDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const worldDelta = (dominantDelta * 1.15) / (s.scale || 1);
      s.x = clampX(s.x + worldDelta);
      setCameraX(s.x);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [containerRef, clampX, applyZoomAtPoint]);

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
      y: (worldY - cameraY) * scale,
    }),
    [cameraX, cameraY, scale]
  );

  return {
    viewport,
    scale,
    zoom,
    cameraX,
    cameraY,
    visibleWorldWidth,
    maxCameraX,
    isDragging,
    handlePointerDown,
    panToWorldX,
    panByWorldDelta,
    resetZoom,
    wasDragged,
    worldToScreen,
  };
}
