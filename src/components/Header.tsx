import { LogoMark, PhoneIcon } from './Icons';

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[rgba(22,19,15,0.92)] backdrop-blur-[10px] border-b border-line">
      <div className="max-w-[1180px] mx-auto px-5 flex items-center gap-4 min-h-[64px]">
        <a
          href="#top"
          aria-label="ROYS Air Conditioning and Heating, Phoenix"
          className="flex items-center gap-3 no-underline shrink-0"
        >
          <LogoMark />
          <span className="leading-none">
            <b className="font-display text-[1.55rem] tracking-[0.06em] block font-bold">ROYS</b>
            <span className="hidden sm:block text-[0.68rem] tracking-[0.14em] uppercase text-sand60">
              Air Conditioning &amp; Heating
            </span>
          </span>
        </a>

        <nav aria-label="Page sections" className="hidden min-[901px]:flex ml-auto gap-[26px]">
          <a href="#services" className="no-underline font-semibold text-[0.95rem] text-sand80 hover:text-sand py-2.5 px-0.5 whitespace-nowrap">
            Services
          </a>
          <a href="#reviews" className="no-underline font-semibold text-[0.95rem] text-sand80 hover:text-sand py-2.5 px-0.5 whitespace-nowrap">
            Reviews
          </a>
          <a href="#faq" className="no-underline font-semibold text-[0.95rem] text-sand80 hover:text-sand py-2.5 px-0.5 whitespace-nowrap">
            FAQ
          </a>
        </nav>

        <div className="ml-auto min-[901px]:ml-0 flex items-center gap-2.5 shrink-0">
          <a
            href="tel:+16028070317"
            className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-4 sm:px-5 py-2.5 rounded-full border border-transparent bg-copper hover:bg-copper-hover text-ink font-bold no-underline text-[0.95rem] sm:text-base transition-colors duration-200 whitespace-nowrap"
          >
            <PhoneIcon />
            <span>602-807-0317</span>
          </a>
        </div>
      </div>
    </header>
  );
}
