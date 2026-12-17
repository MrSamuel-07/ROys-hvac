import { useReveal } from '../hooks/useReveal';
import { FlameIcon, SnowflakeIcon, WrenchIcon } from './Icons';

interface ServicesSectionProps {
  onBookService: (service: string) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const headReveal = useReveal();
  const c1Reveal = useReveal<HTMLElement>();
  const c2Reveal = useReveal<HTMLElement>();
  const c3Reveal = useReveal<HTMLElement>();

  return (
    <section id="services" className="py-[54px] min-[901px]:py-[72px] bg-paper text-ink">
      <div className="max-w-[1180px] mx-auto px-5">
        <div ref={headReveal.ref} className={`${headReveal.className} max-w-[720px] mb-9`}>
          <div className="w-16 h-8 border-[3px] border-copper2 border-b-0 rounded-t-[64px] mb-[18px]" aria-hidden="true" />
          <h2 className="text-[clamp(2rem,5vw,3.2rem)]">Services</h2>
          <p className="text-[rgba(26,20,13,0.72)] mt-3.5 mb-0 text-[1.05rem]">
            Air conditioning and heating work for Phoenix homes. Pick a service to start a booking request, or call and talk it through.
          </p>
        </div>

        <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-0 border-t-2 border-[rgba(26,20,13,0.85)]">
          <article ref={c1Reveal.ref} className={`${c1Reveal.className} pt-[30px] pb-[34px] px-7 border-b border-[rgba(26,20,13,0.18)]`}>
            <SnowflakeIcon className="w-[34px] h-[34px] text-copper2 mb-[18px]" />
            <h3 className="text-[1.65rem] mb-2.5">AC Repair</h3>
            <p className="text-[rgba(26,20,13,0.72)] m-0 mb-4">
              Cooling problems diagnosed and repaired so your home gets back to comfortable.
            </p>
            <ul className="list-none m-0 mb-[22px] p-0">
              <li className="py-[7px] border-t border-[rgba(26,20,13,0.12)] font-semibold text-[0.95rem]">
                Not cooling / warm air
              </li>
              <li className="py-[7px] border-t border-[rgba(26,20,13,0.12)] font-semibold text-[0.95rem]">
                System won&rsquo;t start
              </li>
              <li className="py-[7px] border-t border-[rgba(26,20,13,0.12)] font-semibold text-[0.95rem]">
                Unusual noises
              </li>
            </ul>
            <button
              type="button"
              onClick={() => onBookService('AC repair')}
              className="bg-transparent border-0 py-2.5 px-0 min-h-[44px] font-bold text-copper2 underline underline-offset-4 text-base cursor-pointer"
            >
              Book AC repair &rarr;
            </button>
          </article>

          <article
            ref={c2Reveal.ref}
            className={`${c2Reveal.className} pt-[30px] pb-[34px] px-7 border-b border-[rgba(26,20,13,0.18)] min-[901px]:border-l`}
          >
            <FlameIcon className="w-[34px] h-[34px] text-copper2 mb-[18px]" />
            <h3 className="text-[1.65rem] mb-2.5">Heating Service</h3>
            <p className="text-[rgba(26,20,13,0.72)] m-0 mb-4">
              Heating checks and repairs for the cold desert nights when the furnace or heat pump matters.
            </p>
            <ul className="list-none m-0 mb-[22px] p-0">
              <li className="py-[7px] border-t border-[rgba(26,20,13,0.12)] font-semibold text-[0.95rem]">
                No heat / weak heat
              </li>
              <li className="py-[7px] border-t border-[rgba(26,20,13,0.12)] font-semibold text-[0.95rem]">
                Heater won&rsquo;t stay on
              </li>
              <li className="py-[7px] border-t border-[rgba(26,20,13,0.12)] font-semibold text-[0.95rem]">
                Seasonal heating check
              </li>
            </ul>
            <button
              type="button"
              onClick={() => onBookService('Heating service')}
              className="bg-transparent border-0 py-2.5 px-0 min-h-[44px] font-bold text-copper2 underline underline-offset-4 text-base cursor-pointer"
            >
              Book heating service &rarr;
            </button>
          </article>

          <article
            ref={c3Reveal.ref}
            className={`${c3Reveal.className} pt-[30px] pb-[34px] px-7 border-b border-[rgba(26,20,13,0.18)] min-[901px]:border-l`}
          >
            <WrenchIcon className="w-[34px] h-[34px] text-copper2 mb-[18px]" />
            <h3 className="text-[1.65rem] mb-2.5">Maintenance &amp; Replacement</h3>
            <p className="text-[rgba(26,20,13,0.72)] m-0 mb-4">
              Routine maintenance to keep a system ready for summer, and replacement guidance when repair no longer makes sense.
            </p>
            <ul className="list-none m-0 mb-[22px] p-0">
              <li className="py-[7px] border-t border-[rgba(26,20,13,0.12)] font-semibold text-[0.95rem]">
                Maintenance visit
              </li>
              <li className="py-[7px] border-t border-[rgba(26,20,13,0.12)] font-semibold text-[0.95rem]">
                System replacement
              </li>
              <li className="py-[7px] border-t border-[rgba(26,20,13,0.12)] font-semibold text-[0.95rem]">
                Not sure &mdash; help me decide
              </li>
            </ul>
            <button
              type="button"
              onClick={() => onBookService('Maintenance')}
              className="bg-transparent border-0 py-2.5 px-0 min-h-[44px] font-bold text-copper2 underline underline-offset-4 text-base cursor-pointer"
            >
              Book maintenance &rarr;
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
