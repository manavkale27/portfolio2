import { useEffect, useState } from 'react';
import { TerminalSquare } from 'lucide-react';
import {
  MATRIX_FILTERS,
  MATRIX_PROJECTS,
  type MatrixCategory,
} from '../data/portfolio';
import { BlueprintReveal } from './BlueprintReveal';
import { useCursorOrchestrator } from './CursorOrchestrator';

export function MatrixSection() {
  const { buildEpoch } = useCursorOrchestrator();
  const [selectedCategory, setSelectedCategory] =
    useState<MatrixCategory>('All Systems');
  const [hasFiltered, setHasFiltered] = useState(false);

  useEffect(() => {
    setHasFiltered(false);
  }, [buildEpoch]);

  const visibleProjects =
    selectedCategory === 'All Systems'
      ? MATRIX_PROJECTS
      : MATRIX_PROJECTS.filter((item) => item.category === selectedCategory);

  const countForCategory = (category: MatrixCategory) =>
    category === 'All Systems'
      ? MATRIX_PROJECTS.length
      : MATRIX_PROJECTS.filter((item) => item.category === category).length;

  const handleSelectCategory = (category: MatrixCategory) => {
    setHasFiltered(true);
    setSelectedCategory(category);
  };

  return (
    <>
      <div className="mx-auto grid max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-[18px] px-6 pb-2.5 font-mono text-[11px] tracking-[0.16em] text-[#737373] uppercase">
        <span className="text-[#ef4444]">// 04.00</span>
        <span className="divider-line block w-full" />
        <span>SYSTEMS_INDEX // ARCHIVE [03 / 04]</span>
      </div>

      <section id="matrix" className="px-6 py-[100px] max-md:px-4 max-md:py-[60px]">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#ef4444] uppercase">
                TACTICAL ENGINEERING INDEX
              </span>
              <BlueprintReveal
                mode="text"
                typedText="The Systems Matrix"
                typedClassName="font-display text-[clamp(28px,3.8vw,42px)] leading-[1.2] font-extrabold tracking-[-0.03em] text-white"
                layerName="Matrix_Header"
                className="mt-2"
              >
                <h2 className="font-display text-[clamp(28px,3.8vw,42px)] leading-[1.2] font-extrabold tracking-[-0.03em] text-white">
                  The Systems Matrix
                </h2>
              </BlueprintReveal>
              <p className="mt-2 max-w-2xl text-[16px] text-[#a3a3a3]">
                Applied Python, NumPy, Oracle SQL/PL/SQL, and C++ engineering modules spanning
                machine learning pipelines, relational systems, and TECH-STORM demos.
              </p>
            </div>
            <span className="border border-white/[0.1] bg-[#0a0a0c] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#a3a3a3] uppercase">
              08 MODULES CATALOGED
            </span>
          </div>

          <div
            role="group"
            aria-label="Filter projects by engineering category"
            className="mb-7 flex flex-wrap gap-2"
          >
            {MATRIX_FILTERS.map((category) => {
              const active = selectedCategory === category;
              const count = String(countForCategory(category)).padStart(2, '0');

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectCategory(category)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-[4px] border px-4 py-1.5 font-mono text-[12px] font-medium transition-colors duration-150 ${
                    active
                      ? 'border-[#ef4444] bg-[#ef4444] font-semibold text-white'
                      : 'border-white/[0.1] bg-white/[0.03] text-[#a3a3a3] hover:border-[#ef4444]/40 hover:text-white'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-[3px] px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-black/25 text-white' : 'bg-black/40 text-[#a3a3a3]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={selectedCategory}
            className="animate-panel-enter grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleProjects.map((item, idx) => {
              const col = idx % 4;
              return (
                <BlueprintReveal
                  key={item.id}
                  layerName={item.code}
                  mode={col === 0 ? 'box' : 'duplicate'}
                  duplicateFrom="left"
                  gapLabel="↔ 20"
                  delay={col * 95}
                  instant={hasFiltered}
                  className="h-full"
                >
                  <article className="arch-card group flex h-full flex-col justify-between p-7">
                    <span className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-[#ef4444]/50" />
                    <span className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r border-b border-[#ef4444]/50" />

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-[3px] border border-[#ef4444]/35 bg-[#ef4444]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#ef4444]">
                          {item.category}
                        </span>
                        <span className="flex items-center gap-1 font-mono text-[11px] text-[#737373]">
                          <TerminalSquare className="h-3.5 w-3.5 text-[#737373] transition-colors group-hover:text-[#ef4444]" />
                          {item.code}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-[18px] leading-[1.4] font-bold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.5] text-[#a3a3a3]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.1] pt-4">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[3px] border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[#a3a3a3]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </BlueprintReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
