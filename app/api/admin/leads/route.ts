import { adminDb, verifyAdminRequest } from '@/lib/firebase-admin';
import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

// ── Web-dev leads (admin console) ─────────────────────────────────────────────
// Backs the Web-Dev Leads tab. Leads are written by the external scanner via
// /api/admin/leads-sync; this route is the admin's own read/write path and is
// guarded by the usual admin sign-in check (verifyAdminRequest). All access
// goes through the Admin SDK, so no Firestore rules change is needed.

const COLLECTION = 'web_dev_leads';
const SCAN_REQUESTS = 'lead_scan_requests';

const unauthorized = () => Response.json({ error: 'Unauthorized' }, { status: 401 });
const noDb = () => Response.json({ error: 'DB unavailable' }, { status: 503 });

function iso(v: unknown): string {
  if (typeof v === 'string') return v;
  if (v && typeof v === 'object' && 'toDate' in v && typeof (v as { toDate: unknown }).toDate === 'function') {
    try {
      return ((v as { toDate: () => Date }).toDate()).toISOString();
    } catch {
      return '';
    }
  }
  return '';
}

function sortKey(d: Record<string, unknown>): number {
  return Date.parse(iso(d.postedAt)) || Date.parse(iso(d.foundAt)) || Date.parse(iso(d.createdAt)) || 0;
}

// GET — leads, newest post first
export async function GET(req: NextRequest) {
  if (!(await verifyAdminRequest(req))) return unauthorized();
  const db = adminDb();
  if (!db) return noDb();

  try {
    const snap = await db.collection(COLLECTION).limit(500).get();
    const rows = snap.docs.map((d) => {
      const m = d.data() as Record<string, unknown>;
      return {
        key: sortKey(m),
        lead: {
          id: d.id,
          name: typeof m.name === 'string' ? m.name : '',
          ask: typeof m.ask === 'string' ? m.ask : '',
          group: typeof m.group === 'string' ? m.group : '',
          threadUrl: typeof m.threadUrl === 'string' ? m.threadUrl : '',
          reply: typeof m.reply === 'string' ? m.reply : '',
          postedAt: iso(m.postedAt),
          foundAt: iso(m.foundAt),
          fresh: m.fresh === true,
          sent: m.sent === true,
          sentAt: iso(m.sentAt),
          replyNote: typeof m.replyNote === 'string' ? m.replyNote : '',
          replyNoteUpdatedAt: iso(m.replyNoteUpdatedAt),
        },
      };
    });
    rows.sort((a, b) => b.key - a.key);
    return Response.json({ leads: rows.map((r) => r.lead) });
  } catch (err) {
    console.error('[admin leads]', err);
    return Response.json({ error: 'Failed' }, { status: 500 });
  }
}

// PATCH — mark sent / not sent, or save the "got a reply?" note
export async function PATCH(req: NextRequest) {
  if (!(await verifyAdminRequest(req))) return unauthorized();
  const db = adminDb();
  if (!db) return noDb();

  const { id, sent, replyNote } = (await req.json()) as { id?: string; sent?: boolean; replyNote?: string };
  if (!id || typeof id !== 'string') return Response.json({ error: 'Missing id' }, { status: 400 });

  const now = new Date().toISOString();
  const update: Record<string, unknown> = { updatedAt: now };
  if (typeof sent === 'boolean') {
    update.sent = sent;
    update.sentAt = sent ? now : '';
  }
  if (typeof replyNote === 'string') {
    update.replyNote = replyNote;
    update.replyNoteUpdatedAt = now;
  }
  if (Object.keys(update).length === 1) {
    return Response.json({ error: 'Nothing to change' }, { status: 400 });
  }

  await db.collection(COLLECTION).doc(id).update(update);
  return Response.json({ ok: true, ...update });
}

// POST — request a fresh scan. The scan itself runs outside this site (under
// the owner's Facebook sign-in); this just records the request, which the
// scanner picks up on its next pass.
export async function POST(req: NextRequest) {
  if (!(await verifyAdminRequest(req))) return unauthorized();
  const db = adminDb();
  if (!db) return noDb();

  const { action } = (await req.json().catch(() => ({}))) as { action?: string };
  if (action !== 'request-scan') {
    return Response.json({ error: 'Unknown action' }, { status: 400 });
  }

  const ref = await db.collection(SCAN_REQUESTS).add({
    requestedAt: new Date().toISOString(),
    status: 'pending',
    source: 'admin-console',
  });
  return Response.json({ ok: true, id: ref.id });
}
