import { useEffect } from 'react';
import type { ModalType } from './Footer';

interface LegalModalProps {
  activeModal: ModalType;
  onClose: () => void;
}

export function LegalModal({ activeModal, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) {
    return null;
  }

  const isPrivacy = activeModal === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={isPrivacy ? 'privacyTitle' : 'termsTitle'}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 bg-[rgba(10,8,5,0.78)] z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
    >
      <div
        className="bg-night2 text-sand w-full max-w-[640px] max-h-[86vh] overflow-auto rounded-t-[20px] sm:rounded-[20px] px-[26px] pt-[30px]"
        style={{ paddingBottom: 'calc(30px + env(safe-area-inset-bottom, 0px))' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={isPrivacy ? 'Close privacy policy' : 'Close terms and conditions'}
          className="float-right bg-transparent border border-line text-sand w-11 h-11 rounded-full text-[1.2rem] leading-none flex items-center justify-center cursor-pointer"
        >
          &times;
        </button>

        {isPrivacy ? (
          <>
            <h3 id="privacyTitle" className="text-[1.7rem] mb-3.5">
              Privacy Policy
            </h3>
            <p className="text-sand80 text-[0.95rem] mb-3.5">
              This concept website does not run a booking server. The booking form prepares a text message on your own device; your details are only shared if you choose to send that text to 602-807-0317.
            </p>
            <p className="text-sand80 text-[0.95rem] mb-3.5">
              If you call or text ROYS Air Conditioning &amp; Heating, the information you provide (such as your name, phone number, ZIP code, and service request) is used to respond to your request and schedule service.
            </p>
            <p className="text-sand80 text-[0.95rem] mb-3.5">
              This page loads fonts from Google Fonts, which may receive standard technical information such as your IP address when the fonts load. No advertising trackers are included in this concept.
            </p>
            <p className="text-sand80 text-[0.95rem] mb-0">
              To ask about information you have shared by phone or text, contact ROYS at 602-807-0317.
            </p>
          </>
        ) : (
          <>
            <h3 id="termsTitle" className="text-[1.7rem] mb-3.5">
              Terms &amp; Conditions
            </h3>
            <p className="text-sand80 text-[0.95rem] mb-3.5">
              Submitting the booking form on this page prepares a text message for you to review and send. A request is not confirmed until ROYS Air Conditioning &amp; Heating replies and a visit time is agreed.
            </p>
            <p className="text-sand80 text-[0.95rem] mb-3.5">
              Pricing depends on the work required and is discussed before work begins. No prices, offers, or guarantees are stated on this concept page.
            </p>
            <p className="text-sand80 text-[0.95rem] mb-3.5">
              By texting 602-807-0317 you agree to be contacted about your request. Message and data rates may apply. Reply STOP to opt out of text messages.
            </p>
            <p className="text-sand80 text-[0.95rem] mb-0">
              Service area shown on this page is Phoenix, Arizona. Availability outside Phoenix is confirmed by phone only.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
