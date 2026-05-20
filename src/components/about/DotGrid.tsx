import { useRef, useEffect, useCallback, useMemo } from 'react';
import { gsap } from 'gsap';

import './DotGrid.css';

const throttle = (func: any, limit: number) => {
  let lastCall = 0;
  return function (this: any, ...args: any[]) {
    const now = performance.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      func.apply(this, args);
    }
  };
};

function hexToRgb(hex: string) {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return { r: 0, g: 0, b: 0 };
  return {
    r: parseInt(m[1], 16),
    g: parseInt(m[2], 16),
    b: parseInt(m[3], 16)
  };
}

const DotGrid = ({
  dotSize = 16,
  gap = 26,
  baseColor = '#5227FF',
  activeColor = '#5227FF',
  proximity = 150,
  speedTrigger = 100,
  shockRadius = 250,
  shockStrength = 5,
  maxSpeed = 5000,
  resistance = 750,
  returnDuration = 1.5,
  className = '',
  style = {}
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<any[]>([]);
  const pointerRef = useRef({
    x: -9999, // Start off-screen so no dots are active initially
    y: -9999,
    vx: 0,
    vy: 0,
    speed: 0,
    lastTime: 0,
    lastX: 0,
    lastY: 0
  });

  // RAF control: only run when needed
  const rafIdRef = useRef<number>(0);
  const isActiveRef = useRef(false); // true when pointer is near canvas
  const idleFramesRef = useRef(0);
  const IDLE_FRAMES_BEFORE_STOP = 90; // ~1.5s at 60fps

  const baseRgb = useMemo(() => hexToRgb(baseColor), [baseColor]);
  const activeRgb = useMemo(() => hexToRgb(activeColor), [activeColor]);

  const circlePath = useMemo(() => {
    if (typeof window === 'undefined' || !window.Path2D) return null;

    const p = new window.Path2D();
    p.arc(0, 0, dotSize / 2, 0, Math.PI * 2);
    return p;
  }, [dotSize]);

  const buildGrid = useCallback(() => {
    const wrap = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const { width, height } = wrap.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.scale(dpr, dpr);

    const cols = Math.floor((width + gap) / (dotSize + gap));
    const rows = Math.floor((height + gap) / (dotSize + gap));
    const cell = dotSize + gap;

    const gridW = cell * cols - gap;
    const gridH = cell * rows - gap;

    const extraX = width - gridW;
    const extraY = height - gridH;

    const startX = extraX / 2 + dotSize / 2;
    const startY = extraY / 2 + dotSize / 2;

    const dots = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const cx = startX + x * cell;
        const cy = startY + y * cell;
        dots.push({ cx, cy, xOffset: 0, yOffset: 0, _inertiaApplied: false });
      }
    }
    dotsRef.current = dots;
  }, [dotSize, gap]);

  // Draw one frame — returns true if any dot is "active" (colored differently)
  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !circlePath) return false;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const proxSq = proximity * proximity;
    const { x: px, y: py } = pointerRef.current;
    let anyActive = false;

    for (const dot of dotsRef.current) {
      const ox = dot.cx + dot.xOffset;
      const oy = dot.cy + dot.yOffset;
      const dx = dot.cx - px;
      const dy = dot.cy - py;
      const dsq = dx * dx + dy * dy;

      let fillStyle = baseColor;
      if (dsq <= proxSq) {
        anyActive = true;
        const dist = Math.sqrt(dsq);
        const t = 1 - dist / proximity;
        const r = Math.round(baseRgb.r + (activeRgb.r - baseRgb.r) * t);
        const g = Math.round(baseRgb.g + (activeRgb.g - baseRgb.g) * t);
        const b = Math.round(baseRgb.b + (activeRgb.b - baseRgb.b) * t);
        fillStyle = `rgb(${r},${g},${b})`;
      }

      // Also flag as active if the dot is still animating (offset non-zero)
      if (Math.abs(dot.xOffset) > 0.05 || Math.abs(dot.yOffset) > 0.05) {
        anyActive = true;
      }

      ctx.save();
      ctx.translate(ox, oy);
      ctx.fillStyle = fillStyle;
      ctx.fill(circlePath);
      ctx.restore();
    }

    return anyActive;
  }, [proximity, baseColor, activeRgb, baseRgb, circlePath]);

  const stopLoop = useCallback(() => {
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }
  }, []);

  const startLoop = useCallback(() => {
    if (rafIdRef.current) return; // Already running

    const loop = () => {
      const hasActivity = drawFrame();

      if (hasActivity) {
        idleFramesRef.current = 0;
      } else {
        idleFramesRef.current++;
      }

      // Stop the RAF if nothing is happening for long enough
      if (!isActiveRef.current && idleFramesRef.current >= IDLE_FRAMES_BEFORE_STOP) {
        rafIdRef.current = 0;
        return;
      }

      rafIdRef.current = requestAnimationFrame(loop);
    };

    idleFramesRef.current = 0;
    rafIdRef.current = requestAnimationFrame(loop);
  }, [drawFrame]);

  // Draw initial static frame (no animation needed on mount)
  useEffect(() => {
    if (!circlePath) return;
    drawFrame();
  }, [drawFrame, circlePath]);

  useEffect(() => {
    buildGrid();
    let ro: ResizeObserver | null = null;
    const hasResizeObserver = typeof ResizeObserver !== 'undefined';
    if (hasResizeObserver) {
      ro = new ResizeObserver(buildGrid);
      wrapperRef.current && ro.observe(wrapperRef.current);
    } else {
      window.addEventListener('resize', buildGrid);
    }
    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', buildGrid);
    };
  }, [buildGrid]);

  useEffect(() => {
    // Cache rect — only re-query on scroll/resize, not every mousemove
    let cachedRect: DOMRect | null = null;
    let rectDirty = true;

    const getRect = () => {
      if (rectDirty || !cachedRect) {
        cachedRect = canvasRef.current?.getBoundingClientRect() ?? null;
        rectDirty = false;
      }
      return cachedRect;
    };

    const markRectDirty = () => { rectDirty = true; };
    window.addEventListener('scroll', markRectDirty, { passive: true });
    window.addEventListener('resize', markRectDirty, { passive: true });

    const onMove = (e: MouseEvent) => {
      const rect = getRect();
      if (!rect) return;

      const now = performance.now();
      const pr = pointerRef.current;
      const dt = pr.lastTime ? now - pr.lastTime : 16;
      const dx = e.clientX - pr.lastX;
      const dy = e.clientY - pr.lastY;
      let vx = (dx / dt) * 1000;
      let vy = (dy / dt) * 1000;
      let speed = Math.hypot(vx, vy);
      if (speed > maxSpeed) {
        const scale = maxSpeed / speed;
        vx *= scale;
        vy *= scale;
        speed = maxSpeed;
      }
      pr.lastTime = now;
      pr.lastX = e.clientX;
      pr.lastY = e.clientY;
      pr.vx = vx;
      pr.vy = vy;
      pr.speed = speed;
      pr.x = e.clientX - rect.left;
      pr.y = e.clientY - rect.top;

      // Check if pointer is near the canvas at all before spawning work
      const margin = proximity + 20;
      const nearCanvas =
        pr.x > -margin && pr.x < rect.width + margin &&
        pr.y > -margin && pr.y < rect.height + margin;

      if (!nearCanvas) return;

      for (const dot of dotsRef.current) {
        const dist = Math.hypot(dot.cx - pr.x, dot.cy - pr.y);
        if (speed > speedTrigger && dist < proximity && !dot._inertiaApplied) {
          dot._inertiaApplied = true;
          gsap.killTweensOf(dot);
          const pushX = dot.cx - pr.x + vx * 0.005;
          const pushY = dot.cy - pr.y + vy * 0.005;
          gsap.to(dot, {
            xOffset: pushX,
            yOffset: pushY,
            duration: 0.4,
            ease: "power3.out",
            onComplete: () => {
              gsap.to(dot, {
                xOffset: 0,
                yOffset: 0,
                duration: returnDuration,
                ease: 'elastic.out(1,0.75)'
              });
              dot._inertiaApplied = false;
            }
          });
        }
      }

      startLoop();
    };

    const onMouseEnter = () => {
      isActiveRef.current = true;
      startLoop();
    };

    const onMouseLeave = () => {
      isActiveRef.current = false;
      // Don't stop immediately — let idle counter wind down naturally
    };

    const onClick = (e: MouseEvent) => {
      const rect = getRect();
      if (!rect) return;
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      for (const dot of dotsRef.current) {
        const dist = Math.hypot(dot.cx - cx, dot.cy - cy);
        if (dist < shockRadius && !dot._inertiaApplied) {
          dot._inertiaApplied = true;
          gsap.killTweensOf(dot);
          const falloff = Math.max(0, 1 - dist / shockRadius);
          const pushX = (dot.cx - cx) * shockStrength * falloff;
          const pushY = (dot.cy - cy) * shockStrength * falloff;
          gsap.to(dot, {
            xOffset: pushX,
            yOffset: pushY,
            duration: 0.4,
            ease: "power3.out",
            onComplete: () => {
              gsap.to(dot, {
                xOffset: 0,
                yOffset: 0,
                duration: returnDuration,
                ease: 'elastic.out(1,0.75)'
              });
              dot._inertiaApplied = false;
            }
          });
        }
      }
      startLoop();
    };

    // Page visibility — pause when tab is hidden
    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      }
    };

    const throttledMove = throttle(onMove, 32); // Reduced to ~30fps polling
    window.addEventListener('mousemove', throttledMove, { passive: true });
    window.addEventListener('click', onClick);
    document.addEventListener('visibilitychange', onVisibilityChange);

    const canvas = canvasRef.current;
    canvas?.addEventListener('mouseenter', onMouseEnter);
    canvas?.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', throttledMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('scroll', markRectDirty);
      window.removeEventListener('resize', markRectDirty);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas?.removeEventListener('mouseenter', onMouseEnter);
      canvas?.removeEventListener('mouseleave', onMouseLeave);
      stopLoop();
    };
  }, [maxSpeed, speedTrigger, proximity, resistance, returnDuration, shockRadius, shockStrength, startLoop, stopLoop]);

  return (
    <div className={`dot-grid ${className}`} style={style}>
      <div ref={wrapperRef} className="dot-grid__wrap">
        <canvas ref={canvasRef} className="dot-grid__canvas" />
      </div>
    </div>
  );
};

export default DotGrid;
