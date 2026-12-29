import type { Metadata } from 'next';
import { LegalPage } from '@/components/server/LegalPage';
import { JsonLd } from '@/components/server/JsonLd';
import { SITE, SITE_NAME, organizationSchema, personSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Editorial Policy — How I Write, Review, and Disclose',
  description:
    'How Jay Lopez writes JaysMoneyGuides: what "tested" actually means here, affiliate disclosure, no fake reviews or earnings, the real-numbers method, and how to send a correction.',
  alternates: { canonical: `${SITE}/editorial-policy` },
};

const policySchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: `Editorial Policy — ${SITE_NAME}`,
  description:
    'How JaysMoneyGuides content is written and reviewed by Jay Lopez, how affiliate links are disclosed, and how corrections are handled.',
  url: `${SITE}/editorial-policy`,
  author: { '@type': 'Person', name: 'Jay Lopez', url: `${SITE}/author/jay-lopez` },
  publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE },
  inLanguage: 'en-US',
};

export default function Page() {
  return (
    <>
      <JsonLd data={policySchema} />
      <JsonLd data={personSchema()} />
      <JsonLd data={organizationSchema()} />
      <LegalPage title="Editorial Policy" updated="December 28, 2026" accentColor="emerald">
        <h2>Who writes JaysMoneyGuides</h2>
        <p>One person: <a href="/author/jay-lopez">Jay Lopez</a>, the founder. There is no anonymous content team and no ghost bylines. The projects the guides draw on — 22 ebooks (2 free, an $89 Everything Bundle), 20 coloring books, the Game Promo Pack, RivalArcade, 41 Gumroad products, 6 pre-launch stores, and the affiliate programs promoted on this site — are Jay&apos;s own, and their results, good and bad, are published on the <a href="/numbers">My Numbers</a> page.</p>

        <h2>How I test — and what I have not tested</h2>
        <p>&quot;Tested&quot; on this site means something specific and checkable: Jay ran it on one of his own live projects, sent his own traffic to it, listed the product himself, or read the result in the platform&apos;s own dashboard — and the guide or the <a href="/numbers">numbers page</a> shows the dated figure. Examples of that standard: ClickBank shows 110 hops and $0 in commissions, Gumroad shows 0 sales across 41 products, Pinterest reached 38K impressions from Nov 25 to Dec 25, 2026, and a first Amazon KDP sale was reported on Dec 25, 2026 with the royalty still unconfirmed, so no royalty amount is claimed.</p>
        <p>Where Jay has not personally used a product, finished a program, or earned from it, the page says so plainly. In that case the write-up sticks to what can be verified from the provider&apos;s own pages — what it is, what it costs, and its stated terms — and labels the limits of Jay&apos;s experience instead of borrowing someone else&apos;s results. Prices and terms are checked against the provider at the time of writing and can change; the date on the page tells you how fresh that check is.</p>

        <h2>No fake reviews, testimonials, or earnings</h2>
        <p>This site does not publish invented reviews, fake testimonials or ratings, rented-lifestyle photos, or income screenshots. No review score is for sale, and a product being an affiliate partner does not change what a review says about it — limitations and &quot;who should skip this&quot; belong in the write-up alongside any strengths. When the honest number is zero, the page says zero.</p>

        <h2>Affiliate disclosure</h2>
        <p>JaysMoneyGuides earns from affiliate and referral links, its own digital products (ebooks, the Game Promo Pack, game assets, coloring books), client web-dev work, and advertising. If you buy or sign up through an affiliate or referral link on this site, Jay may earn a commission or referral reward at no extra cost to you. Affiliate relationships are disclosed on monetized pages, and the full disclosure lives on the <a href="/disclaimer">Disclaimer &amp; FTC Disclosure</a> page. Rewards-app figures are labeled for what they are — for example, a Freecash cashout of $8.50 was on its way in late December 2026; that is a rewards cashout, not business profit, and it is never presented as earnings from a program being promoted.</p>

        <h2>The real-numbers method</h2>
        <p>Traffic, sales, and audience numbers on this site come from the platforms themselves — Google Analytics, Google Search Console, Pinterest, YouTube, Gumroad, ClickBank, Amazon KDP — and each figure carries the date it was true. As a baseline example: on Dec 27, 2026, Google Analytics showed 58 users that day and 156 over 7 days (about 22 a day), while Search Console showed 0 clicks and 14 impressions over 28 days. Small numbers are published as-is, dated, and updated when they change — never rounded up into a claim.</p>

        <h2>How content is produced</h2>
        <p>Research and drafting are assisted by AI tools; Jay reviews and edits before anything is published under his name. If a fact cannot be verified, it does not go in as a fact. Guides are living documents: when a price moves, a program&apos;s terms shift, or a result changes, the guide is revised and its &quot;Updated&quot; date is changed — that date is only set when an article has genuinely been revised.</p>

        <h2>Corrections</h2>
        <p>Spot an error, a stale price, or a claim that does not match the numbers page? Email <a href="mailto:jaysmoneyguides@zohomail.com">jaysmoneyguides@zohomail.com</a> with the page URL and what looks wrong. Jay checks it against the source, fixes what is wrong, and updates the date. The <a href="/corrections-policy">Corrections Policy</a> explains the process in full.</p>

        <h2>Contact</h2>
        <p>Questions about this policy, or about how a specific guide was produced? Email <a href="mailto:jaysmoneyguides@zohomail.com">jaysmoneyguides@zohomail.com</a> or use the <a href="/contact">contact page</a>.</p>
      </LegalPage>
    </>
  );
}
