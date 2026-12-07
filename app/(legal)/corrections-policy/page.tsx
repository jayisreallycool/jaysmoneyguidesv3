import type { Metadata } from 'next';
import { LegalPage } from '@/components/server/LegalPage';
export const metadata: Metadata = { title: 'Corrections Policy', description: 'How errors on JaysMoneyGuides are reported, fixed, and noted — and how to flag one.', alternates: { canonical: 'https://www.jaysmoneyguides.com/corrections-policy' } };
export default function Page() {
  return (
    <LegalPage title="Corrections Policy" updated="December 2026" accentColor="blue">
      <h2>Why this page exists</h2>
      <p>JaysMoneyGuides publishes prices, program terms, traffic figures, and how-to instructions — things readers act on. Mistakes happen, and a site that asks to be trusted has to say, in advance, what it does when it gets something wrong. This is that commitment. It sits alongside the <a href="/editorial-policy">Editorial Policy</a>, which explains how content is produced and checked in the first place.</p>
      <h2>How to report an error</h2>
      <p>Found something wrong — a stale price, a dead link, a wrong step in a guide, a number that does not match the platform it came from? Email <a href="mailto:jaysmoneyguides@zohomail.com">jaysmoneyguides@zohomail.com</a> or use the <a href="/contact">contact page</a>. Say which page it is on and what looks off. Reports from readers are read by Jay Lopez personally, and you do not need an account or a purchase to flag an error.</p>
      <h2>What gets fixed</h2>
      <ul>
        <li><strong>Factual errors</strong> — wrong prices, terms, features, dates, or figures. These are corrected in place as soon as they are confirmed.</li>
        <li><strong>Outdated information</strong> — facts that were right when published but have since changed, such as a program changing its commission or a tool changing its pricing. These are updated to the current facts.</li>
        <li><strong>Broken or wrong links</strong> — links that no longer lead where the text says they lead. These are repaired or removed.</li>
        <li><strong>Typos and clarity problems</strong> — fixed on sight; they do not change meaning, so they are not separately noted.</li>
      </ul>
      <h2>How corrections are noted</h2>
      <p>Articles on this site carry a published date and, when they have genuinely been revised, an &quot;Updated&quot; date. A correction or update changes that Updated date — it is never set without a real revision behind it. For a material error — one that could have changed a reader&apos;s decision, such as a wrong price or a wrong claim about what a product does — the fix is made in the text and the Updated date reflects when it happened. Numbers on the <a href="/numbers">My Numbers</a> page are always shown with the date they were true, so a corrected figure never silently replaces an old one without its date changing too.</p>
      <h2>What does not get silently removed</h2>
      <p>If a recommendation turns out to be wrong — a program closes, a tool degrades, a strategy stops working — the guide is updated to say so rather than quietly deleted or rewritten as if the original advice never existed. Where a program has been removed from the site&apos;s recommendations (for example, a program that denied the site or shut down), the relevant pages are updated to reflect that.</p>
      <h2>Response time</h2>
      <p>Error reports are read as they arrive. Confirmed factual errors are corrected as quickly as the fix can be verified — verification matters more than speed, because a rushed &quot;correction&quot; can just trade one error for another. If you reported an error and want to know what happened, reply to the same email thread and ask.</p>
      <h2>Contact</h2>
      <p>Corrections: <a href="mailto:jaysmoneyguides@zohomail.com">jaysmoneyguides@zohomail.com</a> · <a href="/contact">Contact page</a></p>
    </LegalPage>
  );
}
