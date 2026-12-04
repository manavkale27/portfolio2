import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-[18px] z-[35] flex justify-center px-4">
      <div className="pointer-events-auto relative flex w-full max-w-fit items-center justify-between gap-5 rounded-full border border-white/[0.18] bg-black px-[18px] py-2 transition-[border-color] duration-200 hover:border-white/[0.28]">
        {/* Left: 26x26px red square MK monogram + MANAV KALE // ICA.02 */}
        <a href="#intro" className="group flex items-center gap-2.5 focus:outline-none">
          <span className="flex h-[26px] w-[26px] items-center justify-center rounded-[3px] bg-[#ef4444] font-display text-[11px] font-extrabold tracking-[-0.02em] text-white transition-transform duration-200 group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#f5f5f5] uppercase">
            {PROFILE.navName}
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.12em] text-[#ef4444] sm:inline">
            //02
          </span>
        </a>

        {/* Center: Intro, About, Flagships, Matrix, Contact */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 md:flex">
          {NAV_LINKS.map((item) => {
            const sectionId = item.href.replace('#', '');
            const isActive = activeSection === sectionId;

            return (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full border px-3 py-1.5 font-sans text-[13px] transition-colors duration-150 ${
                  isActive
                    ? 'border-[#ef4444]/35 bg-[#ef4444]/10 font-semibold text-white'
                    : 'border-transparent font-medium text-[#a3a3a3] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Status Pill + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 border-l border-white/[0.1] pl-2.5">
          <div className="hidden items-center gap-2 sm:flex">
            <span className="animate-beacon h-[7px] w-[7px] rounded-full bg-[#ef4444]" />
            <span className="font-mono text-[11px] font-normal text-[#f5f5f5] whitespace-nowrap uppercase">
              {PROFILE.statusBadge}
            </span>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.12] bg-[#0a0a0a] text-white md:hidden"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="animate-panel-enter absolute top-[calc(100%+10px)] right-0 left-0 rounded-[12px] border border-white/[0.14] bg-[#0a0a0a] p-2.5 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-[6px] border px-3 py-2 font-mono text-xs uppercase ${
                      isActive
                        ? 'border-[#ef4444]/35 bg-[#ef4444]/10 text-white'
                        : 'border-transparent text-[#a3a3a3] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? <span className="h-1.5 w-1.5 rounded-full bg-[#ef4444]" /> : null}
                  </a>
                );
              })}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
