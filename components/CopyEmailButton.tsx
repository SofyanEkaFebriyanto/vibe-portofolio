'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckIcon, CopyIcon } from './icons';

type CopyEmailButtonProps = {
  email: string;
};

export const CopyEmailButton = ({ email }: CopyEmailButtonProps) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-borderStrong px-5 py-2.5 text-sm font-semibold transition duration-fast ease-expo hover:border-accent hover:text-accent active:scale-[0.99]"
      >
        {copied ? (
          <>
            <CheckIcon className="h-4 w-4 text-success" />
            <span className="text-success">Copied</span>
          </>
        ) : (
          <>
            <CopyIcon className="h-4 w-4" />
            Copy email
          </>
        )}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to clipboard.' : ''}
      </span>
    </>
  );
};
