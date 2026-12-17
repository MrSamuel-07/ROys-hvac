import { useReveal } from '../hooks/useReveal';

export function FinalCta() {
  const reveal = useReveal();

  return (
    <section
      className="py-[54px] min-[901px]:py-[72px] border-t border-line text-center"
      style={{
        background: 'radial-gradient(800px 420px at 50% 120%, rgba(217, 142, 74, 0.3), transparent 65%), #1e1a14',
      }}
    >
      <div ref={reveal.ref} className={`${reveal.className} max-w-[1180px] mx-auto px-5`}>
        <h2 className="text-[clamp(2.4rem,7vw,4.4rem)]">
          Hot house?
          <br />
          One call, any hour.
        </h2>
        <p className="text-sand80 mt-[18px] mb-[30px] mx-auto max-w-[32rem]">
          ROYS Air Conditioning &amp; Heating &mdash; Phoenix, AZ. Rated 5.0 from 83 Google reviews, open 24 hours.
        </p>
        <div className="flex flex-wrap gap-3 items-center justify-center">
          <a
            href="tel:+16028070317"
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-full border border-transparent bg-copper hover:bg-copper-hover text-ink font-bold no-underline text-base transition-colors duration-200 whitespace-nowrap"
          >
            Call 602-807-0317
          </a>
          <a
            href="#book"
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-full border border-[rgba(232,220,200,0.4)] hover:border-sand bg-transparent text-sand font-bold no-underline text-base transition-colors duration-200 whitespace-nowrap"
          >
            Book service
          </a>
        </div>
      </div>
    </section>
  );
}
