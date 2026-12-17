import { useState } from 'react';

export function ConceptBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  return (
    <div className="bg-copper text-ink text-[0.85rem] font-semibold">
      <div className="max-w-[1180px] mx-auto px-5 py-2 flex items-center gap-3">
        <p className="m-0 flex-1">
          Concept preview for ROYS Air Conditioning &amp; Heating. Job photos and license number are placeholders pending owner confirmation.
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss concept notice"
          className="bg-transparent border-0 text-ink w-9 h-9 text-[1.15rem] leading-none rounded-lg shrink-0 flex items-center justify-center cursor-pointer"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
