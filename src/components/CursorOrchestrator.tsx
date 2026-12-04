import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Eye, Gauge, Layers, Navigation, Pause, Play, RotateCcw } from 'lucide-react';

export type BlueprintMode = 'box' | 'text' | 'image' | 'slide' | 'duplicate';
export type CursorShape = 'arrow' | 'cross' | 'ibeam' | 'dup';
export type SpeedMultiplier = 0.5 | 1 | 2;

export interface BuildJobEntry {
  layerName: string;
  mode: BlueprintMode;
  grow?: boolean;
  slideFrom?: { x: number; y: number };
  duplicateFrom?: 'left' | 'top';
  gapLabel?: string;
  typedText?: string;
  containerEl: HTMLDivElement;
  contentEl: HTMLDivElement;
  placeholderEl: HTMLDivElement | null;
  frameEl: HTMLDivElement;
  dimEl: HTMLSpanElement | null;
  typedOverlayEl: HTMLSpanElement | null;
  typedTextEl: HTMLSpanElement | null;
  caretEl: HTMLSpanElement | null;
  delayMs: number;
}

export type DockMode = 'build' | 'wireframe';

interface OrchestratorContextValue {
  buildEpoch: number;
  buildSpeed: SpeedMultiplier;
  wireframeMode: boolean;
  reducedMotion: boolean;
  hasLayerBuilt: (layerName: string) => boolean;
  enqueueBuild: (entry: BuildJobEntry) => void;
}

const OrchestratorContext = createContext<OrchestratorContextValue | null>(null);

export function useCursorOrchestrator(): OrchestratorContextValue {
  const ctx = useContext(OrchestratorContext);
  if (!ctx) {
    throw new Error('useCursorOrchestrator must be used within CursorOrchestrator');
  }
  return ctx;
}

interface CursorConfig {
  id: number;
  color: string;
  orbitAngle: number;
  orbitRadius: number;
  burstXFrac: number;
  burstYFrac: number;
}

interface QueuedFlight {
  entry: BuildJobEntry;
  docLeft: number;
  docTop: number;
  width: number;
  height: number;
  readyAt: number;
}

interface ActiveFlight {
  entry: BuildJobEntry;
  x0: number;
  y0: number;
  docLeft: number;
  docTop: number;
  width: number;
  height: number;
  shiftX: number;
  shiftY: number;
  startTime: number;
  durSec: number;
  bend: number;
  stage: number;
  lastChars: number;
}

interface CursorState {
  x: number;
  y: number;
  rotDeg: number;
  targetRotDeg: number;
  shape: CursorShape;
  flight: ActiveFlight | null;
  wanderPhase: number;
  wanderSpeed: number;
}

interface ShapeRefs {
  arrow: SVGSVGElement | null;
  cross: SVGSVGElement | null;
  ibeam: SVGSVGElement | null;
  dup: SVGSVGElement | null;
}

const CURSOR_CONFIGS: CursorConfig[] = [
  { id: 0, color: '#F24E1E', orbitAngle: 0.0, orbitRadius: 78, burstXFrac: 0.08, burstYFrac: 0.22 },
  { id: 1, color: '#A259FF', orbitAngle: 0.52, orbitRadius: 88, burstXFrac: 0.91, burstYFrac: 0.18 },
  { id: 2, color: '#1ABCFE', orbitAngle: 1.05, orbitRadius: 74, burstXFrac: 0.11, burstYFrac: 0.44 },
  { id: 3, color: '#0ACF83', orbitAngle: 1.57, orbitRadius: 92, burstXFrac: 0.87, burstYFrac: 0.38 },
  { id: 4, color: '#FF7262', orbitAngle: 2.09, orbitRadius: 80, burstXFrac: 0.09, burstYFrac: 0.66 },
  { id: 5, color: '#FFC700', orbitAngle: 2.62, orbitRadius: 90, burstXFrac: 0.92, burstYFrac: 0.62 },
  { id: 6, color: '#9747FF', orbitAngle: 3.14, orbitRadius: 76, burstXFrac: 0.14, burstYFrac: 0.82 },
  { id: 7, color: '#E8467C', orbitAngle: 3.67, orbitRadius: 86, burstXFrac: 0.85, burstYFrac: 0.80 },
  { id: 8, color: '#14AE5C', orbitAngle: 4.19, orbitRadius: 82, burstXFrac: 0.16, burstYFrac: 0.16 },
  { id: 9, color: '#0D99FF', orbitAngle: 4.71, orbitRadius: 91, burstXFrac: 0.84, burstYFrac: 0.28 },
  { id: 10, color: '#FF8A00', orbitAngle: 5.24, orbitRadius: 81, burstXFrac: 0.10, burstYFrac: 0.54 },
  { id: 11, color: '#00B5CE', orbitAngle: 5.76, orbitRadius: 88, burstXFrac: 0.89, burstYFrac: 0.72 },
];

const DOCK_AVATARS = [
  { initial: 'M', color: '#F24E1E' },
  { initial: 'K', color: '#A259FF' },
  { initial: 'A', color: '#1ABCFE' },
  { initial: 'I', color: '#0ACF83' },
  { initial: 'S', color: '#0D99FF' },
];

const SPEED_OPTIONS: SpeedMultiplier[] = [0.5, 1, 2];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function easeOutCubic(t: number): number {
  const k = clamp(t, 0, 1);
  return 1 - Math.pow(1 - k, 3);
}

function easeInOutCubic(t: number): number {
  const k = clamp(t, 0, 1);
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
}

function shortestAngleDiff(from: number, to: number): number {
  let diff = ((to - from + 180) % 360 + 360) % 360 - 180;
  if (diff < -180) diff += 360;
  return diff;
}

