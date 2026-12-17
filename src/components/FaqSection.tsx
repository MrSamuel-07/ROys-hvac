import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { ChevronDownIcon } from './Icons';

const FAQS = [
  {
    q: 'Are you really open 24 hours?',
    a: 'Yes. ROYS Air Conditioning & Heating is listed as open 24 hours in Phoenix. Call or text 602-807-0317 any time, including nights and weekends.',
  },
  {
    q: 'What area do you serve?',
    a: 'Phoenix, Arizona. If you are outside Phoenix, call and ask before booking so we can give you a straight answer.',
  },
  {
    q: 'How do I book?',
    a: 'Call or text 602-807-0317, or use the booking form above. The form prepares a text message with your details — you review it and tap send in your messaging app.',
  },
  {
    q: 'What should I tell you when I call?',
    a: 'What the system is doing (warm air, not starting, strange noises), when it started, and your ZIP code. That helps us understand the problem before the visit.',
  },
  {
    q: 'How much will it cost?',
    a: 'It depends on what the system needs, so we do not quote repair prices sight unseen. Call 602-807-0317 and describe the problem to talk through next steps and pricing.',
  },
];

export function FaqSection() {
  const headReveal = useReveal();
  const listReveal = useReveal();
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({});

  const toggle = (index: number) => {
    setOpenIndices((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section id="faq" className="pt-0 pb-[54px] min-[901px]:pb-[72px]">
      <div className="max-w-[1180px] mx-auto px-5">
        <div ref={headReveal.ref} className={`${headReveal.className} max-w-[720px] mb-9`}>
          <div className="w-16 h-8 border-[3px] border-copper border-b-0 rounded-t-[64px] mb-[18px]" aria-hidden="true" />
          <h2 className="text-[clamp(2rem,5vw,3.2rem)]">Common questions</h2>
        </div>

        <div ref={listReveal.ref} className={`${listReveal.className} max-w-[820px]`}>
          {FAQS.map((item, idx) => {
            const isOpen = !!openIndices[idx];
            return (
              <div key={item.q} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                  className="w-full bg-transparent border-0 text-sand text-left flex justify-between items-center gap-4 py-[22px] px-0.5 min-h-[56px] font-bold text-[1.05rem] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDownIcon
                    className={`w-[22px] h-[22px] text-copper shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="text-sand80 px-0.5 pb-6 max-w-[44rem]">
                    <p className="m-0">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
