import { Cpu, Database, Mic } from 'lucide-react';
import {
  ABOUT_QUOTE,
  PHILOSOPHY_PILLARS,
  type PhilosophyPillar,
} from '../data/portfolio';
import { BlueprintReveal } from './BlueprintReveal';

const SLIDE_LEFT = { x: -30, y: 0 };

function PillarIcon({ icon }: { icon: PhilosophyPillar['icon'] }) {
  switch (icon) {
    case 'cpu':
      return <Cpu className="h-5 w-5 text-[#ef4444]" />;
    case 'database':
      return <Database className="h-5 w-5 text-[#ef4444]" />;
    case 'mic':
      return <Mic className="h-5 w-5 text-[#ef4444]" />;
  }
}

export function AboutSection() {
  return (
    <>
      <div className="mx-auto grid max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-[18px] px-6 pb-2.5 font-mono text-[11px] tracking-[0.16em] text-[#737373] uppercase">
        <span className="text-[#ef4444]">// 02.00</span>
        <span className="divider-line block w-full" />
        <span>ICA_BRIEFING // PROFILE [01 / 04]</span>
      </div>

      <section id="about" className="px-6 py-[100px] max-md:px-4 max-md:py-[60px]">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#ef4444] uppercase">
                OPERATIVE PROFILE // ENGINEER BRIEFING
              </span>
              <BlueprintReveal
                mode="text"
                typedText="Background & Philosophy"
                typedClassName="font-display text-[clamp(28px,3.8vw,42px)] leading-[1.2] font-extrabold tracking-[-0.03em] text-white"
                layerName="Profile_Header"
                className="mt-2"
              >
                <h2 className="font-display text-[clamp(28px,3.8vw,42px)] leading-[1.2] font-extrabold tracking-[-0.03em] text-white">
                  Background &amp; Philosophy
                </h2>
              </BlueprintReveal>
            </div>
            <span className="border border-white/[0.1] bg-[#0a0a0c] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#a3a3a3] uppercase">
              CLEARANCE: AI DIPLOMA YR-02
            </span>
          </div>

          <div className="arch-card grid grid-cols-1 gap-8 p-7 lg:grid-cols-2">
            {/* Tactical Corner Brackets */}
            <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#ef4444]/60" />
            <span className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-[#ef4444]/60" />

            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-4 text-[16px] leading-[1.65] text-[#a3a3a3]">
                <BlueprintReveal mode="slide" slideFrom={SLIDE_LEFT} layerName="Bio_Para_01" delay={20}>
                  <p>
                    As a 2nd-year Artificial Intelligence diploma student at{' '}
                    <strong className="font-semibold text-white">
                      G.H. Raisoni Polytechnic
                    </strong>
                    , I build software from first principles—understanding how structured
                    storage schemas feed directly into numerical computation and machine learning
                    inference.
                  </p>
                </BlueprintReveal>

                <BlueprintReveal mode="slide" slideFrom={SLIDE_LEFT} layerName="Bio_Para_02" delay={75}>
                  <p>
                    My hands-on engineering spans{' '}
                    <strong className="font-semibold text-white">Python &amp; NumPy</strong>,{' '}
                    <strong className="font-semibold text-white">Oracle SQL &amp; PL/SQL</strong>
                    , <strong className="font-semibold text-white">C++</strong>, and{' '}
                    <strong className="font-semibold text-white">Machine Learning</strong>.
                    Whether normalizing multi-table schemas with triggers or vectorizing
                    statistical pipelines, I prioritize deterministic behavior.
                  </p>
                </BlueprintReveal>

                <BlueprintReveal mode="slide" slideFrom={SLIDE_LEFT} layerName="Bio_Para_03" delay={130}>
                  <p>
                    Beyond development, I serve as the college forum anchor for{' '}
                    <strong className="font-semibold text-white">TECH-STORM</strong>—hosting
                    technical dialogues, breaking down applied AI architectures for peers, and
                    fostering collaborative campus engineering.
                  </p>
                </BlueprintReveal>
              </div>

              <BlueprintReveal mode="box" layerName="Pull_Quote" delay={150} roundedClass="rounded-[6px]">
                <blockquote className="ica-crimson-hatch border-l-[3px] border-[#ef4444] py-3.5 pr-4 pl-[18px] text-[16px] leading-[1.6] text-[#f5f5f5] italic">
                  &ldquo;{ABOUT_QUOTE}&rdquo;
                </blockquote>
              </BlueprintReveal>
            </div>

            <div className="flex flex-col justify-center gap-4">
              {PHILOSOPHY_PILLARS.map((pillar, index) => (
                <BlueprintReveal
                  key={pillar.id}
                  mode={index === 0 ? 'box' : 'duplicate'}
                  duplicateFrom="top"
                  gapLabel="↕ 16"
                  delay={40 + index * 95}
                  layerName={`Pillar_0${index + 1}`}
                  roundedClass="rounded-[6px]"
                >
                  <div className="flex items-start gap-4 rounded-[6px] border border-white/[0.1] border-l-2 border-l-[#ef4444]/60 bg-black/55 p-5 transition-colors duration-200 hover:border-[#ef4444]/45">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#ef4444]/35 bg-[#ef4444]/10">
                      <PillarIcon icon={pillar.icon} />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#ef4444] uppercase">
                        {pillar.subtitle}
                      </div>
                      <h3 className="mt-0.5 font-display text-[18px] font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-[1.55] text-[#a3a3a3]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </BlueprintReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
