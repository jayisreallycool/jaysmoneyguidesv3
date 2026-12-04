import { adminDb } from '@/lib/firebase-admin';
import { createHash, timingSafeEqual } from 'crypto';
import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

// ── Web-dev lead sync ─────────────────────────────────────────────────────────
// POST /api/admin/leads-sync
//
// The external lead scanner (which runs outside this site, under the owner's
// own Facebook sign-in) pushes the leads it finds here so they show up in the
// admin console's Web-Dev Leads tab. This route is NOT guarded by the admin
// sign-in — it is guarded by a shared secret instead, because the scanner is
// a machine, not a browser session:
//
//   Authorization: Bearer <LEADS_SYNC_SECRET>
//
// If LEADS_SYNC_SECRET is not set in the environment, the route returns 503
// and nothing can be written through it. That is deliberate: the endpoint is
// inert until the owner configures the secret.
//
// Body: a JSON array of leads (or { leads: [...] }):
//   { name, ask, group, threadUrl, reply, postedAt, foundAt, fresh,
//     sent, sentAt, replyNote, replyNoteUpdatedAt }
// postedAt / foundAt / sentAt / replyNoteUpdatedAt may be ISO strings or
// epoch numbers (seconds or milliseconds); they are normalised to ISO.
//
// Merge rules (the console on the scanner side and this admin both write):
//   - sent is sticky-true: a lead marked sent anywhere stays sent.
//   - replyNote: when both sides hold a note, the one with the newer
//     replyNoteUpdatedAt wins.
//   - everything else: the incoming value wins when present.
//
// Documents live in `web_dev_leads`, keyed by a SHA-256 of the thread URL,
// so the same Facebook post always maps to the same document.

const COLLECTION = 'web_dev_leads';
const MAX_LEADS = 500;

function secretState(req: NextRequest): 'ok' | 'unset' | 'bad' {
  const expected = process.env.LEADS_SYNC_SECRET;
  if (!expected) return 'unset';
  const header = req.headers.get('authorization') || '';
  const provided = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!provided) return 'bad';
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b) ? 'ok' : 'bad';
}

/** Normalise an ISO string or epoch number (s or ms) to an ISO string. */
function toIso(v: unknown): string {
  if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
    const d = new Date(v < 1e12 ? v * 1000 : v);
    return Number.isNaN(d.getTime()) ? '' : d.toISOString();
  }
  if (typeof v === 'string' && v.trim()) {
    const d = new Date(v);
    return Number.isNaN(d.getTime()) ? '' : d.toISOString();
  }
  return '';
}

function str(v: unknown): string {
  return typeof v === 'string' ? v : v == null ? '' : String(v);
}

interface IncomingLead {
  name?: unknown;
  ask?: unknown;
  group?: unknown;
  threadUrl?: unknown;
  reply?: unknown;
  postedAt?: unknown;
  foundAt?: unknown;
  fresh?: unknown;
  sent?: unknown;
  sentAt?: unknown;
  replyNote?: unknown;
  replyNoteUpdatedAt?: unknown;
}

export async function POST(req: NextRequest) {
  const state = secretState(req);
  if (state === 'unset') {
    return Response.json({ error: 'Lead sync is not configured' }, { status: 503 });
  }
  if (state === 'bad') {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const db = adminDb();
  if (!db) return Response.json({ error: 'DB unavailable' }, { status: 503 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  const leads: IncomingLead[] = Array.isArray(body)
    ? (body as IncomingLead[])
    : Array.isArray((body as { leads?: unknown })?.leads)
      ? ((body as { leads: IncomingLead[] }).leads)
      : [];
  if (leads.length === 0) {
    return Response.json({ error: 'Expected a non-empty array of leads' }, { status: 400 });
  }
  if (leads.length > MAX_LEADS) {
    return Response.json({ error: `Too many leads (max ${MAX_LEADS})` }, { status: 400 });
  }

  const now = new Date().toISOString();
  let inserted = 0;
  let updated = 0;
  let skipped = 0;

  try {
    // Read all existing docs first so merges can honour the sticky rules.
    const refs = leads.map((lead) => {
      const threadUrl = str(lead.threadUrl).trim();
      if (!threadUrl) return null;
      const id = createHash('sha256').update(threadUrl).digest('hex');
      return { lead, threadUrl, ref: db.collection(COLLECTION).doc(id) };
    });
    const valid = refs.filter((r): r is NonNullable<typeof r> => r !== null);
    skipped = leads.length - valid.length;

    const snaps = await Promise.all(valid.map((v) => v.ref.get()));
    const batch = db.batch();

    valid.forEach((v, i) => {
      const snap = snaps[i];
      const existing = (snap.exists ? snap.data() : undefined) as Record<string, unknown> | undefined;
      const lead = v.lead;

      const existingSent = existing?.sent === true;
      const incomingSent = lead.sent === true;
      const sent = existingSent || incomingSent;
      let sentAt = '';
      if (sent) {
        sentAt = existingSent
          ? str(existing?.sentAt) || toIso(lead.sentAt) || now
          : toIso(lead.sentAt) || now;
      }

      // replyNote: newest by replyNoteUpdatedAt wins when both sides have one.
      const existingNote = str(existing?.replyNote);
      const incomingNote = str(lead.replyNote);
      let replyNote = existingNote;
      let replyNoteUpdatedAt = str(existing?.replyNoteUpdatedAt);
      if (incomingNote && !existingNote) {
        replyNote = incomingNote;
        replyNoteUpdatedAt = toIso(lead.replyNoteUpdatedAt) || now;
      } else if (incomingNote && existingNote && incomingNote !== existingNote) {
        const inTs = Date.parse(toIso(lead.replyNoteUpdatedAt) || '') || 0;
        const exTs = Date.parse(replyNoteUpdatedAt || '') || 0;
        if (inTs > exTs) {
          replyNote = incomingNote;
          replyNoteUpdatedAt = toIso(lead.replyNoteUpdatedAt) || now;
        }
      }

      const keep = (incoming: string, prev: unknown) => incoming || str(prev);
      const record: Record<string, unknown> = {
        name: keep(str(lead.name), existing?.name),
        ask: keep(str(lead.ask), existing?.ask),
        group: keep(str(lead.group), existing?.group),
        threadUrl: v.threadUrl,
        reply: keep(str(lead.reply), existing?.reply),
        postedAt: toIso(lead.postedAt) || str(existing?.postedAt),
        foundAt: toIso(lead.foundAt) || str(existing?.foundAt) || now,
        fresh: typeof lead.fresh === 'boolean' ? lead.fresh : existing?.fresh === true,
        sent,
        sentAt,
        replyNote,
        replyNoteUpdatedAt,
        createdAt: str(existing?.createdAt) || now,
        updatedAt: now,
      };

      batch.set(v.ref, record);
      if (snap.exists) updated += 1;
      else inserted += 1;
    });

    await batch.commit();
    return Response.json({ received: leads.length, inserted, updated, skipped });
  } catch (err) {
    console.error('[admin leads-sync]', err);
    return Response.json({ error: 'Failed' }, { status: 500 });
  }
}
