import { BlogPost } from '../types';

/**
 * SoFi Bank category — affiliate content.
 *
 * COMPLIANCE (per SoFi Referral Program Official Rules + FTC):
 *  - Each article carries a clear, conspicuous affiliate/material-connection
 *    disclosure stating the specific benefit the author receives.
 *  - No specific interest rates, APYs, or fees are stated — SoFi prohibits this
 *    and rates change; readers are directed to SoFi's official pages instead.
 *  - No "guaranteed approval" / "best rates" / outcome guarantees.
 *  - "See official rules" is linked wherever the referral bonus is mentioned.
 *  - External links render with rel="nofollow sponsored" automatically via the
 *    post renderer.
 *
 * Affiliate/referral links (the author's real invite links):
 *  personal loans   : https://www.sofi.com/invite/personal-loans?gcp=f694b62f-0bd0-46e4-8489-13fa4dbe2d57&isAliasGcp=false&siid=2c10d514-bead-4026-a011-aa5f1593513b
 *  student refi     : https://www.sofi.com/invite/student-loans?gcp=10cf9c52-9d29-43fe-9672-491f50ebbe13&isAliasGcp=false&siid=4986fd59-30ed-45d7-83d8-cb2f324faa87
 *  medical refi     : https://www.sofi.com/invite/medical-student-loans?gcp=15f11045-eed3-480b-816d-69a83f2cd79b&isAliasGcp=false&siid=c8eca57f-268c-44cd-85ef-f962aa1da6e1
 *  private student  : https://www.sofi.com/invite/private-student-loans?gcp=ddf331f3-ccfb-49e6-92b9-58f7877a7342&isAliasGcp=false&siid=10afddd8-1ecd-4672-9b52-5495e8eec6b7
 *  money (referral) : https://www.sofi.com/invite/money?gcp=cbb90c63-c9ec-487c-a425-bb95feac5201&isAliasGcp=false&siid=c0a81ea2-40c9-4fcc-9a3a-9a54766f7012
 */

const DISCLOSURE = `> **Advertising disclosure:** This article contains SoFi referral links. If you open an eligible SoFi product through them, I may receive a referral bonus at no extra cost to you — and in some cases you may receive a welcome bonus too. I only share products I think are worth a look, but I'm not a financial advisor and this isn't financial advice. Rates, fees, and terms change and are set by SoFi, not me — always confirm the current details on SoFi's official pages before applying.`;

const AUTHOR = {
  name: 'Jay Lopez',
  role: 'Founder & Lead Strategist',
  avatar: '',
};

const PERSONAL = 'https://www.sofi.com/invite/personal-loans?gcp=f694b62f-0bd0-46e4-8489-13fa4dbe2d57&isAliasGcp=false&siid=2c10d514-bead-4026-a011-aa5f1593513b';
const STUDENT_REFI = 'https://www.sofi.com/invite/student-loans?gcp=10cf9c52-9d29-43fe-9672-491f50ebbe13&isAliasGcp=false&siid=4986fd59-30ed-45d7-83d8-cb2f324faa87';
const MEDICAL = 'https://www.sofi.com/invite/medical-student-loans?gcp=15f11045-eed3-480b-816d-69a83f2cd79b&isAliasGcp=false&siid=c8eca57f-268c-44cd-85ef-f962aa1da6e1';
const PRIVATE = 'https://www.sofi.com/invite/private-student-loans?gcp=ddf331f3-ccfb-49e6-92b9-58f7877a7342&isAliasGcp=false&siid=10afddd8-1ecd-4672-9b52-5495e8eec6b7';
const MONEY = 'https://www.sofi.com/invite/money?gcp=cbb90c63-c9ec-487c-a425-bb95feac5201&isAliasGcp=false&siid=c0a81ea2-40c9-4fcc-9a3a-9a54766f7012';
const RULES = 'https://www.sofi.com/referral-program/?hidenav=once#official-rules';

