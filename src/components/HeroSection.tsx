import { ArrowUpRight, Crosshair, Layers } from 'lucide-react';
import { HERO_FOCUS_CARDS, HERO_STATS, PROFILE } from '../data/portfolio';
import { AuroraCanvas } from './AuroraCanvas';
import { BlueprintReveal } from './BlueprintReveal';

const SLIDE_UP_SM = { x: 0, y: 22 };
const SLIDE_LEFT_SM = { x: -28, y: 0 };
const SLIDE_RIGHT_SM = { x: 28, y: 0 };

export function HeroSection() {
  return (
    <section
      id="intro"
      className="hero-bg-grid relative min-h-[100svh] overflow-hidden bg-[#050505] px-6 pt-[90px] pb-[84px] sm:px-8"
    >
      <AuroraCanvas />

      {/* Row 1: Full-bleed Crimson SVG Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-[1] mx-auto max-w-[1360px] select-none"
      >
        <BlueprintReveal
          phase="hero"
          mode="box"
          delay={1100}
          layerName="Hero_Wordmark"
          roundedClass="rounded-none"
        >
          <svg
            viewBox="0 0 1360 242"
            className="h-auto w-full overflow-visible"
            role="presentation"
          >
            <text
              x="50%"
              y="212"
              textAnchor="middle"
              fontFamily="'Bebas Neue', sans-serif"
              fontWeight="400"
              fontSize="248"
              letterSpacing="6"
              fill="rgba(201, 58, 58, 0.22)"
              stroke="#c93a3a"
              strokeWidth="1.5"
            >
              PORTFOLIO
            </text>
          </svg>
        </BlueprintReveal>
      </div>

      {/* Row 2: 3-Column Stage Grid */}
      <div className="relative z-[2] mx-auto -mt-[2.8vw] grid max-w-[1360px] grid-cols-1 items-end gap-x-[clamp(24px,3vw,48px)] gap-y-10 lg:min-h-[490px] lg:grid-cols-[minmax(320px,1.08fr)_minmax(260px,350px)_minmax(300px,1fr)]">
        {/* Left Column (.left-flank) */}
        <div className="order-2 flex flex-col justify-end pb-1 lg:order-1">
          <div className="mb-2.5 flex items-center gap-3">
            <BlueprintReveal
              phase="hero"
              mode="text"
              typedText={PROFILE.heroGreeting}
              typedClassName="font-script text-[clamp(30px,3vw,42px)] leading-none font-semibold text-white"
              delay={1220}
              layerName="Hero_Script"
              roundedClass="rounded-none"
            >
              <p className="font-script text-[clamp(30px,3vw,42px)] leading-none font-semibold text-white">
                {PROFILE.heroGreeting}
              </p>
            </BlueprintReveal>
            <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#737373] uppercase sm:inline">
              // ICA DOSSIER.02
            </span>
          </div>

          <div className="mb-4">
            <BlueprintReveal
              phase="hero"
              mode="text"
              grow
              typedText={`${PROFILE.heroName}.`}
              typedClassName="bg-[#ef4444] px-[15px] py-[4px] font-bebas text-[clamp(52px,5.6vw,84px)] leading-none font-normal tracking-tight text-white inline-block"
              delay={1380}
              layerName="Hero_Name"
              roundedClass="rounded-none"
              className="inline-block"
            >
              <div className="relative inline-block bg-[#ef4444] px-[15px] py-[4px]">
                <span className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 border-t border-l border-white/80" />
                <span className="pointer-events-none absolute -right-1 -bottom-1 h-2 w-2 border-r border-b border-white/80" />
                <h1 className="font-bebas text-[clamp(52px,5.6vw,84px)] leading-none font-normal tracking-tight text-white">
                  {PROFILE.heroName}.
                </h1>
              </div>
            </BlueprintReveal>
          </div>

          <BlueprintReveal
            phase="hero"
            mode="slide"
            slideFrom={SLIDE_LEFT_SM}
            delay={1560}
            layerName="Role_Badge"
            roundedClass="rounded-none"
            className="inline-block w-fit"
          >
            <span className="inline-flex items-center gap-2 border border-white/[0.16] border-l-2 border-l-[#ef4444] bg-[#0a0a0c] px-3.5 py-2 font-mono text-[12px] leading-none font-bold tracking-[0.08em] text-[#f5f5f5] uppercase">
              <Crosshair className="h-3.5 w-3.5 text-[#ef4444]" />
              <span>{PROFILE.heroEyebrow}</span>
            </span>
          </BlueprintReveal>

          <BlueprintReveal
            phase="hero"
            mode="slide"
            slideFrom={SLIDE_UP_SM}
            delay={1720}
            layerName="Bio_Copy"
            roundedClass="rounded-none"
            className="mt-5 mb-6"
          >
            <p className="max-w-[44ch] text-[15px] leading-[1.6] font-normal text-[#c4c4cb]">
              2nd-year Artificial Intelligence diploma student at{' '}
              <strong className="font-bold text-white">G.H. Raisoni Polytechnic</strong> &amp;{' '}
              <strong className="font-bold text-white">TECH-STORM</strong> forum anchor.
              Building Python &amp; NumPy ML workflows, Oracle SQL/PL/SQL databases, and C++
              systems.
            </p>
          </BlueprintReveal>

          <BlueprintReveal
            phase="hero"
            mode="box"
            delay={1880}
            layerName="CTA_Actions"
            roundedClass="rounded-none"
          >
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#matrix"
                className="inline-flex items-center gap-2 bg-[#ef4444] px-5 py-3.5 font-mono text-[12px] leading-none font-bold tracking-[0.08em] text-white uppercase transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#ff3333]"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#flagships"
                className="inline-flex items-center gap-2 border border-white/[0.18] bg-[#0f0f10] px-5 py-3.5 font-mono text-[12px] leading-none font-bold tracking-[0.08em] text-[#f5f5f5] uppercase transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#ef4444]/60"
              >
                <Layers className="h-3.5 w-3.5 text-[#ef4444]" />
                <span>VIEW ARCHITECTURE</span>
              </a>
            </div>
          </BlueprintReveal>

          {/* Bottom Stats Row */}
          <BlueprintReveal
            phase="hero"
            mode="slide"
            slideFrom={SLIDE_UP_SM}
            delay={2060}
            layerName="Hero_Metrics"
            roundedClass="rounded-none"
            className="mt-6"
          >
            <div className="grid grid-cols-2 border-t border-white/[0.16] sm:grid-cols-4">
              {HERO_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex min-h-[56px] flex-col justify-center py-2.5 ${
                    idx === 0 ? 'pr-2.5' : 'px-2.5 sm:border-l sm:border-white/[0.12]'
                  }`}
                >
                  <span
                    className={`font-mono text-[15px] leading-tight font-bold tracking-[-0.02em] whitespace-nowrap xl:text-[16px] ${
                      idx === 0 ? 'text-[#ef4444]' : 'text-white'
                    }`}
                  >
                    {stat.value}
                  </span>
                  <span className="mt-1 font-mono text-[10px] leading-tight font-medium tracking-[0.05em] text-[#a8a8b0] whitespace-nowrap uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </BlueprintReveal>
        </div>

        {/* Center Column: Hitman ICA Target Dossier Portrait Frame */}
        <div className="order-1 mx-auto w-full max-w-[345px] lg:order-2">
          <BlueprintReveal
            phase="hero"
            mode="image"
            delay={1660}
            layerName="Subject_Portrait"
            roundedClass="rounded-none"
          >
            <div className="relative aspect-[4/5] w-full border border-white/[0.1] bg-[linear-gradient(154deg,#070709_0%,#121216_58%,#050505_100%)]">
              {/* Tactical corner brackets */}
              <span className="pointer-events-none absolute top-2 left-2 z-10 h-3 w-3 border-t border-l border-[#ef4444]/80" />
              <span className="pointer-events-none absolute top-2 right-2 z-10 h-3 w-3 border-t border-r border-[#ef4444]/80" />

              {/* Offset Crimson Backdrop Panel w/ subtle ICA diagonal hatch + White Wireframe */}
              <div
                aria-hidden="true"
                className="ica-hatch pointer-events-none absolute inset-[15%_6%_0] translate-x-[12px] -translate-y-[12px] bg-[#dc2626]"
              >
                <div className="absolute inset-0 -translate-x-[12px] translate-y-[12px] border border-white/40" />
              </div>

              {/* Top-right ICA Target Lock Tag */}
              <div className="pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-1.5 border border-[#ef4444]/50 bg-black/85 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.16em] text-[#ef4444] uppercase">
                <span className="animate-beacon h-1.5 w-1.5 rounded-full bg-[#ef4444]" />
                <span>SUBJECT // AI-02</span>
              </div>

              {/* Portrait Cutout / Agent-47 Tailored Crimson-Tie Noir Silhouette */}
              <div className="hero-cutout-mask relative z-[2] h-full w-full overflow-hidden">
                {PROFILE.portraitSrc ? (
                  <>
                    <img
                      src={PROFILE.portraitSrc}
                      alt={`${PROFILE.fullName} — AI Systems & Data Engineering`}
                      className="h-full w-full object-cover object-bottom brightness-110 contrast-110"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(239,68,68,0.58)_0%,rgba(127,29,29,0.35)_60%,rgba(5,5,5,0.88)_100%)] mix-blend-multiply"
                    />
                  </>
                ) : (
                  <svg
                    viewBox="0 0 380 475"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-full w-full"
                    role="img"
                    aria-label="Manav Kale tactical dossier silhouette"
                  >
                    <defs>
                      <linearGradient
                        id="hitmanSuit"
                        x1="190"
                        y1="115"
                        x2="190"
                        y2="475"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#141418" />
                        <stop offset="55%" stopColor="#0A0A0D" />
                        <stop offset="100%" stopColor="#050505" />
                      </linearGradient>
                      <linearGradient
                        id="hitmanRim"
                        x1="280"
                        y1="95"
                        x2="120"
                        y2="375"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
                        <stop offset="50%" stopColor="#EF4444" stopOpacity="0.88" />
                        <stop offset="100%" stopColor="#050505" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>

                    {/* Faint Sniper/Target Crosshair Reticle Behind Subject */}
                    <circle
                      cx="190"
                      cy="176"
                      r="96"
                      stroke="rgba(255,255,255,0.16)"
                      strokeDasharray="3 5"
                    />
                    <path
                      d="M190 66V90M190 250V272M82 176H118M262 176H298"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1"
                    />

                    {/* Sculpted Head & Jawline Silhouette */}
                    <path
                      d="M190 92 C164 92 146 108 140 128 C134 146 136 168 140 184 C143 198 149 214 160 226 C170 236 179 242 190 242 C201 242 210 236 220 226 C231 214 237 198 240 184 C244 168 246 146 240 128 C234 108 216 92 190 92 Z"
                      fill="url(#hitmanSuit)"
                      stroke="url(#hitmanRim)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M137 146 C133 116 152 88 188 86 C224 85 246 112 243 146 C234 126 216 116 192 118 C166 120 148 132 137 146 Z"
                      fill="#09090C"
                    />
                    <path d="M167 228 L165 274 L215 274 L213 228 Z" fill="#111115" />

                    {/* Tailored Black Suit & Crisp White Shirt Collar */}
                    <path
                      d="M42 475 C52 372 86 302 138 280 L166 268 L190 368 L214 268 L242 280 C294 302 328 372 338 475 Z"
                      fill="url(#hitmanSuit)"
                      stroke="url(#hitmanRim)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M166 268 L190 368 L214 268 L198 263 L190 288 L182 263 Z"
                      fill="#F3F4F6"
                    />
                    {/* Sharp Suit Lapels */}
                    <path
                      d="M148 276 L176 382 L190 368 L166 268 Z"
                      fill="#18181D"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="1"
                    />
                    <path
                      d="M232 276 L204 382 L190 368 L214 268 Z"
                      fill="#18181D"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="1"
                    />
                    {/* Signature Crimson Tie */}
                    <path
                      d="M185 284 L195 284 L193 296 L187 296 Z"
                      fill="#EF4444"
                    />
                    <path
                      d="M187 296 L193 296 L198 366 L190 384 L182 366 Z"
                      fill="#DC2626"
                      stroke="rgba(255,255,255,0.25)"
                      strokeWidth="0.7"
                    />
                  </svg>
                )}
              </div>

              {/* Dossier Caption Plate */}
              <div className="absolute -left-2 bottom-3 z-[5] flex items-center gap-2 border border-[#ef4444] bg-black px-3 py-1.5">
                <span className="h-1.5 w-1.5 bg-[#ef4444]" />
                <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-white uppercase sm:text-[11px]">
                  {PROFILE.portraitCaption}
                </span>
              </div>
            </div>
          </BlueprintReveal>
        </div>

        {/* Right Column (.right-flank): ICA Briefing Cards + 6 Tech Pills */}
        <div className="order-3 flex flex-col justify-end gap-3 self-stretch lg:order-3">
          <div className="grid gap-3">
            {HERO_FOCUS_CARDS.map((card, index) => {
              const isRed = card.accent === 'red';
              const badgeLabel = isRed ? 'OBJECTIVE // AI' : 'INTEL // SQL';
              const indexLabel = `0${index + 1}.`;

              return (
                <BlueprintReveal
                  key={card.id}
                  phase="hero"
                  mode={index === 0 ? 'box' : 'duplicate'}
                  duplicateFrom="top"
                  gapLabel="↕ 12"
                  delay={index === 0 ? 1960 : 2260}
                  layerName={`Focus_0${index + 1}`}
                  roundedClass="rounded-none"
                >
                  <a
                    href={card.href}
                    className={`group relative flex flex-col justify-between border border-white/[0.1] border-l-2 bg-[#0e0e11] px-6 py-4.5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-white/[0.26] ${
                      isRed ? 'border-l-[#ef4444]' : 'border-l-[#0D99FF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[12px] font-bold text-[#ef4444]">
                        {indexLabel}
                      </span>
                      <span
                        className={`border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.08em] uppercase ${
                          isRed
                            ? 'border-[#ef4444]/40 bg-[#ef4444]/10 text-[#ef4444]'
                            : 'border-[#0D99FF]/40 bg-[#0D99FF]/10 text-[#0D99FF]'
                        }`}
                      >
                        {badgeLabel}
                      </span>
                    </div>

                    <h2 className="mt-2 font-display text-[19px] leading-[22px] font-bold tracking-[-0.01em] text-white">
                      {card.title}
                    </h2>

                    <p className="mt-1.5 text-[14px] leading-[21px] text-[#c4c4cb]">
                      {card.description}
                    </p>
                  </a>
                </BlueprintReveal>
              );
            })}
          </div>

          <BlueprintReveal
            phase="hero"
            mode="slide"
            slideFrom={SLIDE_RIGHT_SM}
            delay={2480}
            layerName="Stack_Pills"
            roundedClass="rounded-[4px]"
          >
            <div className="mt-0.5 flex flex-wrap gap-2">
              {PROFILE.techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[2px] border border-white/[0.12] bg-[#0c0c0f] px-2.5 py-[5px] font-mono text-[11px] leading-[12px] font-bold tracking-[0.06em] text-[#d4d4d8] uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </BlueprintReveal>
        </div>
      </div>
    </section>
  );
}
