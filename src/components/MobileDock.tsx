import { CalendarIcon, ChatIcon, PhoneIcon } from './Icons';

interface MobileDockProps {
  hidden: boolean;
}

export function MobileDock({ hidden }: MobileDockProps) {
  return (
    <div
      aria-label="Quick contact"
      className={`fixed right-4 z-50 flex min-[901px]:hidden gap-2 bg-[rgba(30,26,20,0.95)] border border-line rounded-full p-2 shadow-[0_14px_34px_rgba(0,0,0,0.5)] transition-all duration-300 ${
        hidden ? 'translate-y-[90px] opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
      style={{ bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))' }}
    >
      <a
        href="tel:+16028070317"
        aria-label="Call ROYS at 602-807-0317"
        className="w-[52px] h-[52px] rounded-full flex items-center justify-center bg-copper text-ink border border-copper no-underline"
      >
        <PhoneIcon className="w-[23px] h-[23px]" />
      </a>
      <a
        href="sms:+16028070317"
        aria-label="Text ROYS at 602-807-0317"
        className="w-[52px] h-[52px] rounded-full flex items-center justify-center text-sand border border-[rgba(232,220,200,0.3)] no-underline"
      >
        <ChatIcon />
      </a>
      <a
        href="#book"
        aria-label="Book service"
        className="w-[52px] h-[52px] rounded-full flex items-center justify-center text-sand border border-[rgba(232,220,200,0.3)] no-underline"
      >
        <CalendarIcon />
      </a>
    </div>
  );
}
