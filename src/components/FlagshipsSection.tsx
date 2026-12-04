import { useState } from 'react';
import { CheckCircle2, Code2, Layers } from 'lucide-react';
import {
  ARCHITECTURE_TABS,
  FEATURED_FLAGSHIP,
  SECONDARY_FLAGSHIPS,
} from '../data/portfolio';
import { BlueprintReveal } from './BlueprintReveal';

export function FlagshipsSection() {
  const [activeTabId, setActiveTabId] = useState(ARCHITECTURE_TABS[0].id);
  const activeTab =
    ARCHITECTURE_TABS.find((tab) => tab.id === activeTabId) ??
    ARCHITECTURE_TABS[0];

  return (
    <>
      <div className="mx-auto grid max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-[18px] px-6 pb-2.5 font-mono text-[11px] tracking-[0.16em] text-[#737373] uppercase">
        <span className="text-[#ef4444]">// 03.00</span>
        <span className="divider-line block w-full" />
        <span>ACTIVE_DEPLOYMENTS // DOSSIER [02 / 04]</span>
      </div>

      <section id="flagships" className="px-6 py-[100px] max-md:px-4 max-md:py-[60px]">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#ef4444] uppercase">
                ARCHITECTURAL SHOWCASE
              </span>
              <BlueprintReveal
                mode="text"
                typedText="Flagship Deployments"
                typedClassName="font-display text-[clamp(28px,3.8vw,42px)] leading-[1.2] font-extrabold tracking-[-0.03em] text-white"
                layerName="Showcase_Header"
                className="mt-2"
              >
                <h2 className="font-display text-[clamp(28px,3.8vw,42px)] leading-[1.2] font-extrabold tracking-[-0.03em] text-white">
                  Flagship Deployments
                </h2>
              </BlueprintReveal>
              <p className="mt-2 max-w-2xl text-[16px] text-[#a3a3a3]">
                End-to-end architectures uniting Oracle SQL/PL/SQL engines, Python &amp; NumPy
                pipelines, and algorithmic C++ systems.
              </p>
            </div>
            <span className="border border-white/[0.1] bg-[#0a0a0c] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#a3a3a3] uppercase">
              MISSION STATUS: VERIFIED
            </span>
          </div>

          <div className="flex flex-col gap-7">
            <BlueprintReveal mode="box" layerName="Core_System_Card" delay={40}>
              <div className="highlighted-arch-card p-7">
                <span className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-[#ef4444]" />
                <span className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-[#ef4444]" />

                <div className="mb-[18px] flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-[3px] bg-[#ef4444] px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.1em] text-white uppercase">
                      <Layers className="h-3.5 w-3.5" />
                      {FEATURED_FLAGSHIP.badge}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#a3a3a3] uppercase">
                      FORUM: TECH-STORM • DIPLOMA AI
                    </span>
                  </div>
                  <span className="font-mono text-[12px] tracking-[0.08em] text-[#ef4444] uppercase">
                    {FEATURED_FLAGSHIP.version}
                  </span>
                </div>

                <div className="max-w-4xl">
                  <h3 className="font-display text-[clamp(24px,2.8vw,34px)] leading-[1.2] font-extrabold tracking-[-0.03em] text-white">
                    {FEATURED_FLAGSHIP.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.6] text-[#a3a3a3]">
                    {FEATURED_FLAGSHIP.description}
                  </p>
                </div>

                <div className="my-7 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3">
                  {FEATURED_FLAGSHIP.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-[6px] border border-white/[0.1] border-t-2 border-t-[#ef4444]/60 bg-black/55 p-3.5"
                    >
                      <div className="font-mono text-[22px] font-bold tracking-[-0.02em] text-[#ef4444]">
                        {metric.value}
                      </div>
                      <div className="mt-1 font-mono text-[11px] tracking-[0.06em] text-[#a3a3a3] uppercase">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/[0.1] pt-6">
                  <div
                    role="tablist"
                    aria-label="System architecture layers"
                    className="mb-[18px] flex flex-wrap gap-2"
                  >
                    {ARCHITECTURE_TABS.map((tab) => {
                      const isActive = tab.id === activeTab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveTabId(tab.id)}
                          className={`cursor-pointer rounded-[4px] border px-3.5 py-2 font-mono text-[12px] font-semibold transition-colors duration-150 ${
                            isActive
                              ? 'border-[#ef4444] bg-[#ef4444] text-white'
                              : 'border-white/[0.1] bg-white/[0.03] text-[#a3a3a3] hover:border-[#ef4444]/40 hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    key={activeTab.id}
                    role="tabpanel"
                    className="animate-panel-enter grid min-h-[140px] grid-cols-1 gap-6 rounded-[6px] border border-white/[0.1] bg-black/65 p-5 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-7">
                      <div className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#ef4444] uppercase">
                        {activeTab.code} // LAYER SPECIFICATION
                      </div>
                      <h4 className="mt-1.5 font-display text-[18px] font-bold text-white">
                        {activeTab.heading}
                      </h4>
                      <p className="mt-2 text-[14px] leading-[1.6] text-[#a3a3a3]">
                        {activeTab.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {activeTab.specs.map((spec) => (
                          <li
                            key={spec}
                            className="flex items-start gap-2 text-[13px] text-[#f5f5f5]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ef4444]" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5">
                      <div className="flex h-full flex-col rounded-[6px] border border-white/[0.1] bg-[#0a0a0c]">
                        <div className="flex items-center justify-between border-b border-white/[0.1] px-3.5 py-2">
                          <span className="flex items-center gap-2 font-mono text-[11px] text-[#f5f5f5]">
                            <Code2 className="h-3.5 w-3.5 text-[#ef4444]" />
                            {activeTab.snippetTitle}
                          </span>
                          <span className="font-mono text-[10px] tracking-widest text-[#ef4444] uppercase">
                            ACTIVE SPEC
                          </span>
                        </div>
                        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#8fd0ff]">
                          <code>{activeTab.snippetLines.join('\n')}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {FEATURED_FLAGSHIP.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[3px] border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#a3a3a3]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </BlueprintReveal>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {SECONDARY_FLAGSHIPS.map((project, index) => (
                <BlueprintReveal
                  key={project.id}
                  mode={index === 0 ? 'box' : 'duplicate'}
                  duplicateFrom="left"
                  gapLabel="↔ 24"
                  delay={30 + index * 120}
                  layerName={`Project_0${index + 1}`}
                  className="h-full"
                >
                  <article className="arch-card flex h-full flex-col justify-between p-7">
                    <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-[#ef4444]/60" />
                    <span className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r border-b border-[#ef4444]/60" />

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block rounded-[3px] border border-[#ef4444]/35 bg-[#ef4444]/10 px-2 py-0.5 font-mono text-[11px] font-bold tracking-[0.06em] text-[#ef4444] uppercase">
                          {project.eyebrow}
                        </span>
                        <span className="font-mono text-[10px] text-[#737373]">
                          //0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-[20px] leading-[1.35] font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.6] text-[#a3a3a3]">
                        {project.summary}
                      </p>

                      <ul className="mt-5 space-y-1.5">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[13px] leading-[1.5] text-[#f5f5f5]"
                          >
                            <span className="font-mono text-[#ef4444]">&#9642;</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.1] pt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[3px] border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[#a3a3a3]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </BlueprintReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
