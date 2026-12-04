import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { BlueprintReveal } from './BlueprintReveal';

export function FooterSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div className="mx-auto grid max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-[18px] px-6 pb-2.5 font-mono text-[11px] tracking-[0.16em] text-[#737373] uppercase">
        <span className="text-[#ef4444]">// 05.00</span>
        <span className="divider-line block w-full" />
        <span>CONTRACT_INIT // CONTACT [04 / 04]</span>
      </div>

      <footer
        id="contact"
        data-footer-vortex
        className="px-6 pt-[100px] pb-[120px] max-md:px-4 max-md:py-[60px] max-md:pb-28"
      >
        <div className="mx-auto max-w-[1360px]">
          <BlueprintReveal mode="box" layerName="Footer_CTA">
            <div className="arch-card relative mx-auto max-w-[760px] overflow-hidden p-7 text-center sm:p-10">
              <span className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-[#ef4444]" />
              <span className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-[#ef4444]" />
              <span className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-[#ef4444]" />
              <span className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-[#ef4444]" />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-[60px] left-1/2 h-[200px] w-[320px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.24)_0%,transparent_70%)]"
              />

              <div className="relative z-[1]">
                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#ef4444] uppercase">
                  CONTRACT // OPEN FOR AI &amp; DATA COLLABORATIONS
                </span>

                <h2 className="mt-3 font-display text-[clamp(28px,3.5vw,40px)] leading-[1.2] font-extrabold tracking-[-0.03em] text-white">
                  Let&apos;s Architect Something Extraordinary.
                </h2>

                <p className="mx-auto mt-3 max-w-[520px] text-[15px] leading-[1.6] text-[#a3a3a3]">
                  Looking for an Artificial Intelligence diploma builder focused on Python,
                  NumPy, Oracle SQL/PL/SQL, C++, or a technical anchor for campus engineering
                  events? Reach out directly.
                </p>

                <div className="mt-7 mb-8 flex flex-wrap items-center justify-center gap-3">
                  <div className="inline-flex items-center gap-3.5 rounded-[6px] border border-white/[0.12] bg-black/65 py-2 pr-2.5 pl-[18px]">
                    <span className="font-mono text-[14px] text-[#f5f5f5] sm:text-[16px]">
                      {PROFILE.email}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-white/[0.1] bg-white/[0.06] px-2.5 py-1.5 font-mono text-[11px] text-white transition-colors hover:border-[#ef4444]/50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0ACF83]" />
                          <span className="text-[#0ACF83]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#a3a3a3]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#ef4444] px-5 py-3 font-mono text-[12px] font-bold tracking-[0.08em] text-white uppercase transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#ff3333]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>INITIATE CONTACT</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-[4px] border border-white/[0.1] bg-white/[0.04] px-4 py-2 font-mono text-[12px] text-[#a3a3a3] transition-colors hover:border-white/25 hover:text-white"
                  >
                    GITHUB
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-[4px] border border-white/[0.1] bg-white/[0.04] px-4 py-2 font-mono text-[12px] text-[#a3a3a3] transition-colors hover:border-white/25 hover:text-white"
                  >
                    LINKEDIN
                  </a>
                  <span className="rounded-[4px] border border-[#ef4444]/35 bg-[#ef4444]/10 px-4 py-2 font-mono text-[12px] text-[#ef4444]">
                    {PROFILE.forumRole}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5 border-t border-white/[0.1] pt-6 font-mono text-[11px] tracking-[0.1em] text-[#737373] uppercase">
                  <span>
                    &copy; 2026 {PROFILE.fullName} &bull; {PROFILE.institution}
                  </span>
                  <span>ICA SYSTEMS DOSSIER // AI &amp; DATA ARCHITECTURE</span>
                </div>
              </div>
            </div>
          </BlueprintReveal>
        </div>
      </footer>
    </>
  );
}
