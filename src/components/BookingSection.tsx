import { FormEvent, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { CopyButton } from './CopyButton';

const PHONE = '6028070317';

const SERVICE_CHIPS = [
  { value: 'AC repair', label: 'AC repair' },
  { value: 'Heating service', label: 'Heating' },
  { value: 'Maintenance', label: 'Maintenance' },
  { value: 'New system', label: 'New system' },
  { value: 'Not sure', label: 'Not sure' },
];

const TIME_OPTIONS = [
  'As soon as possible',
  'Today',
  'Tomorrow',
  'This week',
  'Just have a question',
];

interface BookingSectionProps {
  selectedService: string;
  onSelectService: (service: string) => void;
  onFieldFocusChange: (focused: boolean) => void;
}

export function BookingSection({
  selectedService,
  onSelectService,
  onFieldFocusChange,
}: BookingSectionProps) {
  const leftReveal = useReveal();
  const formReveal = useReveal<HTMLFormElement>();
  const readyRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const zipRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [when, setWhen] = useState(TIME_OPTIONS[0]);
  const [errors, setErrors] = useState<{ name: boolean; phone: boolean; zip: boolean }>({
    name: false,
    phone: false,
    zip: false,
  });
  const [summaryText, setSummaryText] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    let phoneRaw = phone.replace(/\D/g, '');
    if (phoneRaw.length === 11 && phoneRaw.charAt(0) === '1') {
      phoneRaw = phoneRaw.slice(1);
    }
    const cleanZip = zip.trim();

    const nameBad = cleanName.length < 2;
    const phoneBad = phoneRaw.length !== 10;
    const zipBad = !/^\d{5}$/.test(cleanZip);

    setErrors({ name: nameBad, phone: phoneBad, zip: zipBad });

    if (nameBad || phoneBad || zipBad) {
      setSummaryText('');
      if (nameBad) {
        nameRef.current?.focus();
      } else if (phoneBad) {
        phoneRef.current?.focus();
      } else if (zipBad) {
        zipRef.current?.focus();
      }
      return;
    }

    const msg =
      `Hi ROYS, this is ${cleanName}. I need ${selectedService.toLowerCase()} ` +
      `in Phoenix (ZIP ${cleanZip}). Preferred time: ${when.toLowerCase()}. ` +
      `My number is ${phoneRaw}.`;
    setSummaryText(msg);
    window.requestAnimationFrame(() => {
      readyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const smsHref = summaryText
    ? `sms:+1${PHONE}?&body=${encodeURIComponent(summaryText)}`
    : `sms:+1${PHONE}`;

  return (
    <section id="book" className="py-[54px] min-[901px]:py-[72px]">
      <div className="max-w-[1180px] mx-auto px-5 grid grid-cols-1 min-[901px]:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
        <div ref={leftReveal.ref} className={leftReveal.className}>
          <div className="w-16 h-8 border-[3px] border-copper border-b-0 rounded-t-[64px] mb-[18px]" aria-hidden="true" />
          <div className="max-w-[720px] mb-0">
            <h2 className="text-[clamp(2rem,5vw,3.2rem)]">Book service</h2>
            <p className="text-sand80 mt-3.5 mb-0 text-[1.05rem]">
              Choose a service, add your details, and we will prepare a text message to 602-807-0317 for you to send. Nothing is sent until you tap send in your messaging app.
            </p>
          </div>
          <div className="border border-line rounded-[18px] p-6 mt-[26px] bg-night2">
            <h3 className="text-[1.3rem] mb-2">Service area: Phoenix, AZ</h3>
            <p className="m-0 text-sand80 text-[0.95rem]">
              ROYS serves Phoenix, Arizona. Outside Phoenix? Call 602-807-0317 and ask &mdash; we would rather tell you straight than guess.
            </p>
          </div>
        </div>

        <form
          ref={formReveal.ref}
          id="bookForm"
          noValidate
          onSubmit={handleSubmit}
          className={`${formReveal.className} bg-panel border border-line rounded-[18px] p-6 sm:p-[30px]`}
        >
          <h3 className="text-[1.6rem] mb-1.5">Request a visit</h3>
          <p className="text-sand60 mt-0 mb-[22px] text-[0.95rem]">Takes under a minute. Open 24 hours.</p>

          <div className="flex flex-wrap gap-2.5 mb-[22px]" role="group" aria-label="Choose a service">
            {SERVICE_CHIPS.map((chip) => {
              const active = selectedService === chip.value;
              return (
                <button
                  key={chip.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectService(chip.value)}
                  className={`min-h-[48px] px-[18px] py-2.5 rounded-full border font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                    active
                      ? 'bg-copper border-copper text-ink'
                      : 'bg-transparent border-[rgba(232,220,200,0.35)] text-sand hover:border-sand'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          <div className="mb-4">
            <label htmlFor="name" className="block font-semibold mb-[7px] text-[0.95rem]">
              Your name
            </label>
            <input
              ref={nameRef}
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
              }}
              onFocus={() => onFieldFocusChange(true)}
              onBlur={() => onFieldFocusChange(false)}
              className={`w-full min-h-[54px] rounded-[12px] border bg-night text-sand px-4 py-[13px] text-base placeholder:text-[rgba(232,220,200,0.4)] ${
                errors.name ? 'border-[#f0a35e]' : 'border-[rgba(232,220,200,0.3)]'
              }`}
            />
            {errors.name && (
              <span className="block text-[#f0a35e] text-[0.88rem] mt-1.5 font-semibold">
                Please add your name.
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="mb-4">
              <label htmlFor="phone" className="block font-semibold mb-[7px] text-[0.95rem]">
                Mobile phone
              </label>
              <input
                ref={phoneRef}
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(602) 555-0100"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
                }}
                onFocus={() => onFieldFocusChange(true)}
                onBlur={() => onFieldFocusChange(false)}
                className={`w-full min-h-[54px] rounded-[12px] border bg-night text-sand px-4 py-[13px] text-base placeholder:text-[rgba(232,220,200,0.4)] ${
                  errors.phone ? 'border-[#f0a35e]' : 'border-[rgba(232,220,200,0.3)]'
                }`}
              />
              {errors.phone && (
                <span className="block text-[#f0a35e] text-[0.88rem] mt-1.5 font-semibold">
                  Please add a valid 10-digit phone number.
                </span>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="zip" className="block font-semibold mb-[7px] text-[0.95rem]">
                ZIP code
              </label>
              <input
                ref={zipRef}
                id="zip"
                name="zip"
                type="text"
                autoComplete="postal-code"
                inputMode="numeric"
                maxLength={5}
                placeholder="85001"
                value={zip}
                onChange={(e) => {
                  setZip(e.target.value);
                  if (errors.zip) setErrors((prev) => ({ ...prev, zip: false }));
                }}
                onFocus={() => onFieldFocusChange(true)}
                onBlur={() => onFieldFocusChange(false)}
                className={`w-full min-h-[54px] rounded-[12px] border bg-night text-sand px-4 py-[13px] text-base placeholder:text-[rgba(232,220,200,0.4)] ${
                  errors.zip ? 'border-[#f0a35e]' : 'border-[rgba(232,220,200,0.3)]'
                }`}
              />
              {errors.zip && (
                <span className="block text-[#f0a35e] text-[0.88rem] mt-1.5 font-semibold">
                  Please add your 5-digit ZIP code.
                </span>
              )}
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="when" className="block font-semibold mb-[7px] text-[0.95rem]">
              Preferred time
            </label>
            <select
              id="when"
              name="when"
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              onFocus={() => onFieldFocusChange(true)}
              onBlur={() => onFieldFocusChange(false)}
              className="w-full min-h-[54px] rounded-[12px] border border-[rgba(232,220,200,0.3)] bg-night text-sand px-4 py-[13px] text-base"
            >
              {TIME_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-full border border-transparent bg-copper hover:bg-copper-hover text-ink font-bold text-base cursor-pointer transition-colors duration-200"
          >
            Prepare my text message
          </button>

          <p className="text-sand60 text-[0.82rem] mt-3.5 mb-0">
            By preparing this text you agree to be contacted about your request at the number you provide. Message and data rates may apply. Reply STOP to opt out of texts.
          </p>

          {summaryText && (
            <div
              ref={readyRef}
              role="status"
              className="mt-[22px] border border-copper rounded-[14px] p-5 bg-[rgba(217,142,74,0.08)]"
            >
              <h4 className="m-0 mb-1.5 text-[1.05rem] font-bold">
                Your text is ready &mdash; it has not been sent yet.
              </h4>
              <p className="text-sand80 m-0 mb-4 text-[0.95rem]">{summaryText}</p>
              <div className="flex flex-wrap gap-2.5 items-center">
                <a
                  href={smsHref}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-full border border-transparent bg-copper hover:bg-copper-hover text-ink font-bold no-underline text-base transition-colors duration-200 whitespace-nowrap"
                >
                  Open text message
                </a>
                <CopyButton text={summaryText} label="Copy request" />
                <a
                  href="tel:+16028070317"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-full border border-[rgba(232,220,200,0.4)] hover:border-sand bg-transparent text-sand font-bold no-underline text-base transition-colors duration-200 whitespace-nowrap"
                >
                  Call instead
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
