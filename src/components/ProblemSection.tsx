import { useReveal } from '../hooks/useReveal';
import { AirflowIcon, PowerIcon, SpeakerIcon, ThermometerIcon } from './Icons';

export function ProblemSection() {
  const leftReveal = useReveal();
  const rightReveal = useReveal();

  return (
    <section className="py-[54px] min-[901px]:py-[72px]">
      <div className="max-w-[1180px] mx-auto px-5 grid grid-cols-1 min-[901px]:grid-cols-2 gap-12 items-start">
        <div ref={leftReveal.ref} className={leftReveal.className}>
          <div className="w-16 h-8 border-[3px] border-copper border-b-0 rounded-t-[64px] mb-[18px]" aria-hidden="true" />
          <div className="max-w-[720px] mb-[22px]">
            <h2 className="text-[clamp(2rem,5vw,3.2rem)]">When the house won&rsquo;t cool down</h2>
            <p className="text-sand80 mt-3.5 mb-0 text-[1.05rem]">
              In Phoenix heat, a struggling system does not get better on its own. If you notice any of these, it is time to call.
            </p>
          </div>
          <ul className="list-none m-0 p-0">
            <li className="flex gap-3.5 pt-1 pb-[18px] border-b border-line items-start">
              <ThermometerIcon className="w-6 h-6 text-copper shrink-0 mt-0.5" />
              <div>
                <b className="block text-[1.02rem]">Warm air from the vents</b>
                <span className="text-sand60 text-[0.95rem]">The system runs, but the air coming out is not cold.</span>
              </div>
            </li>
            <li className="flex gap-3.5 py-[18px] border-b border-line items-start">
              <PowerIcon className="w-6 h-6 text-copper shrink-0 mt-0.5" />
              <div>
                <b className="block text-[1.02rem]">System won&rsquo;t start</b>
                <span className="text-sand60 text-[0.95rem]">Nothing happens at the thermostat, or it shuts off right away.</span>
              </div>
            </li>
            <li className="flex gap-3.5 py-[18px] border-b border-line items-start">
              <AirflowIcon className="w-6 h-6 text-copper shrink-0 mt-0.5" />
              <div>
                <b className="block text-[1.02rem]">Rooms that never match</b>
                <span className="text-sand60 text-[0.95rem]">One end of the house is comfortable, the other never catches up.</span>
              </div>
            </li>
            <li className="flex gap-3.5 py-[18px] border-b border-line items-start">
              <SpeakerIcon className="w-6 h-6 text-copper shrink-0 mt-0.5" />
              <div>
                <b className="block text-[1.02rem]">New noises or smells</b>
                <span className="text-sand60 text-[0.95rem]">Grinding, buzzing, or a burning smell when the system kicks on.</span>
              </div>
            </li>
          </ul>
        </div>

        <div
          ref={rightReveal.ref}
          className={`${rightReveal.className} bg-panel border border-line rounded-[18px] p-[30px]`}
        >
          <h3 className="text-[1.7rem] mb-3">Not sure what it is?</h3>
          <p className="text-sand80 m-0 mb-[22px]">
            Describe what the system is doing when you call or text. A few details up front help us understand the problem before anyone comes out: when it started, what changed, and whether the system is running at all.
          </p>
          <a
            href="sms:+16028070317"
            className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-full border border-transparent bg-copper hover:bg-copper-hover text-ink font-bold no-underline text-base transition-colors duration-200 whitespace-nowrap"
          >
            Text 602-807-0317
          </a>
        </div>
      </div>
    </section>
  );
}