export function forceFinalizeEntry(entry: BuildJobEntry, keepWireframe: boolean): void {
  entry.contentEl.style.opacity = '1';
  entry.contentEl.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
  entry.contentEl.style.clipPath = 'inset(0 0 0 0)';
  if (entry.placeholderEl) {
    entry.placeholderEl.style.opacity = '0';
  }
  if (entry.typedOverlayEl) {
    entry.typedOverlayEl.style.opacity = '0';
  }
  if (entry.caretEl) {
    entry.caretEl.style.display = 'none';
  }
  entry.frameEl.style.transform = 'scale3d(1, 1, 1)';
  entry.frameEl.style.borderColor = '#0D99FF';
  if (entry.dimEl) {
    entry.dimEl.style.backgroundColor = '#0D99FF';
  }
  if (!keepWireframe) {
    entry.frameEl.style.opacity = '0';
  }
}

interface CursorOrchestratorProps {
  children: ReactNode;
}

/**
 * Deliberate Slow-Build 60fps ICA/Figma Multi-Cursor Construction Engine:
 * - Defaults to 0.5x Slow Cinematic Build speed (toggleable 0.5x / 1x / 2x in bottom HUD)
 * - ICA Tactical Briefing Preloader (0.0s - 1.2s center orbit -> 1.6s burst)
 * - Multi-shape pointers (arrow, cross +, I-beam, Alt-drag dup)
 * - Batched DOM read-then-write queue with overflow safety guarantees
 */
