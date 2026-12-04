import { useEffect, useRef, type ReactNode } from 'react';
import {
  forceFinalizeEntry,
  useCursorOrchestrator,
  type BlueprintMode,
  type BuildJobEntry,
} from './CursorOrchestrator';

interface BlueprintRevealProps {
  children: ReactNode;
  layerName: string;
  phase?: 'hero' | 'scroll';
  mode?: BlueprintMode;
  grow?: boolean;
  slideFrom?: { x: number; y: number };
  duplicateFrom?: 'left' | 'top';
  gapLabel?: string;
  typedText?: string;
  typedClassName?: string;
  delay?: number;
  className?: string;
  instant?: boolean;
  roundedClass?: string;
}

/**
 * Multi-mode Figma Blueprint Construction Wrapper:
 * - 'box': crosshair draw placeholder -> morph into finished card/button
 * - 'text': crosshair draw box -> I-beam typing with caret (+ optional grow scale) -> settle
 * - 'image': crosshair draw frame w/ placeholder glyph -> clip-path top-to-bottom wipe reveal
 * - 'slide': offset grab -> smooth slide & #F24822 guide snap into place
 * - 'duplicate': Alt-drag double-arrow clone from left/top sibling with #F24822 gap indicator
 */
export function BlueprintReveal({
  children,
  layerName,
  phase = 'scroll',
  mode = 'box',
  grow = false,
  slideFrom,
  duplicateFrom,
  gapLabel,
  typedText,
  typedClassName = '',
  delay = 0,
  className = '',
  instant = false,
  roundedClass = 'rounded-[12px]',
}: BlueprintRevealProps) {
  const {
    buildEpoch,
    buildSpeed,
    wireframeMode,
    reducedMotion,
    hasLayerBuilt,
    enqueueBuild,
  } = useCursorOrchestrator();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const placeholderRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const dimRef = useRef<HTMLSpanElement | null>(null);
  const typedOverlayRef = useRef<HTMLSpanElement | null>(null);
  const typedTextRef = useRef<HTMLSpanElement | null>(null);
  const caretRef = useRef<HTMLSpanElement | null>(null);
  const wireframeModeRef = useRef(wireframeMode);

  useEffect(() => {
    wireframeModeRef.current = wireframeMode;
  }, [wireframeMode]);

  useEffect(() => {
    const contentEl = contentRef.current;
    const frameEl = frameRef.current;
    const containerEl = containerRef.current;
    const placeholderEl = placeholderRef.current;
    const typedOverlayEl = typedOverlayRef.current;
    const caretEl = caretRef.current;

    if (!contentEl || !frameEl || !containerEl) return;

    const entry: BuildJobEntry = {
      layerName,
      mode,
      grow,
      slideFrom,
      duplicateFrom,
      gapLabel,
      typedText,
      containerEl,
      contentEl,
      placeholderEl,
      frameEl,
      dimEl: dimRef.current,
      typedOverlayEl,
      typedTextEl: typedTextRef.current,
      caretEl,
      delayMs: phase === 'hero' ? 0 : delay,
    };

    if (reducedMotion || instant || hasLayerBuilt(layerName)) {
      forceFinalizeEntry(entry, wireframeModeRef.current);
      return;
    }

    // Initialize clean pre-build visual state (zero React state changes)
    contentEl.style.opacity = '0';
    contentEl.style.transform =
      mode === 'slide' && slideFrom
        ? `translate3d(${slideFrom.x}px, ${slideFrom.y}px, 0)`
        : 'translate3d(0, 0, 0) scale3d(0.985, 0.985, 1)';
    contentEl.style.clipPath =
      mode === 'image' ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)';

    if (placeholderEl) {
      placeholderEl.style.opacity = '0';
      placeholderEl.style.transform = 'scale3d(0.12, 0.12, 1)';
    }
    if (typedOverlayEl) {
      typedOverlayEl.style.opacity = '0';
      typedOverlayEl.style.transform = 'scale3d(1, 1, 1)';
    }
    if (typedTextRef.current) {
      typedTextRef.current.textContent = '';
    }
    if (caretEl) {
      caretEl.style.display = 'none';
    }

    frameEl.style.opacity = '0';
    frameEl.style.transform = 'scale3d(0.12, 0.12, 1)';
    frameEl.style.borderColor = '#0D99FF';

    let safetyTimer = 0;

    const speedFactor = buildSpeed === 0.5 ? 1.75 : buildSpeed === 1 ? 1.0 : 0.62;
    const scaledHeroDelay =
      phase === 'hero'
        ? Math.round((buildSpeed === 0.5 ? 1500 : buildSpeed === 1 ? 1100 : 760) + Math.max(0, delay - 1100) * speedFactor)
        : delay;
    const scaledScrollDelay = Math.round(delay * (buildSpeed === 0.5 ? 1.45 : buildSpeed === 1 ? 1.0 : 0.65));

    const submitJob = (delayMs: number) => {
      entry.delayMs = delayMs;
      enqueueBuild(entry);

      const safeTimeout = Math.round(delayMs + (buildSpeed === 0.5 ? 2100 : 1100));
      safetyTimer = window.setTimeout(() => {
        forceFinalizeEntry(entry, wireframeModeRef.current);
      }, safeTimeout);
    };

    if (phase === 'hero') {
      const timer = window.setTimeout(() => submitJob(0), scaledHeroDelay);
      return () => {
        window.clearTimeout(timer);
        if (safetyTimer) window.clearTimeout(safetyTimer);
      };
    }

    if (typeof IntersectionObserver === 'undefined') {
      submitJob(scaledScrollDelay);
      return () => {
        if (safetyTimer) window.clearTimeout(safetyTimer);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const item of entries) {
          if (item.isIntersecting) {
            observer.disconnect();
            submitJob(scaledScrollDelay);
            break;
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(containerEl);

    return () => {
      observer.disconnect();
      if (safetyTimer) window.clearTimeout(safetyTimer);
    };
  }, [
    buildEpoch,
    buildSpeed,
    phase,
    mode,
    grow,
    slideFrom,
    duplicateFrom,
    gapLabel,
    typedText,
    delay,
    layerName,
    reducedMotion,
    instant,
    hasLayerBuilt,
    enqueueBuild,
  ]);

  const handlePointerEnter = () => {
    if (!wireframeModeRef.current || !containerRef.current || !dimRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    dimRef.current.style.backgroundColor = '#0D99FF';
    dimRef.current.textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
  };

  const showPlaceholder = mode === 'box' || mode === 'image';

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      className={`blueprint-block relative ${className}`}
    >
      {/* Placeholder surface drawn first by crosshair cursor, then morphs into finished UI */}
      {showPlaceholder ? (
        <div
          ref={placeholderRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            transform: 'scale3d(0.12, 0.12, 1)',
            transformOrigin: 'top left',
          }}
          className={`bp-placeholder pointer-events-none absolute inset-0 z-10 flex items-center justify-center ${roundedClass}`}
        >
          {mode === 'image' ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-50"
            >
              <rect
                x="3"
                y="4"
                width="18"
                height="16"
                rx="2"
                stroke="#A3A3A3"
                strokeWidth="1.5"
              />
              <circle cx="8.5" cy="9.5" r="1.5" fill="#A3A3A3" />
              <path
                d="M4 17L9 12L13 15.5L16.5 12.5L20 17"
                stroke="#A3A3A3"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : null}
        </div>
      ) : null}

      {/* Typed text live overlay with blinking caret (zero layout shift) */}
      {mode === 'text' && typedText ? (
        <span
          ref={typedOverlayRef}
          aria-hidden="true"
          style={{ opacity: 0, transformOrigin: 'left center' }}
          className={`pointer-events-none absolute inset-0 z-20 inline-block ${typedClassName}`}
        >
          <span ref={typedTextRef} />
          <span ref={caretRef} className="bp-caret" style={{ display: 'none' }} />
        </span>
      ) : null}

      {/* Finished Content Layer */}
      <div
        ref={contentRef}
        className={`${mode === 'image' ? 'bp-content-wipe' : 'bp-content'} h-full`}
      >
        {children}
      </div>

      {/* #0D99FF / #F24822 Wireframe Selection Box + 7x7px Handles + Dimension/Gap Pill */}
      <div
        ref={frameRef}
        aria-hidden="true"
        className="bp-frame pointer-events-none absolute inset-0 z-30 border border-[#0D99FF]"
        style={{
          opacity: 0,
          transform: 'scale3d(0.12, 0.12, 1)',
        }}
      >
        <span className="absolute -top-[3.5px] -left-[3.5px] h-[7px] w-[7px] border border-[#0D99FF] bg-white" />
        <span className="absolute -top-[3.5px] -right-[3.5px] h-[7px] w-[7px] border border-[#0D99FF] bg-white" />
        <span className="absolute -bottom-[3.5px] -left-[3.5px] h-[7px] w-[7px] border border-[#0D99FF] bg-white" />
        <span className="absolute -right-[3.5px] -bottom-[3.5px] h-[7px] w-[7px] border border-[#0D99FF] bg-white" />

        <span
          ref={dimRef}
          className="font-hud absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 rounded-[2px] bg-[#0D99FF] px-1 py-[1px] text-[11px] leading-[16px] font-semibold text-white tabular-nums whitespace-nowrap"
        >
          0 × 0
        </span>
      </div>
    </div>
  );
}
