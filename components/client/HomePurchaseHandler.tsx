'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { CheckCircle2, AlertCircle, Loader2, X } from 'lucide-react';
import { getReceipts, saveReceipt } from '@/lib/checkout-client';
import type { Product } from '@/lib/types';

const EbookViewer = dynamic(
  () => import('@/components/client/EbookViewer').then((m) => m.EbookViewer),
  { ssr: false, loading: () => <div className="h-[60vh] grid place-items-center text-slate-400">Loading viewer…</div> }
);

/**
 * The homepage's commerce brain, kept from the previous HomeClient so the
 * redesign changes presentation only:
 *  - Stripe return handling (/?purchase=success|cancel&session_id=…&product=…)
 *    verifies the payment, saves the receipt, and opens the ebook viewer.
 *  - "Read my ebook" links (/?read=<productId>) open the viewer directly.
 *  - The purchase-status toast reports pending / success / error states.
 * It renders no page content of its own — only the toast and the viewer.
 */
export function HomePurchaseHandler({ products }: { products: Product[] }) {
  const [viewerProduct, setViewerProduct] = useState<Product | null>(null);
  const [viewerEmail, setViewerEmail] = useState<string>('');
  const [receipts, setReceipts] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<{ kind: 'pending' | 'success' | 'error' | 'info'; text: string } | null>(null);

  useEffect(() => {
    setReceipts(getReceipts());
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const purchase = q.get('purchase');
    const read = q.get('read');
    if (!purchase && !read) return;

    const product = products.find((p) => p.id === (q.get('product') || read));
    const sessionId = q.get('session_id') || '';
    const cleanUrl = () => window.history.replaceState(null, '', window.location.pathname + window.location.hash);

    if (read) {
      cleanUrl();
      if (product) {
        setViewerEmail('');
        setViewerProduct(product);
      }
      return;
    }
    if (purchase === 'cancel') {
      cleanUrl();
      setNotice({ kind: 'info', text: 'Checkout cancelled — you have not been charged.' });
      return;
    }
    if (purchase !== 'success' || !product || !sessionId) return;

    let cancelled = false;
    setNotice({ kind: 'pending', text: 'Confirming your payment…' });
    (async () => {
      // Some payment methods confirm a few seconds after the redirect — retry briefly.
      for (let attempt = 0; attempt < 6 && !cancelled; attempt++) {
        try {
          const res = await fetch(
            `/api/verify-purchase?session_id=${encodeURIComponent(sessionId)}&product=${encodeURIComponent(product.id)}`,
            { cache: 'no-store' }
          );
          const data = (await res.json().catch(() => ({}))) as { verified?: boolean; email?: string };
          if (cancelled) return;
          if (res.ok && data.verified) {
            saveReceipt(product.id, sessionId);
            setReceipts(getReceipts());
            cleanUrl();
            setNotice({
              kind: 'success',
              text: `Payment confirmed — "${product.title}" is yours.${data.email ? ` Sign in with ${data.email} to read it on any device.` : ''}`,
            });
            setViewerEmail(data.email || '');
            setViewerProduct(product);
            return;
          }
          if (res.status !== 402 && res.status < 500) break; // definite "no"
        } catch {
          // network blip — retry
        }
        await new Promise((r) => setTimeout(r, 2000));
      }
      if (!cancelled) {
        setNotice({
          kind: 'error',
          text: 'We could not confirm your payment yet. If you were charged, refresh this page in a minute or use the Contact page — your purchase is safe.',
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [products]);

  const closeViewer = useCallback(() => setViewerProduct(null), []);

  return (
    <>
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-3 right-3 sm:left-auto sm:right-5 sm:max-w-sm bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[95] flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm shadow-2xl backdrop-blur-md ${
            notice.kind === 'success'
              ? 'bg-emerald-950/95 border-emerald-500/50 text-emerald-100'
              : notice.kind === 'error'
                ? 'bg-rose-950/95 border-rose-500/50 text-rose-100'
                : 'bg-slate-900/95 border-slate-700 text-slate-100'
          }`}
        >
          {notice.kind === 'pending' ? (
            <Loader2 className="w-4 h-4 mt-0.5 shrink-0 animate-spin" aria-hidden="true" />
          ) : notice.kind === 'success' ? (
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          )}
          <p className="flex-1 leading-snug">{notice.text}</p>
          {notice.kind !== 'pending' && (
            <button
              onClick={() => setNotice(null)}
              aria-label="Dismiss"
              className="shrink-0 -m-1.5 p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {viewerProduct && (
        <div
          className="fixed inset-0 z-[80] bg-slate-950/90 backdrop-blur p-4 overflow-y-auto"
          onClick={closeViewer}
          role="dialog"
          aria-modal="true"
          aria-label={`Reading: ${viewerProduct.title}`}
        >
          <div className="mx-auto max-w-4xl mt-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-bold text-white">{viewerProduct.title}</h3>
              <button
                onClick={closeViewer}
                className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
                aria-label="Close ebook viewer"
              >
                Close
              </button>
            </div>
            <EbookViewer
              productId={viewerProduct.id}
              email={viewerEmail || undefined}
              isFree={!!viewerProduct.isFree}
              sessionId={receipts[viewerProduct.id]}
            />
          </div>
        </div>
      )}
    </>
  );
}
