import { useReveal } from '../hooks/useReveal';

export function StepsSection() {
  const headReveal = useReveal();
  const s1Reveal = useReveal();
  const s2Reveal = useReveal();
  const s3Reveal = useReveal();

  return (
    <section className="py-[54px] min-[901px]:py-[72px]">
      <div className="max-w-[1180px] mx-auto px-5">
        <div ref={headReveal.ref} className={`${headReveal.className} max-w-[720px] mb-9`}>
          <div className="w-16 h-8 border-[3px] border-copper border-b-0 rounded-t-[64px] mb-[18px]" aria-hidden="true" />
          <h2 className="text-[clamp(2rem,5vw,3.2rem)]">How it works</h2>
        </div>

        <div className="grid grid-cols-1 min-[901px]:grid-cols-3 gap-7">
          <div ref={s1Reveal.ref} className={`${s1Reveal.className} border-t border-line pt-6 relative`}>
            <span className="step-num-outline text-[3.4rem] leading-none block mb-3.5 tabular-nums">1</span>
            <h3 className="text-[1.4rem] mb-2">Call or text</h3>
            <p className="text-sand80 m-0">Reach ROYS at 602-807-0317, any hour. We are open 24 hours in Phoenix.</p>
          </div>

          <div ref={s2Reveal.ref} className={`${s2Reveal.className} border-t border-line pt-6 relative`}>
            <span className="step-num-outline text-[3.4rem] leading-none block mb-3.5 tabular-nums">2</span>
            <h3 className="text-[1.4rem] mb-2">Tell us what&rsquo;s happening</h3>
            <p className="text-sand80 m-0">
              What the system is doing, when it started, and your ZIP code so we can plan the visit.
            </p>
          </div>

          <div ref={s3Reveal.ref} className={`${s3Reveal.className} border-t border-line pt-6 relative`}>
            <span className="step-num-outline text-[3.4rem] leading-none block mb-3.5 tabular-nums">3</span>
            <h3 className="text-[1.4rem] mb-2">Book a time</h3>
            <p className="text-sand80 m-0">Pick a time that works for you and get the visit on the schedule.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
