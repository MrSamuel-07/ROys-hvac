import { useEffect, useRef, useState } from 'react';
import { CopyIcon } from './Icons';

interface CopyButtonProps {
  text: string;
  label: string;
  showIcon?: boolean;
  className?: string;
}

export function CopyButton({ text, label, showIcon = false, className = '' }: CopyButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.className = 'fixed -left-[9999px] opacity-0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      ok = false;
    }

    setStatus(ok ? 'copied' : 'failed');
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
    }, 1800);
  };

  const displayLabel = status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : label;

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 bg-transparent border border-[rgba(232,220,200,0.35)] text-sand80 hover:text-sand hover:border-sand rounded-full min-h-[44px] px-4 py-2 font-semibold text-[0.88rem] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${className}`}
    >
      {showIcon && <CopyIcon className="w-[15px] h-[15px] shrink-0" />}
      <span>{displayLabel}</span>
    </button>
  );
}
