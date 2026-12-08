import { adminDb } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';
import { allow, clientIp } from '@/lib/rate-limit.server';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SOURCES = new Set(['hero', 'footer', 'popup', 'website']);

function readEmail(body: unknown): string {
  const raw = (body as { email?: unknown })?.email;
  const email = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  return email.length <= 254 && EMAIL.test(email) ? email : '';
}

// ── Welcome email sequence ────────────────────────────────────────────────────
// After a NEW subscriber lands in Firestore, ask the fulfillment app
// (jmg-fulfillment.vercel.app) to start the Resend welcome sequence:
// welcome email now, follow-ups on day 2 and day 5. The call reuses this
// site's established machine credential (LEADS_SYNC_SECRET) as a Bearer
// token. Fire-and-forget by design: every failure is logged server-side
// and swallowed — email must never break or block a sign-up.
const SEQUENCE_URL = 'https://jmg-fulfillment.vercel.app/api/subscribe-email';
const SEQUENCE_RECENT_MS = 20 * 60_000; // client-flow writes ping us seconds later

async function startWelcomeSequence(
  db: ReturnType<typeof adminDb>,
  email: string,
  source: string,
): Promise<void> {
  const secret = process.env.LEADS_SYNC_SECRET;
  if (!secret || !db) return;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2500);
    const res = await fetch(SEQUENCE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${secret}` },
      body: JSON.stringify({ email, source }),
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (!res.ok) {
      console.error('Welcome sequence start failed:', res.status);
      return;
    }
    const data = (await res.json().catch(() => null)) as {
      welcome_id?: string;
      day2_id?: string;
      day5_id?: string;
    } | null;
    await db
      .collection('subscribers')
      .doc(email)
      .update({
        sequenceStartedAt: new Date().toISOString(),
        welcomeEmailId: data?.welcome_id || 'sent',
        // The scheduled follow-ups' Resend ids live on the record so an
        // unsubscribe can cancel them (see cancelWelcomeSequence below).
        ...(data?.day2_id ? { day2EmailId: data.day2_id } : {}),
        ...(data?.day5_id ? { day5EmailId: data.day5_id } : {}),
      })
      .catch(() => {});
  } catch (err) {
    console.error('Welcome sequence start error:', err);
  }
}

// ── Welcome sequence cancellation ─────────────────────────────────────────────
// On unsubscribe, ask the fulfillment app to cancel the still-pending
// scheduled Day 2 / Day 5 sends at Resend, using the ids stamped on the
// subscriber record when the sequence started. Returns the per-email
// outcomes so the DELETE handler can record them on the record.
// Fire-and-forget in spirit: every failure is logged and swallowed —
// a Resend problem must never block someone leaving the list.
const CANCEL_URL = 'https://jmg-fulfillment.vercel.app/api/cancel-sequence';

async function cancelWelcomeSequence(
  email: string,
  day2Id: string,
  day5Id: string,
): Promise<Record<string, unknown> | null> {
  const secret = process.env.LEADS_SYNC_SECRET;
  if (!secret) return null;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    const res = await fetch(CANCEL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${secret}` },
      body: JSON.stringify({ email, day2_id: day2Id || null, day5_id: day5Id || null }),
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (!res.ok) {
      console.error('Welcome sequence cancel failed:', res.status);
      return null;
    }
    const data = (await res.json().catch(() => null)) as { results?: Record<string, unknown> } | null;
    return data?.results || null;
  } catch (err) {
    console.error('Welcome sequence cancel error:', err);
    return null;
  }
}

