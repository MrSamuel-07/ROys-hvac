export function LogoMark({ className = 'w-[42px] h-[42px] shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M6 34a18 18 0 0 1 36 0" fill="none" stroke="#d98e4a" strokeWidth="4" strokeLinecap="round" />
      <path d="M4 40h40" stroke="#e8dcc8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="24" cy="30" r="4" fill="#d98e4a" />
    </svg>
  );
}

export function PhoneIcon({ className = 'w-5 h-5 shrink-0' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" />
    </svg>
  );
}

export function CopyIcon({ className = 'w-[15px] h-[15px] shrink-0' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function ThermometerIcon({ className = 'w-6 h-6 text-copper shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />
    </svg>
  );
}

export function PowerIcon({ className = 'w-6 h-6 text-copper shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M12 2v10" />
      <path d="M18.4 6.6a9 9 0 1 1-12.8 0" />
    </svg>
  );
}

export function AirflowIcon({ className = 'w-6 h-6 text-copper shrink-0' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12h18" />
      <path d="M3 6h18" />
      <path d="M3 18h12" />
    </svg>
  );
}

export function SpeakerIcon({ className = 'w-6 h-6 text-copper shrink-0' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

export function SnowflakeIcon({ className = 'w-[34px] h-[34px] text-copper2' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M12 2v20" />
      <path d="m4 6 16 12" />
      <path d="m20 6-16 12" />
      <path d="M12 2l-2.5 3M12 2l2.5 3M12 22l-2.5-3M12 22l2.5-3" />
    </svg>
  );
}

export function FlameIcon({ className = 'w-[34px] h-[34px] text-copper2' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22c4.4 0 7-2.8 7-6.5 0-3-1.8-5.2-3.2-7C14.5 6.8 13.5 5 13.5 2c-3 2-4.7 4.6-4.9 7.2-.1 1.2.2 2.4.8 3.4-.9-.5-1.6-1.4-2-2.6C5.9 11.4 5 13.3 5 15.5 5 19.2 7.6 22 12 22z" />
    </svg>
  );
}

export function WrenchIcon({ className = 'w-[34px] h-[34px] text-copper2' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18v3h3l5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z" />
    </svg>
  );
}

export function PhotoPlaceholderIcon({ className = 'w-[30px] h-[30px] text-copper' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  );
}

export function ChevronDownIcon({ className = 'w-[22px] h-[22px] text-copper shrink-0 transition-transform duration-200' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChatIcon({ className = 'w-[23px] h-[23px]' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function CalendarIcon({ className = 'w-[23px] h-[23px]' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export function DesertNightIllustration() {
  return (
    <svg
      className="w-full h-auto block"
      viewBox="0 0 520 440"
      role="img"
      aria-label="Desert night illustration with a copper sun arc over Phoenix rooftops"
    >
      <rect x="0" y="0" width="520" height="440" rx="24" fill="#1e1a14" />
      <circle cx="90" cy="70" r="2.5" fill="#e8dcc8" opacity=".7" />
      <circle cx="170" cy="44" r="2" fill="#e8dcc8" opacity=".5" />
      <circle cx="430" cy="60" r="2.5" fill="#e8dcc8" opacity=".7" />
      <circle cx="360" cy="110" r="2" fill="#e8dcc8" opacity=".45" />
      <circle cx="60" cy="150" r="2" fill="#e8dcc8" opacity=".4" />
      <circle cx="475" cy="150" r="2" fill="#e8dcc8" opacity=".5" />
      <path d="M110 300a150 150 0 0 1 300 0" fill="none" stroke="#d98e4a" strokeWidth="10" strokeLinecap="round" />
      <path
        d="M150 300a110 110 0 0 1 220 0"
        fill="none"
        stroke="#b96f2e"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".7"
      />
      <circle cx="260" cy="288" r="34" fill="#d98e4a" />
      <path d="M0 330 L90 292 L170 322 L260 288 L350 320 L440 294 L520 326 L520 440 L0 440 Z" fill="#241e16" />
      <path d="M0 368 L120 338 L240 362 L370 340 L520 366 L520 440 L0 440 Z" fill="#16130f" />
      <g fill="#e8dcc8">
        <rect x="118" y="352" width="10" height="12" rx="1.5" opacity=".9" />
        <rect x="238" y="366" width="10" height="12" rx="1.5" opacity=".75" />
        <rect x="372" y="356" width="10" height="12" rx="1.5" opacity=".9" />
        <rect x="452" y="372" width="10" height="12" rx="1.5" opacity=".65" />
      </g>
      <g stroke="#d98e4a" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M64 402v-34" />
        <path d="M64 384c-12 0-16-7-16-16" />
        <path d="M64 376c12 0 16-7 16-16" />
      </g>
    </svg>
  );
}
