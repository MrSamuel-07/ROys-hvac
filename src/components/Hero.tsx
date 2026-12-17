import { CopyButton } from './CopyButton';
import { DesertNightIllustration, PhoneIcon } from './Icons';

export function Hero() {
  return (
    <div
      className="relative overflow-hidden pt-[38px] min-[901px]:pt-[56px]"
      style={{
        background: 'radial-gradient(900px 480px at 85% -10%, rgba(217, 142, 74, 0.22), transparent 60%), #16130f',
      }}
    >
      <div className="max-w-[1180px] mx-auto px-5">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <div className="flex flex-wrap gap-x-[22px] gap-y-2.5 items-center mb-[22px] font-semibold text-[0.95rem]">
              <span className="inline-flex items-center gap-2 tabular-nums">
                <span className="text-copper tracking-[2px] text-base" aria-hidden="true">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </span>{' '}
                5.0 &middot; 83 Google reviews
              </span>
              <span className="inline-flex items-center gap-2 text-sand">
                <span className="w-[9px] h-[9px] rounded-full bg-[#7fc97f] shrink-0" aria-hidden="true" /> Open 24 hours
              </span>
              <span className="text-sand60">Phoenix, Arizona</span>
            </div>

            <h1 className="text-[clamp(2.9rem,8.5vw,5.6rem)] font-bold">
              Phoenix AC down?
              <br />
              <span className="text-copper">
                We&rsquo;re open
                <br />
                24 hours.
              </span>
            </h1>

            <p className="text-sand80 text-[1.13rem] max-w-[34rem] mt-[22px] mb-[30px]">
              ROYS Air Conditioning &amp; Heating serves Phoenix homes day and night. Call or text now, or send a booking request and tell us what your system is doing.
            </p>

            <div className="flex flex-wrap gap-3 items-center">
              <a
                href="tel:+16028070317"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-full border border-transparent bg-copper hover:bg-copper-hover text-ink font-bold no-underline text-base transition-colors duration-200 whitespace-nowrap"
              >
                <PhoneIcon />
                <span>Call 602-807-0317</span>
              </a>
              <a
                href="#book"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-full border border-[rgba(232,220,200,0.4)] hover:border-sand bg-transparent text-sand font-bold no-underline text-base transition-colors duration-200 whitespace-nowrap"
              >
                Book service
              </a>
              <CopyButton text="602-807-0317" label="Copy number" showIcon />
            </div>

            <p className="text-sand60 text-[0.9rem] mt-4">
              Air conditioning &amp; heating service in Phoenix. Find us on Instagram: @roysairconditioning
            </p>
          </div>

          <div className="relative" aria-hidden="true">
            <DesertNightIllustration />
            <div className="absolute left-[18px] bottom-[18px] bg-[rgba(22,19,15,0.88)] border border-line rounded-[14px] px-4 py-3 flex gap-3.5 items-center">
              <span className="font-display text-[2rem] leading-none text-copper font-semibold">24H</span>
              <span className="leading-[1.3]">
                <small className="text-sand80 block text-[0.8rem]">Open around the clock</small>
                <small className="text-sand80 block text-[0.8rem]">Phoenix, Arizona</small>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-b border-line mt-[56px] bg-night2">
        <div className="max-w-[1180px] mx-auto px-5 grid grid-cols-2 min-[901px]:grid-cols-4">
          <div className="py-[22px] px-5 text-center">
            <b className="font-display text-[1.5rem] block uppercase tracking-[0.02em] font-semibold tabular-nums">
              5.0 &#9733;
            </b>
            <span className="text-sand60 text-[0.85rem]">Google rating</span>
          </div>
          <div className="py-[22px] px-5 text-center border-l border-line">
            <b className="font-display text-[1.5rem] block uppercase tracking-[0.02em] font-semibold tabular-nums">83</b>
            <span className="text-sand60 text-[0.85rem]">Google reviews</span>
          </div>
          <div className="py-[22px] px-5 text-center border-t border-line min-[901px]:border-t-0 min-[901px]:border-l">
            <b className="font-display text-[1.5rem] block uppercase tracking-[0.02em] font-semibold">24 hours</b>
            <span className="text-sand60 text-[0.85rem]">Open day &amp; night</span>
          </div>
          <div className="py-[22px] px-5 text-center border-t border-l border-line min-[901px]:border-t-0">
            <b className="font-display text-[1.5rem] block uppercase tracking-[0.02em] font-semibold">Phoenix</b>
            <span className="text-sand60 text-[0.85rem]">Arizona service area</span>
          </div>
        </div>
      </div>
    </div>
  );
}