export const SOFI_POSTS: BlogPost[] = [
  // ============================ 1. PERSONAL LOANS ============================
  {
    id: 'post-sofi-1',
    title: 'SoFi Personal Loans Review: Who They Suit and What to Compare',
    slug: 'sofi-personal-loans-guide',
    excerpt: 'Short answer: a SoFi personal loan is worth pricing if you have a one-time need and income that covers the payment. Here\'s who it suits, when consolidation actually saves money, and how to judge an offer by its total cost.',
    category: 'SoFi Bank',
    tags: ['SoFi', 'Personal Loans', 'Debt Consolidation', 'Personal Finance'],
    coverImage: '/images/covers/sofi-personal-loans-guide.webp',
    author: AUTHOR,
    publishedAt: '2026-08-30',
    updatedAt: '2026-12-06',
    readTimeMinutes: 12,
    difficulty: 'Beginner',
    featured: true,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['sofi personal loans review', 'SoFi personal loans', 'is a SoFi personal loan good for consolidating credit card debt', 'what credit score do you need for a SoFi personal loan', 'how much can you borrow with a SoFi personal loan', 'SoFi personal loan vs other lenders', 'how fast does SoFi fund a personal loan'],
    metaDescription: 'SoFi personal loans review: when a loan makes sense for credit card debt, when it backfires, and what to compare with other lenders before you apply. Current rates live on SoFi\'s site.',
    keyTakeaways: [
      'A personal loan fits a one-time need and a stable income. It doesn\'t fix spending that runs ahead of income.',
      'Consolidation only saves money when the APR is lower than your cards\' and the term doesn\'t stretch the total cost — judge offers on totals, not monthly payments.',
      'Example math: the same $266 a month clears $8,000 of card debt about a year sooner, with roughly $2,800 less interest, at 12 percent than at 24 percent.',
      'Checking your rate with SoFi is a soft credit pull; only the full application triggers a hard pull, so collect quotes from two or three lenders.',
      'Decide what happens to the paid-off cards before you sign — balances creeping back is how consolidation loans fail.',
    ],
    content: `
${DISCLOSURE}

Short answer first: a SoFi personal loan is worth pricing if you have a specific, one-time need — most often a pile of credit card debt — and a steady income that covers the new payment with room to spare. It is a poor fit if your spending already runs ahead of your income, because then the loan just adds a fixed bill on top of the habit that built the balances. The loan itself is simple. Deciding whether it helps you is the real work, and most of this guide is about that decision.

SoFi is one lender worth getting a quote from. It offers fixed-rate, unsecured personal loans from $5,000 to $100,000, and you can see an estimated rate before you apply without affecting your credit score. Whether its offer is a good one depends entirely on how it compares with what you are paying now and with what other lenders quote you.

One thing I will not do here is quote rates or fees. They change, they depend on your credit and income, and SoFi's rules for people who share its links do not allow it anyway. [SoFi's personal loan page](${PERSONAL}) always has the current terms, and the only rate that matters is the one on your own offer screen.

## Who a personal loan suits, and who it doesn't

With a personal loan you get a lump sum up front and repay it in fixed monthly payments over a set number of years. The Consumer Financial Protection Bureau describes it as a [closed-end loan](https://www.consumerfinance.gov/ask-cfpb/what-is-a-personal-installment-loan-en-2114/): unlike a credit card, you cannot borrow against it again as you pay it down. That fixed end date is the main thing it has going for it. A card balance can drift for a decade. A loan is done on a date you can circle.

![Comparison of when a personal loan tends to suit you, such as high-rate card debt and stable income, and when it doesn't, such as covering monthly bills.](/images/guides/sofi-personal-loans-guide/1-is-a-personal-loan-a-fit-for-you.webp "A loan changes the rate and the schedule. It doesn't fix spending that runs ahead of income.")

It tends to suit you if:

- You are carrying card balances at a high rate and can qualify for a loan rate that is clearly lower.
- You have a large, necessary expense, such as a repair or a medical bill, that would otherwise go on a card.
- Your income is stable enough that the payment stays manageable even in a tight month.

It tends not to suit you if:

- You would be borrowing to cover ordinary monthly bills. The shortfall will still be there next month, plus a loan payment.
- The rate you are offered is not lower than what your cards charge. Then you are paying for tidiness, and one due date is not worth much on its own.
- You need less than $5,000, which is SoFi's minimum. A credit union or a smaller lender is the place to look.
- The debt you want to deal with is student loans. That is a different product with its own trade-offs, especially for federal loans, and I cover it in the [guide to refinancing student loans with SoFi](/guide/sofi-student-loan-refinancing-guide).

## When consolidating card debt actually saves money

Consolidation saves money when two things are true at the same time. The loan's APR is lower than the rate you are paying across your cards, and the term is not so long that the extra months of interest cancel out the lower rate.

![Steps to test a consolidation loan: list card balances and APRs, total the loan cost with fees, compare with paying the cards, decide on the totals.](/images/guides/sofi-personal-loans-guide/2-do-the-arithmetic-first.webp "A smaller monthly payment can still mean a bigger total if the term is longer.")

The second condition is the one people miss. The CFPB's [page on consolidating credit card debt](https://www.consumerfinance.gov/ask-cfpb/what-do-i-need-to-know-if-im-thinking-about-consolidating-my-credit-card-debt-en-1861/) puts it this way: "Although your monthly payment might be lower, it may be because you're paying over a longer time." A smaller payment can still mean a bigger total.

Here is the arithmetic, with made-up numbers so you can see how the levers move. Example, not a promise: say you owe $8,000 across cards charging 24 percent APR, and you pay about $266 a month. At that pace the cards take roughly 46 months to clear and cost you about $4,370 in interest. Now say a lender offers you $8,000 at 12 percent APR over 36 months. The payment is about the same $266, the debt is gone a year sooner, and the interest is about $1,566 — roughly $2,800 less. Those are not SoFi's rates and they are not a quote for you; they are a demonstration that the saving comes from the rate gap and the shorter road, not from the word "consolidation" on the tin.

So do this before you compare anything else. Add up your card balances and note each card's APR. For any loan offer, multiply the monthly payment by the number of months and add any fee. Then compare that total with what you would pay putting the same monthly amount toward the cards. If the loan total is not clearly lower, the loan is not doing much for you.

One practical SoFi detail: it can send loan money straight to your card issuers rather than to your bank account. If you know you would be tempted to spend part of a lump sum, that option is worth picking.

## How it backfires: the mistakes that matter

The usual way a consolidation loan goes wrong is not exotic. The loan pays off the cards, the cards now show zero balances and full credit lines, and over the next year the balances creep back. Now there is a loan payment and card debt. The CFPB is blunt about this: "Taking on new debt to pay off old debt may just be kicking the can down the road." A loan changes the interest rate and the schedule. It does not change the spending that produced the balances.

The mistakes I would warn anyone about, in the order they tend to bite:

1. **Judging by the monthly payment instead of the total cost.** A longer term always makes the payment prettier and the loan more expensive. Decide on totals.
2. **Leaving the paid-off cards wide open and handy.** Decide what happens to the cards before you sign. Take them out of your wallet and delete them from the shopping sites where they are saved. If groceries and gas were what went on them, the real fix is in the budget; the loan is only a cheaper way to carry the old balance.
3. **Ignoring the fee until it lands.** If an origination fee comes out of the money you receive and you needed every dollar to clear your cards, you will land short. More on this below.
4. **Borrowing a little extra "while you're at it."** Every extra dollar is a dollar at loan interest for something that was not the problem you came to solve.
5. **Signing the first offer you see.** Rate checks are soft pulls at most lenders. Collecting two or three quotes costs you nothing but an afternoon.

If you consolidate, the honest summary is this: the loan is the easy part. The plan for the cards afterward is the part that decides whether it worked.

## What to compare between lenders

Get quotes from at least two or three lenders, and include a credit union if you belong to one. Compare the same loan amount and the same term across all of them, or you are comparing apples with furniture.

| What to compare | Why it matters |
| --- | --- |
| APR | The yearly cost including the interest rate and any origination fee. Compare APRs, not interest rates. |
| Fees | Origination and late fees. Also ask whether paying early costs anything. |
| Term | Longer means a lower payment and more interest overall. |
| Total cost | Payment times months, plus fees. This is the number to decide on. |

One SoFi detail to check on your own offer: SoFi's disclosures describe an origination fee that depends on the offer you choose. It can be zero, and when there is one it is deducted from the money you receive. That matters for consolidation — if you need a specific amount to clear your cards and a fee comes out of the proceeds, you will land short unless you borrow a little more. Read the offer screen and the loan agreement for the fee, the late-payment terms and the prepayment terms before you accept.

On term, my rule is simple: take the shortest one whose payment you can make comfortably in a bad month, and no shorter. A payment that only works in good months is how a tidy plan becomes a missed payment.

## Checking your rate is different from applying

These are two separate steps, and only the second one touches your credit.

![Flow from checking your rate with a soft credit pull, to seeing estimates, to applying with a hard pull, to receiving the final offer.](/images/guides/sofi-personal-loans-guide/3-rate-check-vs-full-application.webp "Only the full application touches your credit, so you can compare estimates from several lenders first.")

When you check your rate, SoFi does a soft credit pull, which does not affect your credit score. You see estimated rates and terms based on what you entered. If you pick one of those options and continue with the application, SoFi requests your full credit report. That is a hard pull, and SoFi says it may affect your credit.

That means you can collect estimates from several lenders at no cost to your score, as long as each one uses a soft pull for its rate check. Confirm that on each lender's site before you enter anything. An estimate is also not an approval. The final offer comes after the full application, and it can differ from the estimate.

**[Check your rate on a SoFi personal loan](${PERSONAL})**

A side note, since it comes up: SoFi runs a referral program on some of its products. It should never be a reason to borrow. If you are curious anyway, I explain it in the [guide to how SoFi referral bonuses work](/guide/sofi-referral-bonus-guide), and the [official rules](${RULES}) have the current terms.

## Alternatives worth pricing first

A personal loan is one of several ways to deal with card debt, and for some people another one is cheaper.

- **A balance transfer card.** These offer a low or zero promotional rate. The CFPB notes the promotional rate lasts a limited time and that you will usually pay a transfer fee. It works if you can clear the balance inside the promotional window — and only then.
- **Calling your card issuers.** Ask for a lower rate or a payment plan. It costs a phone call, and issuers would often rather keep you than lose the balance to a lender.
- **Nonprofit credit counseling.** A counselor can set up a debt management plan, which the CFPB says typically lowers your monthly payments, interest charges and fees. Ask for the fees in writing first.
- **A home equity loan.** The rate may be lower, but the debt is then secured by your house and you could lose it in foreclosure if you cannot pay. Closing costs add up too. I would treat this as the last resort, not the first idea.
- **No new loan at all.** If the balances are small enough to clear in a year or so, putting every spare dollar on the highest-rate card first may cost less than a loan with a fee.

Be wary of companies advertising consolidation that turn out to be debt settlement firms charging upfront fees. The CFPB warns about these specifically.

## Frequently asked questions

### Is a SoFi personal loan good for consolidating credit card debt?

It can be, when the offer you actually get has a lower APR than your cards and a term short enough that the total cost drops. Run the totals the way the example above does, with your real balances and your real offer. If the loan total is not clearly lower, the honest answer for your numbers is no, whatever the ads say.

### What credit score do you need for a SoFi personal loan?

There is no single published cutoff I can point you to, and anyone quoting you one magic number is guessing. Approval and pricing depend on your credit history, income and other factors SoFi reviews. The useful move is the rate check: it is a soft pull, so finding out where you stand costs your score nothing.

### How much can you borrow with a SoFi personal loan?

SoFi's personal loans run from $5,000 to $100,000, as stated on its site when I last checked. What you are approved for can be less than what you ask for, and borrowing the maximum you are offered is rarely the right target — borrow the amount that solves the problem you came with.

### How fast does SoFi fund a personal loan?

Funding speed depends on approval and verification steps, and it changes, so check SoFi's site for the current timeline rather than trusting any article. If a deadline is driving your decision — a repair, a due date — say so early in the process and get the timeline in writing before you count on it.

### Can I pay a SoFi personal loan off early?

Check the prepayment terms in your own offer and loan agreement before you sign; that is where the answer lives. Paying extra when you can is one of the cheapest ways to cut the total cost of any loan, so if early repayment matters to you, make it one of the things you compare between lenders.

## Start with numbers you already have

Before you ask any lender for a quote, write down your card balances, their APRs and the payment you could make every month without strain. With those three things in front of you, a loan offer is easy to judge: either its total cost beats what you have now, or it does not. If you are not sure what payment is realistic, set up a simple budget first — the [cash-flow system for irregular income](/guide/cash-flow-for-freelancers) is a good place to begin, even if your income is perfectly regular. And if student debt is part of your picture too, read the [student loan refinancing guide](/guide/sofi-student-loan-refinancing-guide) before you touch those loans, because the rules there are very different.

*This article is general education, not personal financial advice. Approval and terms depend on your own credit, income and other factors the lender reviews.*
`,
  },

  // ========================= 2. STUDENT LOAN REFINANCE ======================
  {
    id: 'post-sofi-2',
    title: 'SoFi Student Loan Refinancing Review: Is It Worth It in 2026?',
    slug: 'sofi-student-loan-refinancing-guide',
    excerpt: 'Refinancing private loans is mostly a math question. Refinancing federal loans means giving up federal protections for good. Here\'s how to tell which decision you\'re actually making, and how to price it.',
    category: 'SoFi Bank',
    tags: ['SoFi', 'Student Loans', 'Refinancing', 'Personal Finance'],
    coverImage: '/images/covers/sofi-student-loan-refinancing-guide.webp',
    author: AUTHOR,
    publishedAt: '2026-08-30',
    updatedAt: '2026-12-06',
    readTimeMinutes: 11,
    difficulty: 'Beginner',
    featured: true,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['sofi student loan refinance review', 'SoFi student loan refinancing', 'should you refinance student loans with SoFi', 'what do you lose when you refinance federal student loans', 'how much can you save refinancing student loans', 'SoFi student loan refinancing rates and terms', 'who qualifies to refinance student loans with SoFi'],
    metaDescription: 'SoFi student loan refinancing review: what refinancing involves, the federal benefits you permanently give up, who qualifies, and how to tell if it fits. Current rates live on SoFi\'s page.',
    keyTakeaways: [
      'Check which of your loans are federal and which are private before anything else; your studentaid.gov account lists the federal ones.',
      'Refinancing a federal loan into a private loan permanently ends income-driven repayment, forgiveness programs such as PSLF, and federal deferment and forbearance.',
      'You can split the decision: refinance the private loans and leave the federal ones alone.',
      'Compare total cost over the same term, rate type, fees and hardship options — and get a quote from more than one lender.',
      'If you only want one payment on federal loans, a federal Direct Consolidation Loan does that without leaving the federal system.',
    ],
    content: `
${DISCLOSURE}

Short answer first: if your student loans are private, refinancing them is mostly a math question — can you get a lower rate or a term that suits you better? If your loans are federal, it is a much bigger decision, because refinancing moves them to a private lender and out of the federal system for good. Same word, "refinancing," two completely different levels of seriousness. Most of this guide is about not confusing the two.

Refinancing means a private lender pays off your current loans and gives you one new private loan. Whether that is a good move depends far more on what kind of loans you have than on what interest rates are doing this month.

This is general education, not personal financial advice. I also will not quote SoFi's rates or fees here. They change, and they depend on your credit and income, so the only numbers worth looking at are the ones SoFi shows you for your own loans. Check SoFi's site for current terms before you decide anything.

## First, find out what you actually owe

Plenty of people cannot say offhand which of their loans are federal and which are private, and everything downstream depends on it. Your studentaid.gov account lists every federal loan you have, with servicers and balances. Anything that is not there — a loan from a bank, a credit union, or SoFi itself — is private.

Do this before you read another word about rates. People have refinanced loans they believed were private and discovered, too late, that they had given up federal protections they were actively using. Five minutes on studentaid.gov is the cheapest insurance in this entire process.

It also helps to write down, for each loan: the balance, the rate, and whether it is fixed or variable. That one-page list is what every lender quote gets compared against.

## What you give up when you refinance federal loans

Federal Student Aid puts it bluntly: refinancing federal loans with a private lender ["would take your student loans out of the federal student aid system and would result in a loss of benefits"](https://studentaid.gov/articles/financial-aid-dictionary/). The Consumer Financial Protection Bureau adds that [the switch can't be reversed](https://www.consumerfinance.gov/ask-cfpb/should-i-consolidate-refinance-student-loans-en-561/). Once a federal loan becomes a private loan, it stays private.

![Four cards on federal protections lost by refinancing privately: income-driven repayment, forgiveness, deferment and forbearance, and discharge.](/images/guides/sofi-student-loan-refinancing-guide/1-what-federal-loans-lose-in-a-refinance.webp "The switch can't be reversed. Once a federal loan becomes private, it stays private.")

Here is what goes away:

- **Income-driven repayment.** Federal plans can set your payment based on your income and family size. A private loan has a fixed schedule, whatever you earn.
- **Forgiveness programs.** Public Service Loan Forgiveness, teacher loan forgiveness and the forgiveness built into income-driven plans only apply to federal loans. Payments you have already made toward them stop counting.
- **Federal deferment and forbearance.** These let eligible borrowers pause or reduce payments during unemployment, hardship or a return to school. Private lenders set their own hardship policies, and they are usually narrower.
- **Discharge protections.** Federal loans are discharged if the borrower dies or becomes totally and permanently disabled. Many private lenders do not offer the same thing, so read the loan agreement.

Two smaller points from the CFPB are worth knowing. Most federal loans carry fixed rates, so moving to a variable-rate private loan means your rate could climb above what you started with. And active-duty servicemembers who refinance while serving lose the interest-rate cap that applies to loans taken out before service.

None of this makes refinancing federal loans automatically wrong. It makes it a trade: you are selling a safety net. The question is whether the price — the interest you save — is high enough, and whether you are the kind of borrower who is likely to need the net.

## Federal repayment rules are changing

Federal repayment has been rewritten over the past year, which makes it harder to know exactly what you would be giving up. As of Federal Student Aid's [August 2026 income-driven repayment FAQ](https://studentaid.gov/articles/faqs-idr-plan/), the SAVE plan has ended under a court order, a new Repayment Assistance Plan (RAP) is available, Income-Based Repayment continues, and the PAYE and ICR plans are set to be retired by July 1, 2028.

More details may shift, and which plans you can use depends partly on when you borrowed. Before you compare a private offer against "staying federal," log in to studentaid.gov and look at the plans and estimated payments available on your actual loans today. Do not rely on an article, including this one, for that part — this is the one section of this guide guaranteed to age.

## Who refinancing tends to fit

Refinancing private loans is the simple case. They never had federal protections, so if a new loan costs less overall and you are comfortable with the lender, there is little to lose.

![Checklist of four conditions for considering a federal loan refinance: stable income, no forgiveness plans, a comfortable standard payment, a lower rate.](/images/guides/sofi-student-loan-refinancing-guide/2-refinancing-federal-loans-all-must-be-true.webp "If you're unsure about any of these, keep the federal loans federal.")

For federal loans, I would only consider it if all of these are true:

- Your income is stable and you could keep paying through a few rough months from savings.
- You do not work for a government or nonprofit employer and are not counting on any forgiveness program.
- The payment on a standard plan is comfortable, so you are not relying on an income-based payment.
- The new rate is lower by enough to matter over the life of the loan.

If you are unsure about any of them, keep the federal loans federal. You can also split the decision: refinance your private loans and leave the federal ones alone. Borrowers talk about refinancing as an all-or-nothing move, and it simply is not one.

Some borrowers fall into special cases. Doctors and dentists in residency have a different set of trade-offs, covered in the guide to [refinancing medical and dental school loans](/guide/sofi-medical-dental-student-loan-refinancing). And if your income swings from month to month, sort out [a cash-flow plan for irregular income](/guide/cash-flow-for-freelancers) before you commit to a payment that cannot flex.

## The honest math: what a lower rate is really worth

People refinance for the rate, so let us price the rate properly. Example, not a promise: say you owe $40,000 at 7 percent with ten years to run. The payment is about $464 a month and you will pay about $15,700 in interest before you are done. At 5 percent instead, the payment is about $424 and the interest about $10,900 — roughly $4,800 saved, and $40 a month back in your pocket. Those are not SoFi's rates and not a quote for anyone; they are arithmetic, there to show the shape of the thing.

Three lessons hide in that example. First, the saving comes from the rate gap, so a small gap on a small balance is small money — run your own numbers before you get excited. Second, extending the term can fake a saving: stretch that same loan to fifteen years and the payment falls while the interest quietly grows. Compare total cost over the same term. Third, the value of the federal safety net belongs in the comparison too, even though it does not fit in a spreadsheet. If there is a realistic chance you will need income-driven payments or forgiveness, that chance is worth money — possibly more than $4,800.

## So is now the right time?

Nobody can tell you where rates are heading, and I would not plan around a guess. The timing that matters is your own. Refinancing is worth a look when your credit score or income has improved since you borrowed, when you are paying a rate well above what lenders will offer you today, or when you have private loans scattered across several servicers and want them in one place.

![Comparison of situations where refinancing is worth a look, such as improved credit, against times it's usually a poor fit, such as a shaky job.](/images/guides/sofi-student-loan-refinancing-guide/3-is-now-a-good-time-for-you.webp "The timing that matters is your own, not a guess about where rates are heading.")

It is usually a poor time if your job feels shaky, if you are working toward forgiveness, or if you have only a year or two of payments left. With a small remaining balance, the savings are often too slim to justify the paperwork.

Refinancing is not a one-time choice either. If your finances improve later, you can generally apply again, with the same lender or a different one. Waiting is a real option, and for federal loans it is the only reversible one.

## How to compare an offer

Start with the loan list you made earlier. Then get a real quote. **[SoFi's student loan refinancing page](${STUDENT_REFI})** shows current eligibility rules and terms. Most refinance lenders show an estimated rate using a soft credit check, with a hard inquiry only when you submit a full application. Confirm that on the form before you enter your details, and get quotes from at least one other lender so you have something to compare.

When you compare, look at these four things:

| What to compare | Why it matters |
| --- | --- |
| Total cost over the loan | A longer term can lower the payment and still cost more |
| Fixed or variable rate | Fixed is predictable; variable can rise |
| Fees | Check for origination, late and prepayment fees |
| Hardship options | Ask what happens if you lose your job |

The mistakes to avoid are mostly about skipping steps: refinancing before checking which loans are federal, comparing monthly payments instead of totals, taking a variable rate without asking where it can go, and refinancing everything in one block when only the private loans needed it.

One more: if a parent or relative cosigned your original loans, ask whether you can refinance in your own name. Qualifying alone takes them off the debt, which is a good reason to refinance even when the rate improvement is modest.

## If your loans are federal and you just want one payment

You do not need a private lender for that. A federal Direct Consolidation Loan combines federal loans into one loan with a fixed rate and a single payment, and it keeps them in the federal system. It has drawbacks of its own, so read Federal Student Aid's [five things to know before consolidating](https://studentaid.gov/articles/5-things-before-consolidating-student-loans/) first. One payment is a convenience. It is not, by itself, a reason to leave the federal system.

## Frequently asked questions

### Should you refinance student loans with SoFi?

SoFi is a reasonable lender to quote — it is a large, established refinance lender — but the right question is not "SoFi or not," it is "this offer or my current loans." Get SoFi's quote, get at least one competitor's, and compare both against what you have now on total cost, rate type and hardship terms. If you are refinancing federal loans, settle the protections question first; no rate answers it for you.

### What do you lose when you refinance federal student loans?

Income-driven repayment, eligibility for forgiveness programs such as PSLF, federal deferment and forbearance, and federal death and disability discharge. The loss is permanent and the payments you already made toward forgiveness stop counting. Private loans lose nothing in a refinance, because they never had these protections.

### How much can you save refinancing student loans?

It depends on your balance, the rate gap and the term, which is why the worked example above uses round numbers instead of a headline figure. Roughly: every percentage point of rate on every $10,000 you owe is worth about $100 a year early in the loan. Multiply your gap by your balance and your remaining years and you have a fair estimate — then weigh it against what you are giving up.

### What are SoFi's student loan refinancing rates and terms?

They change and they depend on your credit, income and the term you choose, so the current version lives on [SoFi's refinancing page](${STUDENT_REFI}), not in an article. Check there, and check a competitor the same day so the comparison is honest.

### Who qualifies to refinance student loans with SoFi?

Eligibility turns on things like your credit history, income and employment, and the details are in SoFi's current eligibility rules. A cosigner can help an application that falls short. The rate check stage generally uses a soft credit pull, so you can find out where you stand before committing to a full application — confirm that on the form.

## Where to go from here

Check your loan types, decide whether you would miss the federal protections, and only then look at rates. If the trade-offs work for you, you can **[see what SoFi would offer on a refinance](${STUDENT_REFI})** and weigh it against your current loans. If you are still in school and deciding how to borrow in the first place, the guide to [when private student loans make sense](/guide/sofi-private-student-loans-guide) is the better starting point — that is new borrowing, a different decision from this one.

*SoFi also runs a [referral program for some of its other products](/guide/sofi-referral-bonus-guide). The current terms are in the [official rules](${RULES}).*
`,
  },

  // ===================== 3. MEDICAL/DENTAL REFINANCING ======================
  {
    id: 'post-sofi-3',
    title: 'Student Loan Refinancing for Doctors and Dentists',
    slug: 'sofi-medical-dental-student-loan-refinancing',
    excerpt: 'For doctors and dentists, refinancing federal loans can mean giving up Public Service Loan Forgiveness on a six-figure balance. Here\'s how to sort yourself — employer first, rate second — before you price anything.',
    category: 'SoFi Bank',
    tags: ['SoFi', 'Student Loans', 'Medical School', 'Refinancing'],
    coverImage: '/images/covers/sofi-medical-dental-student-loan-refinancing.webp',
    author: AUTHOR,
    publishedAt: '2026-08-30',
    updatedAt: '2026-12-01',
    readTimeMinutes: 12,
    difficulty: 'Intermediate',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['student loan refinancing for doctors', 'should doctors refinance student loans or keep PSLF', 'how much can physicians save by refinancing student loans', 'student loan refinancing for dentists explained', 'when should a resident refinance medical school loans', 'what do doctors lose by refinancing federal loans'],
    metaDescription: 'Refinancing federal loans ends PSLF eligibility — a big deal for physicians. See when to stay federal and when a refinance is worth pricing.',
    keyTakeaways: [
      'Refinancing federal loans into a private loan permanently ends eligibility for Public Service Loan Forgiveness and income-driven repayment.',
      'Confirm your actual employer — not the building you work in — qualifies for PSLF, using the employer search on studentaid.gov, before deciding anything.',
      'If you don\'t yet know whether you\'ll work for a non-profit or a private group, wait. You can refinance later; you can\'t undo it.',
      'SoFi\'s resident refinance has a small fixed payment during training, and unpaid interest is added to your balance when the residency period ends.',
      'Private loans never qualify for PSLF, so you can price a refinance on those without touching your federal loans.',
    ],
    content: `
${DISCLOSURE}

Short answer first: if you are a doctor or dentist with federal student loans and there is a real chance you will work for a non-profit or public employer, refinancing is usually the wrong first move. It turns federal loans into a private loan, and that permanently ends your eligibility for Public Service Loan Forgiveness (PSLF).

If you are headed for private practice, or the loans in question are already private, it is a different story. Then refinancing is mostly a question of whether a lender will give you a better rate than you have now, and that is worth pricing.

The rest of this guide explains why the decision is harder for physicians and dentists than for most borrowers, what SoFi offers residents, and how to sort yourself into one group or the other. It is general education. I am not a financial advisor and I do not know your loans, so treat this as a map of the decision, not the decision itself.

## Why this decision is different for doctors and dentists

Three things set you apart from the typical borrower.

**The balances are very large.** Medical and dental school debt often runs well into six figures. At that size, a small change in interest rate adds up to real money over the life of the loan — and so does a mistake. The same arithmetic that makes a refinance tempting makes a wrong turn expensive.

**Your income arrives late.** Residency and fellowship pay is modest compared with what follows. For several years you carry a large balance on a trainee's salary, then your income jumps. Any plan has to work in both phases, and a plan that only works on an attending's salary can hurt you badly in year two of residency.

**A lot of you work for employers that qualify for PSLF.** Many hospitals, academic medical centers, public health agencies and community clinics are non-profit or government-run. That puts forgiveness within reach for a large share of physicians and dentists, in a way it is not for most high earners.

Put those together and you can see the problem. The same big balance that makes a lower rate attractive is also what makes forgiveness so valuable. For most borrowers this is a small-stakes either/or. For you it is one of the largest financial decisions of your early career, and it deserves more than a rate comparison.

## What you give up: Public Service Loan Forgiveness

PSLF forgives the remaining balance on your federal Direct Loans after you have made 120 qualifying monthly payments while working full-time for a qualifying employer. The government's own [Public Service Loan Forgiveness page](https://studentaid.gov/manage-loans/forgiveness-cancellation/public-service) has the full rules. The basics:

![Four cards summarising PSLF rules: qualifying employer, full-time hours of at least 30 a week, federal Direct Loans only, and 120 qualifying payments.](/images/guides/sofi-medical-dental-student-loan-refinancing/1-the-four-pslf-requirements.webp "Refinancing with a private lender ends PSLF eligibility for those loans, and it can't be reversed.")

- **Employer:** a U.S. government organization at any level, a 501(c)(3) non-profit, or certain other non-profits that provide public services. What matters is who employs you; your job title does not come into it.
- **Hours:** full-time, which for PSLF means averaging at least 30 hours a week.
- **Loans:** federal Direct Loans only. Private loans never qualify.
- **Payments:** 120 of them under a qualifying plan, which includes the income-driven plans and the 10-year Standard plan. They do not have to be consecutive.

Here is why that matters so much for physicians. If your residency is at a qualifying hospital and you are on an income-driven plan, your payments during training are based on a resident's salary, and each one can still count toward the 120. By the time you are an attending, you may already be several years in. Someone who then stays in non-profit or public employment could have a large balance forgiven — and because the payments along the way were income-based, the forgiven amount can be very large relative to what they actually paid.

Refinance those loans with any private lender and that is over. The new loan is private, the payments you have already made stop counting toward anything, and you cannot convert it back. SoFi says the same thing in its own disclosures: refinancing federal loans means giving up federal benefits, including PSLF and income-driven repayment.

You also lose the federal safety net more broadly: income-driven payments if your income drops, and federal deferment and forbearance options. Private lenders have their own hardship policies, but they are not the same thing, and they are not yours by right.

Two cautions before you count on PSLF:

1. **Check the employer, not the building.** Some physicians work at a non-profit hospital but are employed by a private group that contracts with it. Use the employer search tool on studentaid.gov to confirm that your actual employer qualifies.
2. **The rules have been changing.** Federal repayment plans were overhauled starting in July 2026, with a new Repayment Assistance Plan and older income-driven plans being wound down, and the rules on which employers qualify were revised too. Some of this is still being phased in. Check studentaid.gov or your loan servicer for what applies to your loans today, and do not rely on an article, including this one, for the details.

## The residency years: two very different "low payments"

Residency is where this decision gets made under pressure, because a large balance on a trainee's pay makes every option feel urgent. It helps to see that there are two different low-payment arrangements on the table, and they are not equivalents.

On federal loans, an income-driven plan sets your payment from your resident's income. The payment is low because your income is low, interest keeps accruing on the balance, and — the part that matters — those payments can count toward PSLF. You are buying time and keeping every option open.

SoFi has a refinancing product aimed at medical and dental residents and fellows, separate from its standard student loan refinancing. As of October 2026, SoFi's site describes it this way:

![Flow of SoFi's resident refinance as described in the article: small fixed payment in training, unpaid interest added to principal, then regular payments.](/images/guides/sofi-medical-dental-student-loan-refinancing/2-how-the-resident-refinance-works.webp "The low payment during training can leave you owing more when full payments start than when you refinanced.")

- It is for people who have graduated with an MD, DO, DMD or DDS and are in an approved residency or fellowship program with up to seven years left.
- During the residency period you make a small fixed monthly payment. SoFi's page gives the current amount. There is a cap on how many years that reduced payment lasts.
- That payment may not cover the interest building up each month. SoFi's disclosure says any unpaid interest left at the end of the residency period gets added to your principal. So your balance can be larger when full payments start than it was when you refinanced.
- After the residency period, you move to regular payments over the term you chose.

I am not quoting rates. They change, and what you would be offered depends on your credit and income. Current terms and eligibility are on [SoFi's medical and dental refinancing page](${MEDICAL}) — check there for anything time-sensitive.

The low payment is the appeal, but be clear about what it replaces. The resident refinance makes the most sense for someone who has already ruled out forgiveness and wants a lower rate during training, or who is refinancing private loans that were never eligible for PSLF anyway. If forgiveness is still a live possibility, the federal low payment is doing more work for you than the private one, even at a higher rate.

## A way to sort yourself

This is not advice for your situation, just the general shape of the decision.

![Comparison of waiting to refinance, which costs some interest, against refinancing federal loans too early, which can cost forgiveness.](/images/guides/sofi-medical-dental-student-loan-refinancing/3-unsure-where-youll-work-compare-the-risks.webp "Refinancing can be done later at any point. Undoing it can't be done at all.")

| Your situation | General direction |
| --- | --- |
| Federal loans, working toward PSLF or might be | Keep them federal |
| Federal loans, unsure where you'll work | Wait until you know |
| Federal loans, private practice, stable high income | Worth pricing a refinance |
| Private loans, any employer | Worth pricing a refinance |

The "unsure" row is the one people get wrong. Refinancing can be done later, at any point. Undoing it cannot be done at all. If you are a resident who has not picked between an academic job and a private group, waiting costs you some interest. Refinancing too early could cost you forgiveness on the whole balance. Those two risks are not the same size, and the order in which you resolve them matters: employer first, rate second.

You also do not have to treat your loans as one block. Plenty of borrowers have a mix, and it is reasonable to refinance the private ones while leaving the federal ones alone. That mix is likely to become more common, since new federal borrowing limits for graduate and professional students took effect in July 2026 and may push more medical and dental students toward [private student loans](/guide/sofi-private-student-loans-guide) to cover the gap.

## Mistakes doctors and dentists make with this decision

- **Refinancing during residency because the payment hurts, without checking PSLF first.** The pain is real, but a federal income-driven payment is designed for exactly this phase — and it keeps the forgiveness clock running.
- **Assuming the hospital is the employer.** Your paycheck names your employer, and that name is what PSLF cares about. Physicians employed by private staffing groups inside non-profit hospitals have been caught by this. Verify with the employer search, not the signage.
- **Ignoring capitalization in a resident refinance.** A small payment that does not cover interest means a growing balance. Model what you will owe when full payments start, not just what you will pay during training.
- **Treating all your loans as one block.** Federal and private loans deserve separate decisions. Refinance the private ones if the math works; make the federal call on its own merits.
- **Deciding on today's rules as if they were permanent.** Repayment plans and PSLF details have been revised recently and may be again. Build the decision on the parts that cannot change — a private refinance is forever — and re-check the federal details at decision time.

## If refinancing does fit, how to price it

Once forgiveness is off the table for the loans in question, the comparison is fairly mechanical.

1. Pull your full loan list from studentaid.gov and from your credit report so you know exactly which loans are federal and which are private.
2. Get quotes from more than one lender. Many let you check a rate with a soft credit pull that does not affect your score, but confirm that before you submit anything.
3. Compare the total you would repay over the life of the loan, not the monthly payment. A longer term lowers the payment and raises the total.
4. Read the hardship terms. Ask what happens if you are out of work or your income drops, because you will not have the federal options to fall back on.

Timing matters too. An attending's income will usually qualify for better terms than a resident's, so if you are close to finishing training, a quote now and another after you start your attending job will tell you what waiting is worth. For the general mechanics of comparing refinance offers — fixed versus variable, term length, fees — the [general SoFi refinancing guide](/guide/sofi-student-loan-refinancing-guide) goes through them in more detail.

## Frequently asked questions

### Should doctors refinance student loans or keep PSLF?

Start with the employer question, because it decides most cases. If you work, or plausibly will work, full-time for a government or 501(c)(3) employer, price out the PSLF path first: income-driven payments during training count toward the 120, and the forgiven balance on a medical-sized debt can dwarf any rate saving. If you are firmly headed to private practice with a stable, high income, forgiveness is not on your table and a refinance is a straightforward rate comparison.

### How much can physicians save by refinancing student loans?

There is no honest single number, and you should distrust anyone who offers one. The saving is the rate gap multiplied by a large balance over a long term, which is why it can be substantial — but it has to be compared against the expected value of forgiveness on your actual path. Run both scenarios with your own balance and the quotes you actually get; the [worked example in the general refinancing guide](/guide/sofi-student-loan-refinancing-guide) shows how to do the arithmetic.

### When should a resident refinance medical school loans?

Only once the forgiveness question is settled — you know your employer type, you have checked it in the employer search, and PSLF is genuinely not your path — or when the loans being refinanced are private ones that never qualified anyway. If you are still choosing between an academic job and a private group, the resident refinance will still exist when you know. Your federal options will not survive the wait in the other direction.

### What do doctors lose by refinancing federal loans?

PSLF eligibility, income-driven repayment, federal deferment and forbearance, and federal death and disability discharge — permanently, for every loan refinanced. Payments already made toward the 120 stop counting. That is the whole price of the lower rate, and it is why this decision runs employer-first, rate-second.

### Does this work the same way for dentists?

Broadly, yes. Dental school balances are in the same range, dental residencies and public or academic dentistry can qualify for PSLF the same way, and SoFi's resident refinancing covers DMD and DDS graduates alongside MD and DO. The same order of operations applies: confirm the employer, separate federal from private, then price rates.

## Where to start

Find out whether your employer, or the one you expect to have, qualifies for PSLF. That single answer decides most of this. If it does, keep your federal loans federal and learn the forgiveness rules properly. If it does not, or your loans are private, [see what SoFi would offer you](${MEDICAL}) and compare it against at least one other lender.

*SoFi also runs a referral program on some of its products. I cover how it works in the [referral bonus guide](/guide/sofi-referral-bonus-guide), and the [official rules are here](${RULES}).*
`,
  },

  // ======================= 4. PRIVATE STUDENT LOANS =========================
  {
    id: 'post-sofi-4',
    title: 'SoFi Private Student Loans: When One Makes Sense',
    slug: 'sofi-private-student-loans-guide',
    excerpt: 'Private student loans are for the gap left after grants, scholarships and federal loans — borrowed new, for school you\'re about to pay for. Here\'s how they work, what a cosigner takes on, and how to size the loan.',
    category: 'SoFi Bank',
    tags: ['SoFi', 'Student Loans', 'Private Student Loans', 'College Funding'],
    coverImage: '/images/covers/sofi-private-student-loans-guide.webp',
    author: AUTHOR,
    publishedAt: '2026-08-30',
    updatedAt: '2026-12-01',
    readTimeMinutes: 12,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['SoFi private student loans', 'when should you take a private student loan', 'SoFi private student loans vs federal loans', 'what does a cosigner risk on a private student loan', 'how much can you borrow with SoFi student loans', 'are private student loans worth it for the gap'],
    metaDescription: 'Use federal aid first, then a private loan for the gap. How SoFi\'s loans work, what cosigners take on, and what to compare — read before you borrow.',
    keyTakeaways: [
      'Complete the FAFSA and use grants, scholarships, work-study and federal loans before any private loan.',
      'Borrow the gap — cost of attendance minus aid, federal loans and family contribution — and no more, one year at a time.',
      'A cosigner is legally responsible for the full loan; cosigner release has to be applied for and isn\'t guaranteed.',
      'Paying at least the interest during school keeps the balance from growing while you study.',
      'Compare the same term, rate type and in-school payment option across lenders, and check SoFi\'s page for current terms.',
    ],
    content: `
${DISCLOSURE}

Short answer first: a private student loan is a reasonable way to cover the last part of a college bill. It is a poor way to cover the first part. Before you apply for one from SoFi or anyone else, complete the FAFSA and use up grants, scholarships, work-study and federal student loans. Then borrow privately only for whatever gap is left.

One distinction before anything else, because the two get confused constantly: this guide is about borrowing new money for school you are about to pay for. If you already have loans and want to replace them with a new one, that is refinancing — a different decision with different stakes, especially for federal loans — and I cover it in the [student loan refinancing guide](/guide/sofi-student-loan-refinancing-guide).

The order I am recommending is not just my opinion. The Consumer Financial Protection Bureau says federal loans [almost always cost less and are easier to repay](https://www.consumerfinance.gov/paying-for-college/choose-a-student-loan/), and it recommends looking at private loans only after federal options run out.

This guide is education, not personal financial advice. I will not quote rates, because they change and depend on your credit. Check SoFi's site for current terms on anything you are actually considering.

## Why federal aid comes first

The FAFSA is the application for federal grants, work-study and federal loans, and many states and colleges use it for their own aid too. Fill it out even if you expect to get little. Skipping it means skipping money you may not have to repay — the only truly free money in the process.

![Order for covering college costs: complete the FAFSA, use grants and scholarships, take federal loans, try other options, then borrow privately for the gap.](/images/guides/sofi-private-student-loans-guide/1-paying-for-college-in-the-right-order.webp "A private loan is a reasonable way to cover the last part of the bill, not the first.")

Federal loans come before private ones for a few concrete reasons:

- Most federal loans for students do not depend on your credit history and do not need a cosigner.
- The interest rate is fixed for the life of the loan.
- On subsidized loans, the government pays the interest while you are in school.
- Federal loans come with income-based repayment, deferment and forbearance, and forgiveness programs such as Public Service Loan Forgiveness. Private loans generally do not.

If your aid offer falls short, there are still steps to try before a private loan: more scholarship applications, asking the financial aid office to review your offer if your family's finances have changed, a tuition payment plan, and part-time work. An appeal sounds unlikely to work right up until it does — schools have discretion for changed circumstances.

One caution for this year. Federal loan rules changed for loans made on or after July 1, 2026. Grad PLUS loans are closed to new borrowers, Parent PLUS loans now have borrowing caps, graduate and professional limits were reset, and new loans get a different set of repayment plans. Some students who borrowed before that date can keep the old limits for a while. The details are still being rolled out, so check [studentaid.gov](https://studentaid.gov/) or your school's aid office for the limits that apply to you. Tighter federal limits mean more families, especially grad students and parents, will end up with a gap to fill.

## How a private student loan is different

A private student loan comes from a bank or lender instead of the government, and the lender decides who qualifies and at what price.

| | Federal loan | Private loan |
| --- | --- | --- |
| Approval | Mostly not credit-based | Based on credit and income |
| Cosigner | Usually not needed | Often needed |
| Rate | Fixed | Fixed or variable |
| Hardship help | Set by law | Up to the lender |
| Forgiveness | Federal programs exist | No federal forgiveness |

The last two rows matter most. If you lose a job or earn less than you planned, a federal loan gives you rights. With a private loan you are relying on whatever relief the lender chooses to offer. That does not make private loans bad — it makes the lender's terms part of what you are buying, and worth reading before you sign rather than after you need them.

## What a cosigner is agreeing to

Most undergraduates do not have the credit history or income to qualify alone, so a parent or other adult cosigns. A cosigner with good credit can also mean a lower rate, which is why families do it.

Parents should be clear about what that signature means. A cosigner is legally responsible for the whole loan if the student does not pay. It is not a character reference; it is a promise to pay. The loan shows up on the cosigner's credit report, a late payment can hurt both people's credit scores, and it can affect the cosigner's ability to borrow for a house or car while it is outstanding.

Some lenders offer cosigner release, which removes the cosigner after the student has made a set number of on-time payments and qualifies alone. It is never automatic. SoFi's site says a borrower can apply for release after 24 consecutive on-time payments of full principal and interest, and still has to pass a credit review. Going by that wording, interest-only or partial payments made during school would not count. Plan as if the cosigner will be on the loan until it is paid off, and treat a release, if it comes, as a bonus.

Have the awkward conversation before anyone signs: what happens if the student cannot pay for six months? Families who have said the answer out loud beforehand handle it far better than families improvising during a crisis.

## Fixed or variable rate

A fixed rate stays the same for the life of the loan, so the payment is predictable. A variable rate is tied to a market index and can rise or fall, which means your payment can too.

![Comparison of fixed and variable private student loan rates: fixed stays the same, variable follows a market index and can rise or fall.](/images/guides/sofi-private-student-loans-guide/2-fixed-or-variable-rate.webp "For a loan carried ten years or more, lean fixed unless you expect to pay it off quickly.")

Variable rates often start lower, which is the temptation. For a loan you will carry for ten years or more, I would lean fixed unless you expect to pay it off quickly. If you do consider a variable rate, check whether the loan disclosure sets a maximum rate, and work out what the payment would be at that maximum. If that number would break the budget, the low starting rate is not a bargain; it is a bet.

## Paying while you're in school

Private lenders usually let you choose how much to pay during school. SoFi lists four options:

- **Deferred:** no payments until six months after you leave school.
- **Partial:** a small fixed payment each month during school.
- **Interest-only:** you pay the interest each month during school.
- **Immediate:** full principal and interest payments from the start.

Interest builds from the day the money is sent to your school, whichever option you pick. With deferred payments, four years of unpaid interest gets added to what you owe, so you finish school owing more than you borrowed. Paying at least the interest during school keeps the balance from growing, and it builds the payment habit while the amounts are small. If the budget allows only a small monthly payment, that still helps. The worst option is the one where nobody looks at the balance for four years.

## How much to borrow: the gap, and only the gap

Start with the school's cost of attendance, subtract every grant, scholarship and federal loan, and subtract what the family can pay from income and savings. What is left is the gap. Borrow that and no more.

![Flow for sizing a private student loan: start with cost of attendance, subtract aid and federal loans, subtract family contribution, borrow only the gap.](/images/guides/sofi-private-student-loans-guide/3-work-out-your-gap.webp "Borrow the gap and no more, and confirm there's no prepayment penalty before you sign.")

Example, not a promise — just the shape of the calculation: a school with a $30,000 cost of attendance, $9,000 in grants and scholarships, $5,500 in federal loans and $3,500 the family can pay from income leaves a $12,000 gap. That $12,000 is the private loan. Not the $30,000, not a round $15,000 "to be safe." Every extra thousand borrowed is a thousand plus years of interest for expenses that aid and income already covered.

A rough check many advisers use is to keep total student debt below what you expect to earn in your first year after school. It is a rule of thumb and will not fit every career, but if your number is far above it, look hard at cheaper options first — a less expensive school, a year of community college credits, more work during school.

You can also shrink the loan later by paying extra when you have it. Confirm in the loan disclosure that there is no prepayment penalty before you sign.

## Mistakes families make with private loans

- **Skipping or rushing the FAFSA.** Every year families borrow privately for costs that grants or federal loans would have covered more cheaply. The form is tedious. Fill it out anyway.
- **Borrowing the headline cost instead of the gap.** The cost of attendance is a ceiling schools publish, not your bill. Do the subtraction above, per year, and borrow per year — you can borrow next year for next year.
- **Assuming cosigner release is automatic.** It is an application, with conditions, that can be declined. See the cosigner section above.
- **Choosing variable for the lower first payment without checking the cap.** Ten years is a long time to be exposed to a rate you do not control.
- **Comparing lenders on the advertised rate.** The rate you are offered is the only one that exists for you. Check your own rate at two or three lenders — most checks are soft pulls — before deciding anyone is cheapest.
- **Deferring everything and never looking at the balance.** Interest during school is real money. Even the interest-only option changes the graduation-day number a lot.

## What to compare between lenders

Compare at least two or three lenders. Most, including SoFi, let you check an estimated rate with a soft credit pull that does not affect your score. The full application is a hard pull. The CFPB suggests doing your applications within about two weeks to limit the effect on your credit.

Look at these:

- **APR for the same loan.** Compare the same term, rate type and in-school payment option at each lender.
- **Fees.** Check for origination, late and prepayment charges.
- **Total cost.** A longer term lowers the payment and raises the total interest.
- **Cosigner release rules.** How many payments, and what the borrower has to show.
- **Hardship options.** How long payments can pause, and whether interest keeps building.
- **Death or disability.** Whether the loan is cancelled or the cosigner still owes it.

## What SoFi offers

Here is what I could confirm on SoFi's own pages when I checked. Terms change, so read the current version before you apply.

- Loans for undergraduates, graduate students (including law, MBA and health professions) and parents.
- Fixed and variable rates, with several repayment terms.
- The student generally has to be enrolled at least half-time in a degree program at a school SoFi works with.
- Your school certifies the loan amount, so you may receive less than you asked for.
- An interest rate discount for autopay.

**[See current rates and terms on SoFi's private student loan page](${PRIVATE})**

A lender with no fees is not automatically the cheapest. The rate you are offered decides most of the cost, and that depends on your credit or your cosigner's.

## Frequently asked questions

### When should you take a private student loan?

After the FAFSA, after grants and scholarships, after federal loans, and after the cheaper gap-fillers — an aid appeal, a payment plan, part-time work. What remains after all of that is the legitimate job of a private loan. If you find yourself starting with the private loan and working backwards, the order is wrong.

### SoFi private student loans vs federal loans — what is the real difference?

Federal loans are mostly not credit-based, carry a fixed rate, and come with legal protections: income-driven repayment, deferment and forbearance, forgiveness programs, and discharge if the borrower dies or is permanently disabled. Private loans are credit-based, often need a cosigner, may be variable-rate, and offer only the hardship help the lender chooses to give. That is why federal comes first in the borrowing order.

### What does a cosigner risk on a private student loan?

Everything the borrower risks, plus some. The cosigner is legally liable for the full loan if the student does not pay, the loan sits on the cosigner's credit report, missed payments damage the cosigner's credit too, and the debt can affect the cosigner's own borrowing. Release is possible with some lenders after a run of on-time full payments and a credit review — SoFi's stated version is 24 consecutive on-time payments — but it is never guaranteed.

### How much can you borrow with SoFi student loans?

Your school certifies the amount against its cost of attendance and your other aid, so you may receive less than you request. Borrow the gap from the calculation above, not the maximum available, and check SoFi's page for the current program limits and terms.

### Are private student loans worth it for the gap?

For a genuine gap at a school whose cost you have stress-tested against likely earnings, yes — that is the job they exist for. They are not worth it as a substitute for aid you did not apply for, or to make an unaffordable school feel affordable — the loan only changes when you pay, with interest added.

## Next step

Finish the FAFSA, read your aid offer, and work out your gap with the subtraction above. If there is still one, compare a few lenders on the points in this guide. You can [check what SoFi would offer](${PRIVATE}) as one of them. And when graduation eventually comes, the [refinancing guide](/guide/sofi-student-loan-refinancing-guide) explains how these loans can be replaced later — and why that move is very different for federal loans. Doctors and dentists have a few extra things to weigh, covered in the guide to [refinancing medical and dental school debt](/guide/sofi-medical-dental-student-loan-refinancing).

*SoFi also runs a referral program for some of its products. Here is [how the SoFi referral bonus works](/guide/sofi-referral-bonus-guide), and the [official rules](${RULES}).*
`,
  },

  // ===================== 5. REFERRAL / MONEY BONUS ==========================
  {
    id: 'post-sofi-5',
    title: 'SoFi Referral Bonus: How Much, Who Gets Paid & When',
    slug: 'sofi-referral-bonus-guide',
    excerpt: 'SoFi\'s referral offer pays a new Checking and Savings customer and the member who referred them — and the referrer gets more. Here\'s who gets what, what you have to do, and why bonuses fail to pay.',
    category: 'SoFi Bank',
    tags: ['SoFi', 'Referral Bonus', 'Bank Bonus', 'Personal Finance'],
    coverImage: '/images/covers/sofi-referral-bonus-guide.webp',
    author: AUTHOR,
    publishedAt: '2026-08-30',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Beginner',
    featured: true,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['SoFi referral bonus', 'how much is the SoFi referral bonus', 'how does the SoFi refer a friend bonus work', 'why did my SoFi referral bonus not pay', 'when does SoFi pay the referral bonus', 'is the SoFi referral bonus taxed'],
    metaDescription: 'What the bonus pays you and the new customer, the deposit and timing rules, and why bonuses fail to pay. Check the rules before you share your link.',
    keyTakeaways: [
      'Open the account through a referral link as your first SoFi product, or the bonus won\'t apply — it can\'t be connected afterwards.',
      'In the most recent rules I checked, the new customer\'s $25 required $50 or more in deposits started within 25 days; no direct deposit was needed.',
      'The referrer earns more than the new customer, and the extra SoFi Plus bonus requires a paid subscription — do that math first.',
      'Bonuses were credited within seven business days of validation and no later than 74 days after you qualify, under the terms I checked.',
      'Bonuses are miscellaneous income and may be reported on Form 1099-MISC. SoFi changes amounts between promotion periods, so read the current rules.',
    ],
    content: `
${DISCLOSURE}

Short answer first: SoFi's bank referral program pays both sides. A new customer opens a SoFi Checking and Savings account through an existing member's referral link, deposits a small amount within a few weeks, and each of them gets a cash bonus. The new customer's bonus is the smaller one. The member who referred them gets more.

That includes me. If you open an account through a link on this page, SoFi pays me a referral bonus and pays you the welcome bonus. Nothing here changes what you qualify for, and SoFi decides who gets paid. I would rather say that plainly up front than have you wonder later — and as you will see, the gap between what the referrer earns and what the new customer earns is exactly why referral pages usually talk up the headline number and mumble the rest. I will try not to mumble.

## How it works, step by step

1. **A member shares their referral link.** The link is what connects the new account to the referrer. No link, no bonus for either side — this is the step everything else hangs on.
2. **The new customer opens SoFi Checking and Savings through that link.** It has to be their first SoFi product; more on that below.
3. **They deposit $50 or more within 25 days of opening.** Deposits can add up to the $50; a direct deposit is not required for this part.
4. **SoFi validates and pays both bonuses.** The new customer gets theirs, the referrer gets theirs, on the timing described below.

![Flow of the SoFi bank referral: a member shares a link, a new customer opens an account and makes a small deposit, then both get a bonus.](/images/guides/sofi-referral-bonus-guide/1-how-a-sofi-referral-pays-both-sides.webp "The new customer's bonus is the smaller one; the member who referred them gets more.")

That is the whole machine. Everything else in this guide is the fine print that decides whether the machine actually pays you — and the fine print is where referral bonuses are won and lost, so it is worth ten minutes.

## Who gets what

The amounts below are from SoFi's [official rules](${RULES}) for the Checking and Savings referral offer when I last checked them, during the October 2026 promotion period. SoFi runs this offer in short periods and can change the amounts, the deposit requirement and the deadlines from one period to the next. Treat these figures as the shape of the offer, and read the rules on the day you sign up for the numbers that will actually apply to you.

| Who | Bonus | What triggers it |
| --- | --- | --- |
| New customer | $25 | Opens through a referral link and deposits $50 or more within 25 days |
| New customer, extra | $25 | Also subscribes to SoFi Plus within 25 days |
| Referrer | $75 or $100 | The new customer qualifies for their $25 |
| Referrer, extra | $25 | The new customer subscribes to SoFi Plus |

The referrer got the higher $100 figure if they were a SoFi Plus member, received a qualifying direct deposit, or had put $5,000 or more into their account within a 31-day period. Otherwise it was $75. That is where SoFi's "up to $125" headline comes from: it is the most the referrer can earn per referral. The most a new customer could get from the referral offer was $50. When you see this offer advertised, it is usually the referrer's maximum doing the talking — now you know how to read it.

Two more structural rules from the same terms: each new customer can receive the referral bonus only once, and the referrer's earnings are capped at $10,000 per year across all of SoFi's referral and direct deposit bonuses combined.

## What the new customer has to do

1. Open the account through a referral link. Signing up directly on SoFi's site does not connect you to a referrer, and it cannot be fixed afterwards.
2. Make it your first SoFi product. The offer is for people who are new to SoFi, so if you already have a SoFi loan, Invest account or credit card, you are not eligible.
3. Deposit $50 or more in total, started within 25 calendar days of opening.

A direct deposit is not required for the new customer's $25. Any deposits adding up to $50 counted. Do not let anyone tell you that you need to move your paycheck to earn the basic bonus — you do not, under these terms. Check the current rules to confirm that has not changed.

[Open a SoFi Checking and Savings account with my referral link](${MONEY})

## Is the SoFi Plus bonus worth it?

SoFi Plus is a paid monthly subscription, and the extra $25 requires subscribing within the same 25-day window. Do the small, unglamorous math before you tap subscribe: check the current monthly price, and ask how many months of fees it takes to eat the $25. If the answer is two or three months, the bonus only wins if you genuinely want what the subscription includes — or if you are the kind of person who reliably cancels things, on time, every time. Signing up purely for the $25 and forgetting to cancel is the easy way to lose money on a bonus, and it is how a lot of "free money" quietly becomes a subscription you did not want.

My honest rule: take the Plus extra only if you would pay for Plus anyway. The basic $25 asks nothing of you but a $50 deposit. Keep it that clean.

## How long the bonus takes

Under the terms I checked, a bonus is credited to your SoFi Checking account within seven business days after the qualifying steps are completed and validated, and no later than 74 days after you complete them. In practice that means you may wait a while before it is worth contacting support — "not yet" and "never" look identical for the first few weeks.

Two habits will save you grief. Keep a note of the date you opened the account and the date of your deposit, with a screenshot of the offer terms as they stood that day. And count your 25 days from the opening date, not from when you got around to depositing. If the bonus has not arrived by the outer limit in the current rules, contact SoFi with those dates in hand; a support conversation with dates goes very differently from one without.

## Why a bonus doesn't pay out

Nearly every missed bonus traces back to one of these:

![Common reasons a SoFi referral bonus doesn't pay: no referral link, an existing SoFi product, a late or small deposit, or referrer account issues.](/images/guides/sofi-referral-bonus-guide/2-why-a-referral-bonus-gets-missed.webp "Nearly every missed bonus traces back to one of these, so check them before you sign up.")

- The account was not opened through a referral link.
- The new customer already had another SoFi product.
- The deposits came to less than $50, or started after the 25 days.
- The account was opened after the promotion period ended.
- The referrer's own Checking and Savings account was closed or not in good standing when the bonus was due.
- The referrer hit SoFi's yearly cap, which was $10,000 across all its referral and direct deposit bonuses.

Read that list again as a pre-flight checklist before you sign up, because every item on it is knowable in advance. The saddest version of this story — and the most common — is someone who did everything right except open the account in the wrong tab.

## Are SoFi referral bonuses taxable?

Yes, treat them as income. SoFi's terms describe the bonuses as miscellaneous income that may be reported to the IRS on Form 1099-MISC, and say you are responsible for any tax owed. Whether SoFi sends you a form depends on how much you received in the year, but the income is reportable either way. If you refer a lot of people, keep your own running total rather than reconstructing it in April, and ask a tax professional how to report it if the number gets large. This is general information, not tax advice — but "the bank bonus was taxable" is a surprise nobody enjoys.

## Should you open an account just for the bonus?

I would not. $25 is a fair thank-you for opening an account you already wanted, and a poor reason to add one you will never use. Compare the account itself first: its fees, the interest it pays, and whether you would actually move your banking there. Check SoFi's site for the current version of all three, because they change and they matter more than the bonus does. SoFi has also run a separate direct deposit bonus for new accounts, so check its site to see whether that offer or the referral offer fits you better, and whether you can get both.

![Decision on opening a SoFi account for a referral bonus: open it only if you'd use the account anyway, otherwise skip it.](/images/guides/sofi-referral-bonus-guide/3-open-an-account-for-the-bonus.webp "Judge the account itself first; the bonus is a thank-you, not a reason.")

Once you have an account you will get your own link to share. If you post it anywhere public, say plainly that you get paid when people use it — that is what the [FTC's disclosure rules](/guide/affiliate-disclosure-ftc-compliance-guide) require of anyone sharing a referral link, and it costs you nothing but a sentence. Friends forgive a disclosed referral. They do not forgive finding out later.

## Frequently asked questions

### How much is the SoFi referral bonus?

In the most recent official rules I checked, the new customer got $25 for opening through a referral link and depositing $50 or more within 25 days, with an extra $25 for subscribing to SoFi Plus in the same window. The referrer got $75 or $100, plus $25 if the new customer subscribed to Plus. SoFi changes these amounts between promotion periods, so the [current official rules](${RULES}) are the only version that counts.

### How does the SoFi refer a friend bonus work?

The member shares a personal link; a brand-new SoFi customer opens Checking and Savings through it and deposits at least $50 within 25 days; SoFi validates the steps and pays both sides. The link and the first-product rule are the parts people get wrong — the account cannot be connected to a referrer after the fact.

### Why did my SoFi referral bonus not pay?

Work down the failure list above: no referral link at opening, an existing SoFi product, deposits under $50 or started after day 25, an account opened outside the promotion period, or a problem on the referrer's side such as a closed account or the yearly cap. Then compare the dates in your notes against the outer payment deadline in the rules before contacting support.

### When does SoFi pay the referral bonus?

Under the terms I checked: within seven business days after the qualifying steps are completed and validated, and no later than 74 days after you complete them. Expect it to land somewhere in that window rather than instantly, and judge "missing" only once the outer date in the current rules has passed.

### Is the SoFi referral bonus taxed?

Yes. SoFi's terms call the bonuses miscellaneous income that may be reported on Form 1099-MISC, and you owe any tax on them whether or not a form arrives. Keep your own total if you refer people regularly.

## Other SoFi products have their own referral terms

The amounts above apply to Checking and Savings only. SoFi lists its other products, loans included, separately in its referral program, each with its own terms, and a loan is a much bigger decision than a bank account. A bonus should never be the reason you borrow — if that is what you came for, start with my guides to [deciding whether a SoFi personal loan fits](/guide/sofi-personal-loans-guide) and [what you give up by refinancing federal student loans](/guide/sofi-student-loan-refinancing-guide), and let the bonus be an afterthought.

For the bank bonus itself, the whole play is three steps: read the [current official rules](${RULES}), [open the account through a referral link](${MONEY}), and make your $50 deposit well inside the 25 days — not on day 24, in case anything needs a second attempt.
`,
  },
];