export function CursorOrchestrator({ children }: CursorOrchestratorProps) {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [buildEpoch, setBuildEpoch] = useState(0);
  const [buildSpeed, setBuildSpeed] = useState<SpeedMultiplier>(0.5);
  const [dockMode, setDockMode] = useState<DockMode>('build');
  const [paused, setPaused] = useState(false);
  const [touring, setTouring] = useState(false);

  const builtLayersRef = useRef<Set<string>>(new Set());
  const pendingQueueRef = useRef<BuildJobEntry[]>([]);
  const flightQueueRef = useRef<QueuedFlight[]>([]);
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const cursorNodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shapeRefs = useRef<ShapeRefs[]>(
    CURSOR_CONFIGS.map(() => ({ arrow: null, cross: null, ibeam: null, dup: null }))
  );
  const crosshairNodeRefs = useRef<(SVGSVGElement | null)[]>([]);

  const pausedRef = useRef(paused);
  const touringRef = useRef(touring);
  const speedRef = useRef<SpeedMultiplier>(buildSpeed);
  const wireframeRef = useRef(dockMode === 'wireframe');
  const epochStartRef = useRef(performance.now());
  const footerVortexRef = useRef<{ active: boolean; centerYFrac: number }>({
    active: false,
    centerYFrac: 0.62,
  });

  const statesRef = useRef<CursorState[]>(undefined as unknown as CursorState[]);
  if (!statesRef.current) {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
    statesRef.current = CURSOR_CONFIGS.map((cfg) => ({
      x: vw * 0.5,
      y: vh * 0.5,
      rotDeg: 0,
      targetRotDeg: 0,
      shape: 'arrow',
      flight: null,
      wanderPhase: cfg.id * 0.85,
      wanderSpeed: 0.36 + (cfg.id % 4) * 0.08,
    }));
  }

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    speedRef.current = buildSpeed;
  }, [buildSpeed]);

  useEffect(() => {
    touringRef.current = touring;
    document.documentElement.style.scrollBehavior = touring ? 'auto' : '';
  }, [touring]);

  useEffect(() => {
    wireframeRef.current = dockMode === 'wireframe';
  }, [dockMode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const stopTour = () => {
      if (touringRef.current) {
        touringRef.current = false;
        setTouring(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageDown' ||
        e.key === 'PageUp' ||
        e.key === ' ' ||
        e.key === 'Home' ||
        e.key === 'End'
      ) {
        stopTour();
      }
    };
    window.addEventListener('wheel', stopTour, { passive: true });
    window.addEventListener('touchstart', stopTour, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', stopTour);
      window.removeEventListener('touchstart', stopTour);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Phase 1 Preloader veil fadeout calibrated to speed (at 0.5x slow: 1.15s hold -> burst -> 1.55s build)
  useEffect(() => {
    epochStartRef.current = performance.now();
    const veil = preloaderRef.current;
    if (!veil) return;

    if (reducedMotion) {
      veil.style.opacity = '0';
      veil.style.pointerEvents = 'none';
      return;
    }

    veil.style.opacity = '1';
    veil.style.pointerEvents = 'auto';

    const holdMs = speedRef.current === 0.5 ? 1150 : speedRef.current === 1 ? 820 : 520;
    const fadeTimer = window.setTimeout(() => {
      if (preloaderRef.current) {
        preloaderRef.current.style.opacity = '0';
        preloaderRef.current.style.pointerEvents = 'none';
      }
    }, holdMs);

    return () => window.clearTimeout(fadeTimer);
  }, [buildEpoch, reducedMotion]);

  // Phase 4 Footer vortex trigger
  useEffect(() => {
    if (reducedMotion || typeof IntersectionObserver === 'undefined') return;

    const target = document.querySelector<HTMLElement>('[data-footer-vortex]');
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          footerVortexRef.current.active = entry.isIntersecting;
          if (entry.isIntersecting) {
            const vh = window.innerHeight || 800;
            const rect = entry.boundingClientRect;
            const mid = rect.top + rect.height * 0.45;
            footerVortexRef.current.centerYFrac = clamp(mid / vh, 0.3, 0.72);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [buildEpoch, reducedMotion]);

  const hasLayerBuilt = useCallback(
    (layerName: string) => builtLayersRef.current.has(`${buildEpoch}:${layerName}`),
    [buildEpoch]
  );

  const enqueueBuild = useCallback(
    (entry: BuildJobEntry) => {
      const key = `${buildEpoch}:${entry.layerName}`;
      if (builtLayersRef.current.has(key)) return;
      builtLayersRef.current.add(key);
      pendingQueueRef.current.push(entry);
    },
    [buildEpoch]
  );

  const setCursorShape = (idx: number, shape: CursorShape) => {
    const st = statesRef.current[idx];
    if (st.shape === shape) return;
    st.shape = shape;
    const refs = shapeRefs.current[idx];
    if (refs.arrow) refs.arrow.style.display = shape === 'arrow' ? 'block' : 'none';
    if (refs.cross) refs.cross.style.display = shape === 'cross' ? 'block' : 'none';
    if (refs.ibeam) refs.ibeam.style.display = shape === 'ibeam' ? 'block' : 'none';
    if (refs.dup) refs.dup.style.display = shape === 'dup' ? 'block' : 'none';
  };

  const replayBuild = useCallback(() => {
    builtLayersRef.current.clear();
    pendingQueueRef.current = [];
    flightQueueRef.current = [];
    setPaused(false);
    pausedRef.current = false;
    setTouring(false);
    touringRef.current = false;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const states = statesRef.current;
    for (let i = 0; i < states.length; i++) {
      states[i].flight = null;
      states[i].x = vw * 0.5;
      states[i].y = vh * 0.5;
      setCursorShape(i, 'arrow');
    }

    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, behavior: 'auto' });
    window.requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = '';
      setBuildEpoch((prev) => prev + 1);
    });
  }, []);

  const cycleSpeed = useCallback(() => {
    setBuildSpeed((prev) => {
      const idx = SPEED_OPTIONS.indexOf(prev);
      return SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    });
  }, []);

  // Single global 60fps requestAnimationFrame loop
  useEffect(() => {
    if (reducedMotion) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;
    let lastTime = performance.now();
    let rafId = 0;

    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const tryDispatchQueuedFlights = (scrollX: number, scrollY: number, now: number) => {
      const queue = flightQueueRef.current;
      if (queue.length === 0) return;

      const states = statesRef.current;
      const spd = speedRef.current;
      const speedDurFactor = spd === 0.5 ? 1.85 : spd === 1 ? 1.0 : 0.58;

      for (let q = 0; q < queue.length; ) {
        const item = queue[q];
        if (item.readyAt > now) {
          q++;
          continue;
        }

        const { entry, docLeft, docTop, width, height } = item;
        const boxLeft = docLeft - scrollX;
        const boxTop = docTop - scrollY;

        let shiftX = 0;
        let shiftY = 0;
        if (entry.mode === 'duplicate') {
          if (entry.duplicateFrom === 'left' && vw >= 640 && boxLeft > 60) {
            shiftX = -(width + 20);
          } else {
            shiftY = -(height + 16);
          }
        } else if (entry.mode === 'slide') {
          shiftX = entry.slideFrom?.x ?? 32;
          shiftY = entry.slideFrom?.y ?? 0;
        }

        const originTargetX = boxLeft + shiftX + width * 0.25;
        const originTargetY = boxTop + shiftY + height * 0.25;

        let bestIdx = -1;
        let bestDistSq = Number.POSITIVE_INFINITY;
        for (let i = 0; i < states.length; i++) {
          if (states[i].flight !== null) continue;
          const dx = states[i].x - originTargetX;
          const dy = states[i].y - originTargetY;
          const dSq = dx * dx + dy * dy;
          if (dSq < bestDistSq) {
            bestDistSq = dSq;
            bestIdx = i;
          }
        }

        if (bestIdx !== -1) {
          const st = states[bestIdx];
          const dist = Math.hypot(originTargetX - st.x, originTargetY - st.y);
          const baseDur =
            entry.mode === 'text'
              ? 0.62
              : entry.mode === 'image'
                ? 0.72
                : entry.mode === 'duplicate'
                  ? 0.66
                  : 0.58;
          const durSec = clamp(
            (baseDur + Math.sqrt(dist) * 0.009) * speedDurFactor,
            0.35,
            1.48
          );
          const bendSign = (bestIdx % 2 === 0 ? 1 : -1) * (0.06 + (bestIdx % 3) * 0.025);
          const bend = bendSign * Math.min(dist, 480);

          st.flight = {
            entry,
            x0: st.x,
            y0: st.y,
            docLeft,
            docTop,
            width,
            height,
            shiftX,
            shiftY,
            startTime: now,
            durSec,
            bend,
            stage: 0,
            lastChars: -1,
          };

          queue.splice(q, 1);
        } else {
          if (queue.length > 8) {
            forceFinalizeEntry(entry, wireframeRef.current);
            queue.splice(q, 1);
          } else {
            q++;
          }
        }
      }
    };

    const tick = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const dt = clamp((now - lastTime) * 0.001, 0.001, 0.05);
      lastTime = now;

      if (pausedRef.current) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const elapsedSec = (now - epochStartRef.current) * 0.001;
      const spd = speedRef.current;
      const burstStartSec = spd === 0.5 ? 1.1 : spd === 1 ? 0.8 : 0.5;
      const buildStartSec = burstStartSec + 0.4;

      if (touringRef.current && elapsedSec >= buildStartSec) {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
        if (window.scrollY >= maxScroll - 2) {
          touringRef.current = false;
          setTouring(false);
        } else {
          const tourPxPerSec = spd === 0.5 ? 115 : spd === 1 ? 175 : 260;
          window.scrollBy(0, tourPxPerSec * dt);
        }
      }

      // PHASE A: Batched DOM Reads
      const curScrollX = window.scrollX;
      const curScrollY = window.scrollY;
      const pending = pendingQueueRef.current;
      const readBatch: { entry: BuildJobEntry; rect: DOMRect }[] = [];

      if (pending.length > 0) {
        for (let i = 0; i < pending.length; i++) {
          readBatch.push({
            entry: pending[i],
            rect: pending[i].containerEl.getBoundingClientRect(),
          });
        }
        pendingQueueRef.current = [];
      }

      // PHASE B: Enqueue measured flights
      for (let i = 0; i < readBatch.length; i++) {
        const { entry, rect } = readBatch[i];
        if (entry.dimEl) {
          entry.dimEl.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
        }
        flightQueueRef.current.push({
          entry,
          docLeft: rect.left + curScrollX,
          docTop: rect.top + curScrollY,
          width: rect.width,
          height: rect.height,
          readyAt: now + entry.delayMs,
        });
      }

      if (elapsedSec >= buildStartSec) {
        tryDispatchQueuedFlights(curScrollX, curScrollY, now);
      }

      // PHASE C: Physics & GPU Writes
      if (progressBarRef.current) {
        const targetSpan = spd === 0.5 ? 5.6 : spd === 1 ? 3.0 : 1.8;
        const progress = clamp(elapsedSec / targetSpan, 0, 1);
        progressBarRef.current.style.transform = `scale3d(${progress.toFixed(3)}, 1, 1)`;
      }

      const states = statesRef.current;
      const vortex = footerVortexRef.current;
      const rotAlpha = clamp(dt * 8, 0.05, 0.6);
      const springAlpha = 1 - Math.pow(1 - 0.12, dt * 60);

      const isBurstFlash = elapsedSec >= burstStartSec && elapsedSec <= buildStartSec;
      const flashAlpha = isBurstFlash
        ? Math.sin(((elapsedSec - burstStartSec) / 0.4) * Math.PI)
        : 0;

      for (let i = 0; i < CURSOR_CONFIGS.length; i++) {
        const cfg = CURSOR_CONFIGS[i];
        const st = states[i];
        const node = cursorNodeRefs.current[i];
        const arrowSvg = shapeRefs.current[i].arrow;
        const ch = crosshairNodeRefs.current[i];
        if (!node) continue;

        if (ch) {
          if (isBurstFlash) {
            ch.style.opacity = flashAlpha.toFixed(2);
            const s = (0.75 + flashAlpha * 0.5).toFixed(2);
            ch.style.transform = `translate3d(-5px, -5px, 0) scale3d(${s}, ${s}, 1)`;
          } else if (ch.style.opacity !== '0') {
            ch.style.opacity = '0';
          }
        }

        const prevX = st.x;
        const prevY = st.y;

        if (elapsedSec < burstStartSec) {
          setCursorShape(i, 'arrow');
          const angle = cfg.orbitAngle + elapsedSec * 2.5;
          const tx = vw * 0.5 + Math.cos(angle) * cfg.orbitRadius;
          const ty = vh * 0.5 + Math.sin(angle) * cfg.orbitRadius;
          const a = 1 - Math.pow(1 - 0.24, dt * 60);
          st.x += (tx - st.x) * a;
          st.y += (ty - st.y) * a;
          st.targetRotDeg = (angle * 180) / Math.PI + 90;
        } else if (elapsedSec < buildStartSec) {
          setCursorShape(i, 'arrow');
          const tx = cfg.burstXFrac * vw;
          const ty = cfg.burstYFrac * vh;
          const a = 1 - Math.pow(1 - 0.18, dt * 60);
          st.x += (tx - st.x) * a;
          st.y += (ty - st.y) * a;
          st.targetRotDeg = (Math.atan2(ty - prevY, tx - prevX) * 180) / Math.PI + 35;
        } else if (st.flight) {
          const fl = st.flight;
          const { entry } = fl;
          const boxLeft = fl.docLeft - curScrollX;
          const boxTop = fl.docTop - curScrollY;
          const k = clamp((now - fl.startTime) / (fl.durSec * 1000), 0, 1);

          if (entry.mode === 'duplicate') {
            if (k < 0.25) {
              setCursorShape(i, 'dup');
              const sub = easeOutCubic(k / 0.25);
              const grabX = boxLeft + fl.shiftX + fl.width * 0.5;
              const grabY = boxTop + fl.shiftY + fl.height * 0.45;
              const dx = grabX - fl.x0;
              const dy = grabY - fl.y0;
              const L = Math.hypot(dx, dy) || 1;
              const off = Math.sin(Math.PI * sub) * fl.bend;
              st.x = fl.x0 + dx * sub + (-dy / L) * off;
              st.y = fl.y0 + dy * sub + (dx / L) * off;

              if (fl.stage < 1) {
                fl.stage = 1;
                entry.frameEl.style.borderColor = '#F24822';
                entry.frameEl.style.opacity = '1';
                entry.frameEl.style.transform = `translate3d(${fl.shiftX}px, ${fl.shiftY}px, 0) scale3d(1, 1, 1)`;
                entry.contentEl.style.opacity = '0.92';
                entry.contentEl.style.transform = `translate3d(${fl.shiftX}px, ${fl.shiftY}px, 0) scale3d(1, 1, 1)`;
                if (entry.dimEl) {
                  entry.dimEl.style.backgroundColor = '#F24822';
                  entry.dimEl.textContent = entry.gapLabel || (fl.shiftX !== 0 ? '↔ 20' : '↕ 16');
                }
              }
            } else if (k < 0.82) {
              setCursorShape(i, 'dup');
              const sub = easeInOutCubic((k - 0.25) / 0.57);
              const curShiftX = fl.shiftX * (1 - sub);
              const curShiftY = fl.shiftY * (1 - sub);
              st.x = boxLeft + curShiftX + fl.width * 0.5;
              st.y = boxTop + curShiftY + fl.height * 0.45;
              entry.contentEl.style.opacity = '1';
              entry.contentEl.style.transform = `translate3d(${curShiftX.toFixed(1)}px, ${curShiftY.toFixed(1)}px, 0) scale3d(1, 1, 1)`;
              entry.frameEl.style.transform = `translate3d(${curShiftX.toFixed(1)}px, ${curShiftY.toFixed(1)}px, 0) scale3d(1, 1, 1)`;
            } else {
              setCursorShape(i, 'arrow');
              if (fl.stage < 2) {
                fl.stage = 2;
                entry.contentEl.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
                entry.frameEl.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
                entry.frameEl.style.borderColor = '#0D99FF';
                if (entry.dimEl) {
                  entry.dimEl.style.backgroundColor = '#0D99FF';
                  entry.dimEl.textContent = `${Math.round(fl.width)} × ${Math.round(fl.height)}`;
                }
              }
              const sub = easeOutCubic((k - 0.82) / 0.18);
              st.x = boxLeft + fl.width * 0.5 + sub * 18;
              st.y = boxTop + fl.height * 0.45 + sub * 12;
              if (sub > 0.68 && !wireframeRef.current) {
                entry.frameEl.style.opacity = '0';
              }
            }
          } else if (entry.mode === 'slide') {
            if (k < 0.26) {
              setCursorShape(i, 'arrow');
              const sub = easeOutCubic(k / 0.26);
              const grabX = boxLeft + fl.shiftX + fl.width * 0.42;
              const grabY = boxTop + fl.shiftY + fl.height * 0.5;
              const dx = grabX - fl.x0;
              const dy = grabY - fl.y0;
              const L = Math.hypot(dx, dy) || 1;
              const off = Math.sin(Math.PI * sub) * fl.bend;
              st.x = fl.x0 + dx * sub + (-dy / L) * off;
              st.y = fl.y0 + dy * sub + (dx / L) * off;

              if (fl.stage < 1) {
                fl.stage = 1;
                entry.frameEl.style.opacity = '1';
                entry.frameEl.style.transform = `translate3d(${fl.shiftX}px, ${fl.shiftY}px, 0) scale3d(1, 1, 1)`;
                entry.contentEl.style.opacity = '0.85';
                entry.contentEl.style.transform = `translate3d(${fl.shiftX}px, ${fl.shiftY}px, 0) scale3d(1, 1, 1)`;
              }
            } else if (k < 0.82) {
              const sub = easeInOutCubic((k - 0.26) / 0.56);
              const curX = fl.shiftX * (1 - sub);
              const curY = fl.shiftY * (1 - sub);
              st.x = boxLeft + curX + fl.width * 0.42;
              st.y = boxTop + curY + fl.height * 0.5;
              entry.contentEl.style.opacity = '1';
              entry.contentEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale3d(1, 1, 1)`;
              entry.frameEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale3d(1, 1, 1)`;
              if (sub > 0.85 && fl.stage < 2) {
                fl.stage = 2;
                entry.frameEl.style.borderColor = '#F24822';
              }
            } else {
              if (fl.stage < 3) {
                fl.stage = 3;
                entry.contentEl.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
                entry.frameEl.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
                entry.frameEl.style.borderColor = '#0D99FF';
              }
              const sub = easeOutCubic((k - 0.82) / 0.18);
              st.x = boxLeft + fl.width * 0.42 + sub * 16;
              st.y = boxTop + fl.height * 0.5 + sub * 10;
              if (sub > 0.58 && !wireframeRef.current) {
                entry.frameEl.style.opacity = '0';
              }
            }
          } else if (entry.mode === 'text' && entry.typedText && entry.typedTextEl) {
            const totalChars = entry.typedText.length;
            if (k < 0.24) {
              setCursorShape(i, 'cross');
              const sub = easeOutCubic(k / 0.24);
              const dx = boxLeft - fl.x0;
              const dy = boxTop - fl.y0;
              const L = Math.hypot(dx, dy) || 1;
              const off = Math.sin(Math.PI * sub) * fl.bend;
              st.x = fl.x0 + dx * sub + (-dy / L) * off;
              st.y = fl.y0 + dy * sub + (dx / L) * off;
            } else if (k < 0.42) {
              setCursorShape(i, 'cross');
              const sub = easeOutCubic((k - 0.24) / 0.18);
              const s = 0.14 + 0.86 * sub;
              st.x = boxLeft + fl.width * s;
              st.y = boxTop + Math.min(fl.height, 44) * s;
              if (fl.stage < 1) {
                fl.stage = 1;
                entry.frameEl.style.opacity = '1';
                entry.frameEl.style.transform = 'scale3d(0.14, 0.14, 1)';
                if (entry.typedOverlayEl) {
                  entry.typedOverlayEl.style.opacity = '1';
                  if (entry.grow) {
                    entry.typedOverlayEl.style.transform = 'scale3d(0.45, 0.45, 1)';
                  }
                }
                if (entry.caretEl) entry.caretEl.style.display = 'inline-block';
              }
              entry.frameEl.style.transform = `scale3d(${s.toFixed(3)}, ${s.toFixed(3)}, 1)`;
            } else if (k < 0.86) {
              setCursorShape(i, 'ibeam');
              if (fl.stage < 2) {
                fl.stage = 2;
                entry.frameEl.style.transform = 'scale3d(1, 1, 1)';
              }
              const sub = (k - 0.42) / 0.44;
              const count = Math.min(totalChars, Math.ceil(sub * totalChars));
              if (count !== fl.lastChars) {
                fl.lastChars = count;
                entry.typedTextEl.textContent = entry.typedText.slice(0, count);
              }
              if (entry.grow && entry.typedOverlayEl) {
                const gs = 0.45 + 0.55 * easeOutCubic(sub);
                entry.typedOverlayEl.style.transform = `scale3d(${gs.toFixed(3)}, ${gs.toFixed(3)}, 1)`;
              }
              st.x = boxLeft + Math.min(fl.width, 14 + sub * Math.min(fl.width * 0.85, 220));
              st.y = boxTop + Math.min(fl.height * 0.55, 26);
            } else {
              setCursorShape(i, 'arrow');
              if (fl.stage < 3) {
                fl.stage = 3;
                entry.typedTextEl.textContent = entry.typedText;
                entry.contentEl.style.opacity = '1';
                entry.contentEl.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
                if (entry.typedOverlayEl) entry.typedOverlayEl.style.opacity = '0';
                if (entry.caretEl) entry.caretEl.style.display = 'none';
              }
              const sub = easeOutCubic((k - 0.86) / 0.14);
              st.x = boxLeft + fl.width * 0.85 + sub * 14;
              st.y = boxTop + fl.height * 0.6 + sub * 8;
              if (sub > 0.5 && !wireframeRef.current) {
                entry.frameEl.style.opacity = '0';
              }
            }
          } else {
            if (k < 0.24) {
              setCursorShape(i, 'cross');
              const sub = easeOutCubic(k / 0.24);
              const dx = boxLeft - fl.x0;
              const dy = boxTop - fl.y0;
              const L = Math.hypot(dx, dy) || 1;
              const off = Math.sin(Math.PI * sub) * fl.bend;
              st.x = fl.x0 + dx * sub + (-dy / L) * off;
              st.y = fl.y0 + dy * sub + (dx / L) * off;
            } else if (k < 0.58) {
              setCursorShape(i, 'cross');
              const sub = easeOutCubic((k - 0.24) / 0.34);
              const s = 0.12 + 0.88 * sub;
              st.x = boxLeft + fl.width * s;
              st.y = boxTop + fl.height * s;

              if (fl.stage < 1) {
                fl.stage = 1;
                entry.frameEl.style.opacity = '1';
                if (entry.placeholderEl) entry.placeholderEl.style.opacity = '1';
              }
              entry.frameEl.style.transform = `scale3d(${s.toFixed(3)}, ${s.toFixed(3)}, 1)`;
              if (entry.placeholderEl) {
                entry.placeholderEl.style.transform = `scale3d(${s.toFixed(3)}, ${s.toFixed(3)}, 1)`;
              }
            } else if (k < 0.88) {
              setCursorShape(i, 'arrow');
              if (fl.stage < 2) {
                fl.stage = 2;
                entry.frameEl.style.transform = 'scale3d(1, 1, 1)';
                if (entry.placeholderEl) {
                  entry.placeholderEl.style.transform = 'scale3d(1, 1, 1)';
                  entry.placeholderEl.style.opacity = '0';
                }
                entry.contentEl.style.opacity = '1';
                entry.contentEl.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
                if (entry.mode === 'image') {
                  entry.contentEl.style.clipPath = 'inset(0 0 0 0)';
                }
              }
              const sub = easeOutCubic((k - 0.58) / 0.3);
              st.x = boxLeft + fl.width + sub * 10;
              st.y = boxTop + fl.height + sub * 6;
            } else {
              setCursorShape(i, 'arrow');
              if (!wireframeRef.current && entry.frameEl.style.opacity !== '0') {
                entry.frameEl.style.opacity = '0';
              }
            }
          }

          if (st.shape === 'arrow' || st.shape === 'dup') {
            const vdx = st.x - prevX;
            const vdy = st.y - prevY;
            if (Math.hypot(vdx, vdy) > 0.35) {
              st.targetRotDeg = (Math.atan2(vdy, vdx) * 180) / Math.PI + 32;
            }
          } else {
            st.targetRotDeg = 0;
          }

          if (k >= 1) {
            forceFinalizeEntry(entry, wireframeRef.current);
            setCursorShape(i, 'arrow');
            st.flight = null;
          }
        } else {
          setCursorShape(i, 'arrow');
          let targetX: number;
          let targetY: number;

          if (vortex.active && elapsedSec > buildStartSec + 1.0) {
            const cx = vw * 0.82 + Math.sin(elapsedSec * 0.37) * (vw * 0.02);
            const cy = vh * vortex.centerYFrac + Math.sin(elapsedSec * 0.53 + 1) * (vh * 0.03);
            const swirlSign = Math.tanh(Math.cos(elapsedSec * 0.11) * 3);
            const ang =
              (cfg.id / CURSOR_CONFIGS.length) * Math.PI * 2 + elapsedSec * 1.25 * swirlSign;
            const baseR = 112 * (1 + 0.16 * Math.sin(elapsedSec * 0.55));
            const lobedR = baseR * (1 + 0.25 * Math.sin(3 * ang + elapsedSec * 0.7));
            targetX = cx + Math.cos(ang) * lobedR;
            targetY = cy + Math.sin(ang) * lobedR;
          } else {
            const t = elapsedSec * st.wanderSpeed + st.wanderPhase;
            targetX =
              vw * (0.5 + 0.38 * Math.sin(t * 0.73 + cfg.id * 1.1)) +
              Math.cos(t * 1.3) * 28;
            targetY =
              vh * (0.5 + 0.36 * Math.sin(t * 0.59 + cfg.id * 1.7 + 0.9)) +
              Math.sin(t * 1.1) * 24;
          }

          let sepX = 0;
          let sepY = 0;
          for (let j = 0; j < states.length; j++) {
            if (i === j || states[j].flight) continue;
            const dx = st.x - states[j].x;
            const dy = st.y - states[j].y;
            const dSq = dx * dx + dy * dy;
            if (dSq > 1 && dSq < 6724) {
              const d = Math.sqrt(dSq);
              const f = ((82 - d) / 82) * 44;
              sepX += (dx / d) * f;
              sepY += (dy / d) * f;
            }
          }

          targetX += sepX;
          targetY += sepY;

          if (pointerActive) {
            const dx = st.x - pointerX;
            const dy = st.y - pointerY;
            const dSq = dx * dx + dy * dy;
            if (dSq > 1 && dSq < 32400) {
              const d = Math.sqrt(dSq);
              const push = d < 48 ? 48 - d + 14 : (1 - d / 180) * 34;
              targetX += (dx / d) * push;
              targetY += (dy / d) * push;
            }
          }

          const clampedX = clamp(targetX, 16, vw - 32);
          const clampedY = clamp(targetY, 16, vh - 32);

          st.x += (clampedX - st.x) * springAlpha;
          st.y += (clampedY - st.y) * springAlpha;

          const vdx = st.x - prevX;
          const vdy = st.y - prevY;
          if (Math.hypot(vdx, vdy) > 0.25) {
            st.targetRotDeg = (Math.atan2(vdy, vdx) * 180) / Math.PI + 32;
          }
        }

        st.rotDeg += shortestAngleDiff(st.rotDeg, st.targetRotDeg) * rotAlpha;
        node.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0)`;
        if (arrowSvg && st.shape === 'arrow') {
          arrowSvg.style.transform = `translate3d(-5px, -3.5px, 0) rotate(${st.rotDeg.toFixed(1)}deg)`;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion, buildEpoch]);

  const contextValue = useMemo<OrchestratorContextValue>(
    () => ({
      buildEpoch,
      buildSpeed,
      wireframeMode: dockMode === 'wireframe',
      reducedMotion,
      hasLayerBuilt,
      enqueueBuild,
    }),
    [buildEpoch, buildSpeed, dockMode, reducedMotion, hasLayerBuilt, enqueueBuild]
  );

  const statusLabel = paused
    ? '12 agents • Paused'
    : touring
      ? '12 agents • Touring'
      : dockMode === 'wireframe'
        ? '12 agents • Wireframe'
        : `12 agents • ${buildSpeed}× Build`;

  return (
    <OrchestratorContext.Provider value={contextValue}>
      <div className={dockMode === 'wireframe' ? 'wireframe-inspect-active' : ''}>
        {children}
      </div>

      {/* Phase 1 Hitman ICA Tactical Briefing Preloader */}
      {!reducedMotion ? (
        <div
          ref={preloaderRef}
          aria-hidden="true"
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-400 ease-out"
        >
          <div className="relative flex h-16 w-16 items-center justify-center border border-[#ef4444]/70 bg-[#0a0a0c]">
            <span className="absolute -top-1 -left-1 h-2 w-2 border-t-2 border-l-2 border-white" />
            <span className="absolute -top-1 -right-1 h-2 w-2 border-t-2 border-r-2 border-white" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 border-b-2 border-l-2 border-white" />
            <span className="absolute -right-1 -bottom-1 h-2 w-2 border-r-2 border-b-2 border-white" />
            <span className="font-mono text-sm font-bold tracking-widest text-white">MK</span>
          </div>
          <span className="mt-4 font-mono text-[10px] font-semibold tracking-[0.26em] text-[#ef4444] uppercase">
            ICA // BRIEFING INITIALIZATION
          </span>
        </div>
      ) : null}

      {/* Single Global Multiplayer Multi-Shape Cursor Overlay */}
      {!reducedMotion ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-50 overflow-hidden transition-opacity duration-200 ${
            paused ? 'opacity-45' : 'opacity-100'
          }`}
        >
          {CURSOR_CONFIGS.map((cursor, index) => (
            <div
              key={cursor.id}
              ref={(el) => {
                cursorNodeRefs.current[index] = el;
              }}
              style={{
                transform: 'translate3d(50vw, 50vh, 0)',
                willChange: 'transform',
              }}
              className="absolute top-0 left-0"
            >
              <svg
                ref={(el) => {
                  crosshairNodeRefs.current[index] = el;
                }}
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute top-0 left-0"
              >
                <path d="M5 0V10M0 5H10" stroke="#FFFFFF" strokeWidth="1.2" />
              </svg>

              <svg
                ref={(el) => {
                  shapeRefs.current[index].arrow = el;
                }}
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                style={{
                  display: 'block',
                  transformOrigin: '5px 3.5px',
                  transform: 'translate3d(-5px, -3.5px, 0)',
                }}
              >
                <path
                  d="M4.6 3.9 C4.2 3.1 4.9 2.4 5.7 2.8 L20.6 9.4 C21.5 9.8 21.4 11.1 20.4 11.3 L13.9 12.9 C13.4 13 13 13.4 12.9 13.9 L11.3 20.4 C11.1 21.4 9.8 21.5 9.4 20.6 Z"
                  fill={cursor.color}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>

              <svg
                ref={(el) => {
                  shapeRefs.current[index].cross = el;
                }}
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                style={{
                  display: 'none',
                  transform: 'translate3d(-10px, -10px, 0)',
                }}
              >
                <path d="M10 2V18M2 10H18" stroke="#050505" strokeWidth="3.2" />
                <path d="M10 2V18M2 10H18" stroke="#FFFFFF" strokeWidth="1.4" />
                <circle cx="15.5" cy="15.5" r="2.2" fill={cursor.color} />
              </svg>

              <svg
                ref={(el) => {
                  shapeRefs.current[index].ibeam = el;
                }}
                width="16"
                height="22"
                viewBox="0 0 16 22"
                fill="none"
                style={{
                  display: 'none',
                  transform: 'translate3d(-8px, -11px, 0)',
                }}
              >
                <path
                  d="M5 3H11M8 3V19M5 19H11"
                  stroke="#050505"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M5 3H11M8 3V19M5 19H11"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <circle cx="13" cy="18" r="2" fill={cursor.color} />
              </svg>

              <svg
                ref={(el) => {
                  shapeRefs.current[index].dup = el;
                }}
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                style={{
                  display: 'none',
                  transform: 'translate3d(-5px, -3.5px, 0)',
                }}
              >
                <path
                  d="M8.6 7.9 L22.2 14.0 L16.2 15.6 L14.4 21.8 Z"
                  fill="#FFFFFF"
                  stroke="#050505"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.6 3.9 C4.2 3.1 4.9 2.4 5.7 2.8 L20.6 9.4 C21.5 9.8 21.4 11.1 20.4 11.3 L13.9 12.9 C13.4 13 13 13.4 12.9 13.9 L11.3 20.4 C11.1 21.4 9.8 21.5 9.4 20.6 Z"
                  fill={cursor.color}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          ))}
        </div>
      ) : null}

      {/* Bottom Floating ICA / Figma Dock with Speed Control (0.5x Slow Default) */}
      <div className="fixed bottom-4 left-1/2 z-[45] max-w-[calc(100vw-1.5rem)] -translate-x-1/2">
        <div className="font-hud flex flex-wrap items-center justify-center gap-2 rounded-[12px] border border-white/[0.12] bg-[#141417]/95 px-2.5 py-1.5">
          <div className="hidden items-center gap-2.5 pl-1 sm:flex">
            <div className="flex items-center pl-[5px]">
              {DOCK_AVATARS.map((av) => (
                <span
                  key={av.initial}
                  style={{ backgroundColor: av.color }}
                  className="-ml-[5px] flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-[#141417] text-[9px] leading-[14px] font-bold text-white"
                >
                  {av.initial}
                </span>
              ))}
            </div>

            <span className="font-mono text-[11px] tracking-tight text-[#d4d4d8]">
              {statusLabel}
            </span>

            <div className="h-[3px] w-12 overflow-hidden rounded-[2px] bg-[#2e2e34]">
              <div
                ref={progressBarRef}
                style={{ transform: 'scale3d(0, 1, 1)' }}
                className="h-full w-full origin-left rounded-[2px] bg-[#ef4444]"
              />
            </div>
          </div>

          <span className="hidden h-3 w-px bg-[#3f3f46] sm:inline-block" />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setDockMode('build')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                dockMode === 'build'
                  ? 'bg-[#ef4444] text-white'
                  : 'bg-[#26262b] text-[#d4d4d8] hover:bg-[#34343b]'
              }`}
            >
              <Layers className="h-3 w-3" />
              <span>Build</span>
            </button>

            <button
              type="button"
              onClick={cycleSpeed}
              title="Cycle build & tour speed (0.5x Slow, 1x, 2x)"
              className="inline-flex cursor-pointer items-center gap-1 rounded-[8px] bg-[#26262b] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[#f5f5f5] transition-colors hover:bg-[#34343b]"
            >
              <Gauge className="h-3 w-3 text-[#ef4444]" />
              <span>{buildSpeed}×</span>
            </button>

            <button
              type="button"
              onClick={() => setTouring((t) => !t)}
              aria-pressed={touring}
              title="Smooth auto-tour down the dossier"
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                touring
                  ? 'bg-[#0D99FF]/22 text-[#8fd0ff]'
                  : 'bg-[#26262b] text-[#d4d4d8] hover:bg-[#34343b]'
              }`}
            >
              <Navigation className="h-3 w-3" />
              <span>{touring ? 'Touring' : 'Tour'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDockMode((m) => (m === 'wireframe' ? 'build' : 'wireframe'))}
              aria-pressed={dockMode === 'wireframe'}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                dockMode === 'wireframe'
                  ? 'bg-[#0D99FF]/22 text-[#8fd0ff]'
                  : 'bg-[#26262b] text-[#d4d4d8] hover:bg-[#34343b]'
              }`}
            >
              <Eye className="h-3 w-3" />
              <span>Wireframe</span>
            </button>

            <button
              type="button"
              onClick={replayBuild}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#26262b] px-2.5 py-1.5 text-[12px] font-medium text-[#d4d4d8] transition-colors hover:bg-[#34343b] hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay</span>
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                paused
                  ? 'bg-[#ef4444]/25 text-white'
                  : 'bg-[#26262b] text-[#d4d4d8] hover:bg-[#34343b] hover:text-white'
              }`}
            >
              {paused ? (
                <>
                  <Play className="h-3 w-3 text-[#0ACF83]" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </OrchestratorContext.Provider>
  );
}
