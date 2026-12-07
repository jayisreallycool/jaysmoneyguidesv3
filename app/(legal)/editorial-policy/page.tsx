import type { Metadata } from 'next';
import { LegalPage } from '@/components/server/LegalPage';
export const metadata: Metadata = { title: 'Editorial Policy', description: 'How JaysMoneyGuides content is chosen, produced, reviewed, and monetized — in plain language.', alternates: { canonical: 'https://www.jaysmoneyguides.com/editorial-policy' } };
export default function Page() {
  return (
    <LegalPage title="Editorial Policy" updated="December 2026" accentColor="emerald">
      <h2>Who writes JaysMoneyGuides</h2>
      <p>Every guide on this site is published under one name: Jay Lopez, the founder. There is no anonymous content team and no ghost bylines. The projects the guides draw on — the Guide Vault ebooks, the 30-Day Game Promo Pack, RivalArcade, the Gumroad store, and the affiliate programs tested with this site&apos;s own traffic — are Jay&apos;s own, and the results of running them, good and bad, are published on the <a href="/numbers">My Numbers</a> page.</p>
      <h2>How topics are chosen</h2>
      <p>Topics come from the work itself: a strategy being tested on a live project, a tool being evaluated for one of the projects, or a question readers keep asking. Guides are written from experience first. When a guide covers something Jay has not personally done, it says so and sticks to what can be verified from the provider&apos;s own documentation.</p>
      <h2>How content is produced and reviewed</h2>
      <p>Research and drafting are assisted by AI tools; every guide is then reviewed and edited by Jay Lopez before it is published. Product facts — prices, features, program terms — are checked against the provider&apos;s official pages at the time of writing, and reviews are written in verified terms: what the product provably does, what it costs, and its honest limitations, including a section on who should skip it. If a fact cannot be verified, it does not go in as a fact.</p>
      <h2>Reviews and recommendations</h2>
      <p>The standard here is simple: only recommend products worth a reader&apos;s time. Reviews include the limitations alongside the strengths, and no review score is for sale. Where this site&apos;s own experience with a product is limited, the review says that instead of borrowing someone else&apos;s results.</p>
      <h2>How the site makes money</h2>
      <p>JaysMoneyGuides earns from affiliate and referral links, its own digital products (ebooks, the Game Promo Pack, game assets), client web-dev work, and advertising. Affiliate relationships are disclosed on every monetized page, and the full disclosure lives on the <a href="/disclaimer">Disclaimer &amp; FTC Disclosure</a> page. A product being an affiliate partner does not change what a review says about it — the <a href="/numbers">verified sales figures</a> are published either way.</p>
      <h2>No invented proof</h2>
      <p>This site does not publish fake income screenshots, invented testimonials, or results that did not happen. Traffic, sales, and audience numbers that appear here are dated and come from the platforms themselves. When the honest number is zero, the page says zero.</p>
      <h2>Updates</h2>
      <p>Guides are living documents. When a strategy changes, a price moves, or a program&apos;s terms shift, the guide is revised and its &quot;Updated&quot; date is changed — that date is only set when an article has genuinely been revised. Errors are handled under the <a href="/corrections-policy">Corrections Policy</a>.</p>
      <h2>Contact</h2>
      <p>Questions about this policy, or about how a specific guide was produced? Email <a href="mailto:jaysmoneyguides@zohomail.com">jaysmoneyguides@zohomail.com</a> or use the <a href="/contact">contact page</a>.</p>
    </LegalPage>
  );
}
