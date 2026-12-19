'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/**
 * Copyable referral-code block for landing pages. Shows the code in a
 * monospace chip with a copy button; the code is also selectable as text
 * so it works even if the clipboard API is unavailable.
 */
export function CopyCodeButton({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="inline-flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3">
      <div className="text-left">
        {label && (
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 leading-none mb-1">
            {label}
          </p>
        )}
        <code className="text-xl sm:text-2xl font-extrabold tracking-[0.2em] text-white select-all">
          {code}
        </code>
      </div>
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? 'Copied' : `Copy code ${code}`}
        className="inline-flex items-center gap-1.5 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 font-bold rounded-lg px-3 py-2 text-sm transition-colors"
      >
        {copied ? (
          <Check className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Copy className="w-4 h-4" aria-hidden="true" />
        )}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
