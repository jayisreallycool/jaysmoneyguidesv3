import { Mail } from 'lucide-react';
import { HomeNewsletterForm } from './HomeNewsletterForm';

/**
 * Newsletter — navy panel on a white band. The incentive is real: new
 * subscribers get the free First Dollar Online field guide in the welcome
 * email (the live Resend sequence). No subscriber counts are claimed.
 */
export function NewsletterSection() {
  return (
    <section className="bg-white" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="rounded-3xl bg-[#101827] text-white px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#2BD9C7] mb-3">
                <Mail className="w-4 h-4" aria-hidden="true" /> The JaysMoneyGuides Newsletter
              </p>
              <h2
                id="newsletter-heading"
                className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight"
              >
                Get Smarter About Building Online
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-300">
                Get practical insights, new guides, useful tools, and digital business
                strategies delivered directly to your inbox.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-400">
                Join and your welcome email includes <strong className="text-slate-200">First
                Dollar Online</strong>, my free field guide to earning your first dollar online.
              </p>
            </div>
            <HomeNewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
