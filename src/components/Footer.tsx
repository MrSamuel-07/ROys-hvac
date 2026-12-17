import { CopyButton } from './CopyButton';
import { LogoMark } from './Icons';

export type ModalType = 'privacy' | 'terms' | null;

interface FooterProps {
  onOpenModal: (modal: Exclude<ModalType, null>) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line pt-12 pb-[110px] bg-night">
      <div className="max-w-[1180px] mx-auto px-5">
        <div className="grid grid-cols-1 min-[901px]:grid-cols-[1.2fr_1fr_1fr] gap-9">
          <div>
            <a href="#top" aria-label="Back to top" className="flex items-center gap-3 no-underline mb-4">
              <LogoMark />
              <span className="leading-none">
                <b className="font-display text-[1.55rem] tracking-[0.06em] block font-bold">ROYS</b>
                <span className="block text-[0.68rem] tracking-[0.14em] uppercase text-sand60">
                  Air Conditioning &amp; Heating
                </span>
              </span>
            </a>
            <p className="text-sand60 text-[0.93rem] m-0">
              Phoenix, Arizona. Open 24 hours.
              <br />
              Instagram: @roysairconditioning
            </p>
          </div>

          <div>
            <h3 className="text-[1.15rem] mb-3.5">Contact</h3>
            <ul className="list-none m-0 p-0">
              <li className="py-1 text-sand60 text-[0.93rem]">
                <a href="tel:+16028070317" className="text-sand80 hover:text-sand">
                  Call 602-807-0317
                </a>
              </li>
              <li className="py-1 text-sand60 text-[0.93rem]">
                <a href="sms:+16028070317" className="text-sand80 hover:text-sand">
                  Text 602-807-0317
                </a>
              </li>
              <li className="py-1 text-sand60 text-[0.93rem]">
                <CopyButton text="602-807-0317" label="Copy number" className="mt-2" />
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[1.15rem] mb-3.5">Services</h3>
            <ul className="list-none m-0 p-0">
              <li className="py-1 text-sand60 text-[0.93rem]">AC repair</li>
              <li className="py-1 text-sand60 text-[0.93rem]">Heating service</li>
              <li className="py-1 text-sand60 text-[0.93rem]">Maintenance</li>
              <li className="py-1 text-sand60 text-[0.93rem]">System replacement</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-[22px] border-t border-line flex flex-wrap gap-x-7 gap-y-3 items-center text-sand60 text-[0.88rem]">
          <span>&copy; {year} ROYS Air Conditioning &amp; Heating, Phoenix, AZ.</span>
          <span>
            AZ ROC license #: <em>placeholder &mdash; pending owner confirmation</em>
          </span>
          <button
            type="button"
            onClick={() => onOpenModal('privacy')}
            className="bg-transparent border-0 text-sand80 hover:text-sand underline underline-offset-[3px] py-2.5 px-0 min-h-[44px] text-[0.92rem] font-semibold cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('terms')}
            className="bg-transparent border-0 text-sand80 hover:text-sand underline underline-offset-[3px] py-2.5 px-0 min-h-[44px] text-[0.92rem] font-semibold cursor-pointer"
          >
            Terms &amp; Conditions
          </button>
        </div>
      </div>
    </footer>
  );
}