// POST — join the newsletter list
export async function POST(req: Request) {
  try {
    if (!allow(`sub:${clientIp(req)}`, 5, 10 * 60_000)) {
      return Response.json({ error: 'Too many attempts. Please try again in a few minutes.' }, { status: 429 });
    }
    const body = await req.json().catch(() => null);
    const email = readEmail(body);
    if (!email) return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 });

    // Hidden field real people never fill in — bots do. Pretend it worked.
    if (typeof body?.website === 'string' && body.website) return Response.json({ success: true });

    const rawSource = typeof body?.source === 'string' ? body.source : 'website';
    const source = SOURCES.has(rawSource) ? rawSource : 'website';

    const db = adminDb();
    if (!db) return Response.json({ error: 'Sign-ups are not available right now. Please try again later.' }, { status: 503 });

    // Keep the original sign-up date if this address is already on the list.
    const ref = db.collection('subscribers').doc(email);
    const existing = await ref.get();
    if (existing.exists) {
      const data = existing.data() || {};
      if (data.unsubscribedAt) {
        // A deliberate re-subscribe after unsubscribing: clear the
        // unsubscribe tombstone and the old sequence stamps, then start
        // a FRESH sequence. The previously cancelled Day 2 / Day 5 sends
        // stay cancelled at Resend — nothing about them is resurrected;
        // only the new sequence's sends exist from here on.
        await ref
          .update({
            subscribedAt: new Date().toISOString(),
            source,
            unsubscribedAt: FieldValue.delete(),
            sequenceCancelledAt: FieldValue.delete(),
            sequenceCancelResults: FieldValue.delete(),
            sequenceStartedAt: FieldValue.delete(),
            welcomeEmailId: FieldValue.delete(),
            day2EmailId: FieldValue.delete(),
            day5EmailId: FieldValue.delete(),
          })
          .catch(() => {});
        await startWelcomeSequence(db, email, source);
        return Response.json({ success: true });
      }
      // The hero/footer forms write to Firestore from the browser and then
      // ping this route (see lib/newsletter-client.ts). If that write just
      // happened and no welcome sequence was started yet, start it now.
      const started = typeof data.sequenceStartedAt === 'string' && !!data.sequenceStartedAt;
      const ts = Date.parse(typeof data.subscribedAt === 'string' ? data.subscribedAt : '') || 0;
      if (!started && ts && Date.now() - ts < SEQUENCE_RECENT_MS) {
        await startWelcomeSequence(db, email, source);
      }
      return Response.json({ success: true, already: true });
    }

    await ref.set({ email, subscribedAt: new Date().toISOString(), source });
    await startWelcomeSequence(db, email, source);
    return Response.json({ success: true });
  } catch (error) {
    console.error('Subscriber API error:', error);
    return Response.json({ error: 'We could not sign you up right now. Please try again.' }, { status: 500 });
  }
}

// DELETE — leave the list (used by the /unsubscribe page)
export async function DELETE(req: Request) {
  try {
    if (!allow(`unsub:${clientIp(req)}`, 5, 10 * 60_000)) {
      return Response.json({ error: 'Too many attempts. Please try again in a few minutes.' }, { status: 429 });
    }
    const email = readEmail(await req.json().catch(() => null));
    if (!email) return Response.json({ error: 'Please enter a valid email address.' }, { status: 400 });

    const db = adminDb();
    if (!db) return Response.json({ error: 'This is not available right now. Please try again later.' }, { status: 503 });

    // The record is kept as an unsubscribe tombstone (unsubscribedAt)
    // rather than deleted: the admin list filters tombstones out, and a
    // later re-subscribe clears the tombstone and starts a fresh
    // sequence instead of resurrecting this one. Before stamping it,
    // cancel any still-pending scheduled Day 2 / Day 5 sends at Resend
    // and record the per-email outcomes on the record.
    // Same answer whether or not the address was on the list.
    const ref = db.collection('subscribers').doc(email);
    const snap = await ref.get();
    if (snap.exists) {
      const data = snap.data() || {};
      if (!data.unsubscribedAt) {
        const nowIso = new Date().toISOString();
        const update: Record<string, unknown> = { unsubscribedAt: nowIso };
        const day2Id = typeof data.day2EmailId === 'string' ? data.day2EmailId : '';
        const day5Id = typeof data.day5EmailId === 'string' ? data.day5EmailId : '';
        if ((day2Id || day5Id) && !data.sequenceCancelledAt) {
          const results = await cancelWelcomeSequence(email, day2Id, day5Id);
          update.sequenceCancelledAt = nowIso;
          if (results) update.sequenceCancelResults = results;
        }
        await ref.update(update);
      }
    }
    return Response.json({ success: true });
  } catch (error) {
    console.error('Unsubscribe API error:', error);
    return Response.json({ error: 'We could not process that right now. Please try again.' }, { status: 500 });
  }
}
