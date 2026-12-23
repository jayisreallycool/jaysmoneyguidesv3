import { BlogPost } from '../types';

export const BLOGGING_POSTS: BlogPost[] = [
  {
    id: 'post-blog-1',
    title: 'How to Start a Blog in 2026: A Step-by-Step Guide to Making Money',
    slug: 'how-to-start-a-blog-that-makes-money',
    excerpt: 'The steps in order: pick a topic with buyers, set up on a domain you own, publish your first 15 articles, and know what traffic and income realistically look like.',
    category: 'Blogging',
    tags: ['Blogging', 'Content Strategy', 'SEO Fundamentals', 'Blog Monetization'],
    coverImage: '/images/covers/how-to-start-a-blog-that-makes-money.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-25',
    updatedAt: '2026-12-06',
    readTimeMinutes: 12,
    difficulty: 'Beginner',
    featured: true,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to start a blog', 'how to start a blog in 2026', 'how to start a blog that makes money', 'how to start a blog for beginners step by step', 'how much does it cost to start a blog', 'what should your first blog posts be', 'how long until a blog makes money', 'best platform to start a money-making blog'],
    metaDescription: 'How to start a blog in 2026, step by step: pick a topic with buyers, set up your domain, write your first 15 articles, and set honest year-one expectations.',
    keyTakeaways: [
      'Pick a narrow topic you can list 20 article ideas for, in an area where readers already spend money.',
      'Self-hosted WordPress suits ads and affiliate income; Ghost or Substack suit charging readers directly.',
      'Buy your own domain on any platform, and read the renewal price before paying for hosting.',
      'Publish 10 to 15 articles on one narrow topic, each answering one specific search question.',
      'Expect traffic to take months and income longer; the quiet first months are normal, not a verdict.',
    ],
    content: `
Short answer first: pick a narrow topic where readers already spend money, put the blog on a platform you can run without help, on a domain you own, then publish 10 to 15 articles that each answer one specific question. Keep publishing while search engines catch up — that part takes months, not days — and add ways to earn once people are actually reading.

Starting a blog takes an afternoon. Starting one that earns money takes much longer, and most of that time goes into writing, not setup. Most new blogs earn little or nothing for many months, and plenty never earn much at all. Some links here are affiliate links — if you buy through them I may earn a commission at no extra cost to you.

The steps are in the order I would do them, with links to the deeper guides on this site for each one.

## Step 1: Pick a topic you can sustain and that has buyers

A good blog topic passes two tests.

The first is whether you can keep writing about it. Try listing 20 specific article ideas in ten minutes. If you stall at six, the topic is too thin or you do not know it well enough yet. You do not need credentials, but you do need real knowledge from work, practice or serious research, because readers can tell when a post is just a summary of other posts.

The second test is whether anyone spends money around the topic. Look for products people compare before buying, software or services with affiliate programs, and problems people already pay to solve. "Productivity" is too broad to say anything useful about. "Budget home espresso" has gear, accessories, beans and repairs, plus a clear set of readers who are about to buy something.

Narrow beats broad for a new site. You can widen later, and a tight topic tells you what to write next. If you want a quick way to test demand before committing months to a topic, the guide to [validating an idea before you build it](/guide/validate-a-business-idea) walks through three cheap tests.

## Step 2: Choose a platform

There are four realistic options. The differences that matter are who handles the technical upkeep and how freely you can earn money.

![Decision chart matching blog goals to platforms: self-hosted WordPress for ads and affiliates, Ghost or Substack for paid readers, a free option to test.](/images/guides/how-to-start-a-blog-that-makes-money/1-which-blog-platform-fits-your-goal.webp "Pick by who handles the upkeep and how freely you can earn, not by features.")

| Platform | Best for | Main trade-off |
| --- | --- | --- |
| Self-hosted WordPress | Blogs meant to earn from ads and affiliate links | You handle updates, backups and security |
| WordPress.com | Wanting WordPress without running a server | Features depend on which plan you pay for |
| Ghost | Writing plus paid memberships | Fewer themes and add-ons; paid hosting |
| Substack | Newsletter-first writing | Little control over design, search setup or ads |

**Self-hosted WordPress** is the free, open-source WordPress software installed on hosting you rent. It has the biggest library of themes and plugins and no restrictions on how you monetize. The cost is maintenance: updates, backups and security are your job, and a site loaded with plugins gets slow.

**WordPress.com** is the hosted version run by Automattic. It has a free plan, but free sites show WordPress.com ads to your visitors, and things like plugins and earning from ads depend on the plan. Plan features change over time, so read the [current WordPress.com plan comparison](https://wordpress.com/pricing/) before you pay.

**Ghost** is open-source publishing software with memberships and newsletters built in. You can self-host it or pay for Ghost(Pro), which has a free trial but no free plan. Ghost says it takes no cut of your subscription revenue beyond payment processor fees. Check the plan details, since the lowest tier limits which themes you can use.

**Substack** is free to publish on, and [Substack keeps 10% of paid subscription revenue](https://support.substack.com/hc/en-us/articles/360037607131-How-much-does-Substack-cost) on top of payment processing fees. It is the fastest way to start writing, but it is built around email subscriptions. You get limited control over layout and on-page SEO, and it is not designed for display ads.

My recommendation by situation:

- If the goal is search traffic with ads and affiliate income, use self-hosted WordPress.
- If you want that but do not want to manage a server, use a paid WordPress.com plan that includes the features you need.
- If you plan to charge readers directly, use Ghost, or Substack if you want zero setup.
- If you only want to find out whether you like writing, start on a free option and move later. Just know that moving a site is real work.

For a longer look at the trade-offs, see the [WordPress vs Ghost vs Next.js comparison](/guide/wordpress-vs-ghost-vs-nextjs).

## Step 3: Get a domain and hosting

Buy your own domain whichever platform you choose. It is the one part of the blog you can take with you if you switch platforms. Keep the name short, easy to spell, and broad enough that it still fits if your topic shifts a little.

Prices vary by registrar and change often, so treat these as rough ranges rather than quotes. A .com domain usually sits in the low tens of dollars per year. Check the renewal price before you buy, since first-year discounts are common, and check whether WHOIS privacy is included or costs extra.

Hosting only applies if you self-host. Shared hosting from companies such as Bluehost, SiteGround or DreamHost is typically advertised at a few dollars a month for the first term, then renews at a noticeably higher rate. The discounted price often requires paying a year or more upfront. Read the renewal price, the refund window, and whether backups and an SSL certificate are included.

Example, not a promise: a typical first year on self-hosted WordPress might look like this.

| Item | Typical first-year cost | Notes |
| --- | --- | --- |
| Domain (.com) | Low tens of dollars | Renewal is often higher than year one |
| Basic shared hosting | A few dollars a month on the first term | Renewal rate is the real price |
| Theme and plugins | Zero to start | Free options are fine in year one |
| Email tool | Zero to start | Free tiers cover a small new list |


## Step 4: Set up the few pages and settings that matter

You can lose weeks to theme tweaking. This is the list worth finishing before your first article:

![Checklist of blog setup essentials: About and Contact pages, privacy policy, affiliate disclosure, HTTPS, readable theme, Search Console, email signup.](/images/guides/how-to-start-a-blog-that-makes-money/2-finish-these-before-your-first-article.webp "Skip logo design, custom fonts and plugin shopping for now.")

- An About page that says who writes the blog and why a reader should trust it.
- A Contact page or a visible email address.
- A privacy policy. You will need one before using analytics, ads or an email signup form.
- An affiliate disclosure, if you will use affiliate links. The FTC expects it to be clear and close to the recommendation. This site's guide to [writing an affiliate disclosure](/guide/affiliate-disclosure-ftc-compliance-guide) shows how.
- HTTPS turned on, and clean URLs that use the post name instead of dates or ID numbers.
- A light, readable theme. Good defaults matter more than features, and the guide to [blog layout and readability](/guide/blog-layout-ux-reader-retention) covers the choices that decide whether people stay.
- Google Search Console, with your sitemap submitted. It shows which searches bring people to your site, which ordinary analytics does not.
- A basic analytics tool and an email signup form. Early traffic will be tiny, but subscribers you collect now are an audience you can reach without depending on search.

Skip logo design, custom fonts and plugin shopping for now.

## Step 5: Write your first 10 to 15 articles around one narrow topic

A new site with three posts on three unrelated subjects gives readers and search engines nothing to go on. Ten to fifteen articles covering one narrow topic from different angles does. Each article should answer one specific question someone types into a search box.

For the espresso example, that could be how to dial in a grinder, why shots taste sour, which machines suit a small kitchen, and how often to descale. Specific, lower-competition questions are where a new site has a chance. Broad terms like "best espresso machine" are held by large publishers with testing labs. The guide to [finding low-competition keywords](/guide/low-competition-keyword-research) explains how to find questions a new site can actually win.

For each article:

1. Answer the question in the first few lines.
2. Add detail a reader cannot get from a generic summary: exact steps, measurements, what goes wrong and how to fix it.
3. Use plain headings so someone scanning can find their section.
4. Link to your related articles wherever a reader would want the next step.

Set a pace you can hold alongside the rest of your life. One solid article a week, or every two weeks, kept up for a year will get you further than a month of daily posts followed by silence. If writing itself is the bottleneck, the process in [how to write blog posts faster](/guide/write-blog-posts-faster) is the one I use.

## How traffic actually arrives

Slowly. Google's own [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) says some changes take effect in hours and others take several months, and that there is no guarantee any site gets indexed at all. A brand-new domain has no history, so expect the first few months to look almost empty.

Search is still the main source for most blogs because it keeps sending readers to old articles. You do not need advanced tactics at this stage. Descriptive titles, one clear topic per page, fast loading and internal links cover most of it, and the [practical SEO checklist](/guide/seo-checklist) goes through each of those.

While you wait, you can bring in early readers yourself. Answer questions in communities where your readers already are, and link to your article only when it is genuinely the best answer. Share new posts with your email list. Pinterest and YouTube suit some topics well. None of this replaces search, but it gets real people reading while your pages age.

Do not judge the blog in month two against sites that have been publishing for five years.

## How blogs earn money

There are four main ways, and most blogs that last use more than one.

![Four blog income methods: display ads, affiliate links, your own products such as ebooks or courses, and services like freelancing or coaching.](/images/guides/how-to-start-a-blog-that-makes-money/3-four-ways-a-blog-earns.webp "Most blogs that last use more than one, and results vary widely.")

**Display ads** pay per visit, and the amount per visitor is small, so they only add up with a lot of traffic. Google AdSense does not list a minimum traffic number in its [eligibility requirements](https://support.google.com/adsense/answer/9724), though it does require original content and policy compliance. Some other ad networks set their own traffic minimums.

**Affiliate links** pay a commission when a reader buys through your link. They work best on articles that help with a buying decision, such as comparisons and reviews, and they can earn on modest traffic if the readers are close to purchasing.

**Your own products**, such as ebooks, templates or courses, keep more of each sale but take time to make and need readers who already trust you.

**Services**, such as freelance work, consulting or coaching, are often the first income a blog produces, because a handful of the right readers is enough.

How much any of these earns depends on your topic, your traffic and how well you execute, and results vary widely. The [comparison of ads, affiliate marketing and digital products](/guide/blog-monetization-model-comparison) goes through which model fits which kind of blog.

For the products row above, an ebook is usually the fastest first product a blogger can finish. When the draft is written, Sqribble formats it into a clean, professional ebook ready to list for sale — it does the layout, not the writing. [See how Sqribble works](/go/blog-sqribble) if an ebook is the product you are closest to shipping.


## Mistakes that quietly kill new blogs

I see the same four, over and over:

- **Buying tools before publishing.** A premium theme, three SEO plugins and a course, all before article one exists. Tools amplify a publishing habit; they cannot substitute for one.
- **Picking a topic for the money alone.** You will write about this on tired evenings for a year. A topic you mildly enjoy beats a "profitable" one you dread by month three.
- **Redesigning instead of writing.** The third homepage redesign feels like progress and is not. Readers arrive from search to individual articles; most never see your homepage.
- **Quitting during the quiet months.** The first stretch of near-zero traffic is normal, not a verdict. Blogs usually fail by abandonment, not by competition. The doubt that shows up in that stretch is its own problem — [what actually helps with imposter syndrome as a new creator](/guide/overcome-imposter-syndrome-creators) covers it honestly.

## Frequently asked questions

### How much does it cost to start a blog?

On a free platform, nothing except the domain. For self-hosted WordPress, expect a domain plus a basic hosting plan — a modest yearly total at introductory prices, and more once those prices renew. Paid themes, plugins and tools are optional in year one.

### How long until a blog makes money?

For most new blogs, think in months before the first small earnings, and longer before anything meaningful. Search engines need time to trust a new domain, and affiliate programs pay out only after you pass their thresholds. Anyone promising income in the first few weeks is selling something.

### What should your first blog posts be?

Ten to fifteen articles on one narrow topic, each answering a specific question a buyer or learner would type into Google. Start with the questions you can answer best from your own experience, and save the big competitive topics for when the site has some history.

### Which platform is best for a beginner?

If the goal is ads and affiliate income from search traffic, self-hosted WordPress. If you want readers to pay you directly, Ghost or Substack. If you are only testing whether you enjoy writing, a free option is fine — just buy your own domain so you can move later.

### Do I need an email list from the start?

Yes, even a tiny one. It costs nothing to add a signup form, and subscribers are the one audience no search update can take away. You can worry about what to send them later; collecting them cannot be done retroactively.

## Your first week

Do not try to finish everything. This week: choose the topic using the 20-idea test, buy the domain, set up the pages in Step 4, and write down your first 15 article ideas with dates next to them. A [content calendar built from your keyword list](/guide/annual-blog-content-calendar-guide) turns that list into a schedule you can keep, and the guide to [whether affiliate marketing is worth it](/guide/is-affiliate-marketing-worth-it) is worth a read before you build the whole plan around affiliate income. Then write article one.

Two honest shortcuts before you start. If you want a structured beginner route instead of assembling one from articles, [the Click Wealth System quick-start walkthrough](/funnel/click-wealth-system) lays out the training, the price, and who it is not for. And the step-by-step version of this whole setup — niche, site, first income — is the free Affiliate Marketing for Beginners playbook in [The Guide Vault](https://the-guide-vault.vercel.app).
`
  },
  {
    id: 'post-blog-2',
    title: 'How to Write Blog Posts Faster Without Making Them Worse',
    slug: 'write-blog-posts-faster',
    excerpt: 'Slow writing comes from deciding, drafting and polishing all at once. Here is a five-step process, an outline template, a timed example and a pre-publish checklist.',
    category: 'Blogging',
    tags: ['Content Writing', 'Writing Process', 'Productivity', 'Blogging System'],
    coverImage: '/images/covers/write-blog-posts-faster.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-26',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Intermediate',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to write blog posts faster', 'how long should it take to write a blog post', 'how to write a blog post in half the time', 'how to outline a blog post quickly', 'how to stop editing while you draft', 'writing process for one-person blogs'],
    metaDescription: 'A repeatable process — one question, a fast outline, draft without editing, three edit passes. Time your next post and see the difference.',
    keyTakeaways: [
      'Write one sentence naming the question the article answers and who is asking, before you outline.',
      'Build the outline from the reader’s questions, and list every fact you will need to check.',
      'Put the answer in the opening, then draft the whole article without stopping to edit.',
      'Edit in three separate passes: cut, check facts against sources, then read it aloud.',
      'AI can speed up outlines and rough drafts, but you supply the knowledge and verify every fact.',
    ],
    content: `
Short answer: you write faster by separating the three jobs that fight each other — deciding what to say, saying it, and polishing it. Do them in order: name the one question, outline from the reader's questions, write the answer first, draft the whole thing without editing, then edit in three single-purpose passes. Nothing here takes talent. It takes refusing to do all three jobs at once.

Slow writing usually looks like this: you type a paragraph, reread it, rewrite it, check a fact, reread again, and an hour later the rest of the page is still blank. The paragraph is lovely. The article does not exist. I have done this more times than I will admit, and the fix was never "type faster." It was doing the jobs in sequence so each one stops interrupting the other two.

Here is the process, the template I outline from, what the editing passes actually look like, and where AI helps and where it quietly wastes your time.

## 1. Decide the one question and who is asking

Before you outline, write one sentence: "This article answers [question] for [reader]." For example: "This article answers 'how do I write an affiliate disclosure?' for a blogger who just joined their first program."

That sentence does most of your cutting for you. Anything that does not help that reader with that question belongs in a different article. It also ends the most common cause of slow drafts: a topic so broad that every paragraph needs a fresh decision about what the article is even about.

If you cannot write the sentence, the topic is still too vague to draft, and more time spent on [choosing a specific keyword](/guide/low-competition-keyword-research) will pay off more than time spent typing. Ten minutes narrowing the question saves an hour of wandering paragraphs.

## 2. Outline from the reader's questions

List what that reader would ask, in the order they would ask it. Those questions become your headings. Under each one, write a single line saying what you will tell them.

Here is a template you can copy:

- **Question and reader:** one sentence, from step 1
- **The answer in two or three sentences:** this becomes your opening
- **What they need before they start:** tools, accounts, costs (skip it if there is nothing)
- **The steps or the explanation:** one heading per reader question, one line of notes under each
- **What goes wrong:** the mistakes or exceptions you actually know about
- **What to do next:** one action, one link
- **Facts to check:** every number, price, rule or quote, with a source next to each

The last line keeps research under control. Look up what the outline needs and stop there. Paste each source next to the fact as you go, so you are not hunting for it again during editing — re-finding a source you already found once is one of the purest wastes of time in writing.

Formats repeat, too. A how-to, a comparison and a review each have a predictable shape, so save your outlines and reuse them. If you write product roundups, there is a ready-made [buyer's guide outline](/guide/write-buyers-guides-that-convert) to start from. My outlines take about 15 minutes now. They used to take an hour, because I was secretly drafting in them.

![Five-stage writing process: decide the one question, outline from reader questions, write the answer first, draft without editing, edit in passes.](/images/guides/write-blog-posts-faster/1-one-job-at-a-time.webp "Doing these jobs in order stops each one from interrupting the other two.")

## 3. Write the answer first

Take the two-or-three-sentence answer from your outline and make it the opening. A reader who arrived from search wants to know right away whether they are in the right place, and background can wait until they have decided to stay.

It also helps you. Once the answer is on the page, every later section has a clear job: support it, explain it, or cover an exception. Sections without a job become obvious, and obvious sections are easy to cut before you have wasted an hour polishing them.

## 4. Draft without editing

Write the whole draft in one go if you can, and leave it rough. Do not fix sentences or reorder sections yet. When you need a fact you do not have, type a marker like TK and keep moving. Stopping to verify one statistic mid-draft is how a 40-minute draft becomes a two-hour one — the statistic takes two minutes, and getting your train of thought back takes twenty.

If a section will not come, skip it and write the next one. A stuck section usually means you are missing something: a fact, an example, or a clear idea of what the section is for. That often becomes obvious once the sections around it exist. If it is still stuck at the end, go back to research for that section only.

Two small rules that make this step work:

- **No backspacing into yesterday.** Fix typos if your fingers trip, but do not re-read finished paragraphs. They are not finished, and that is fine.
- **Keep one session per draft where possible.** A draft finished in one sitting has a consistent voice. A draft assembled over five days sounds like five people, and you will spend the editing passes ironing that out.

## 5. Edit in three passes

One read-through that tries to catch everything catches very little. Give each pass a single job.

![Three editing passes: cut warm-ups and repeats, check every fact and TK against its source, then read the draft aloud and proofread.](/images/guides/write-blog-posts-faster/2-three-edits-one-job-each.webp "One read-through that tries to catch everything catches very little.")

1. **Cut.** Delete the warm-up before each point, anything said twice, and every sentence the reader would not miss. Check each section against your step 1 sentence.
2. **Check facts.** Go through the "facts to check" list and every TK. Open the source for each one. If you cannot confirm a number, take it out.
3. **Read it aloud.** You will hear the sentences that run too long and the ones nobody would say in conversation. Fix those, then proofread.

Keep a short list of your own habits — words you overuse, the way you format numbers and headings, the mistake you make in every single draft. Checking a draft against a list is faster than rereading it and hoping you notice.

## What the cut pass looks like

This is an illustration I wrote for this article, not a quote from a real post.

**Before (63 words):**

> In order to be able to write more quickly, it is very important that writers take the time to think carefully about creating an outline before they begin the actual process of writing. This is because an outline can really help to make sure that you do not end up having to go back and restructure large parts of your article later on.

**After (15 words):**

> Outline before you write. It stops you from restructuring the article halfway through the draft.

Nothing was lost. The first version says the same thing with a run-up in front of it. Most slow writing is not slow typing — it is paragraphs like the "before" one, written at full length and then cut at full length. The outline is what stops you producing them in the first place.

## What a timed article actually looks like

People ask how long a post "should" take, so here is an honest breakdown of one ordinary how-to article, as an example — your numbers will differ, and the point is the shape, not the minutes.

| Stage | Example time | What happens |
| --- | --- | --- |
| Question + outline | 20 minutes | Step 1 sentence, reader questions, facts list |
| Research for the outline | 25 minutes | Only the facts the outline names |
| Draft | 60–90 minutes | No editing, TK markers for gaps |
| Three edit passes | 40 minutes | Cut, check, read aloud |
| Format + publish checks | 15 minutes | Headings, links, images, meta |

Example total: roughly three hours for a solid 2,000-word article. The writers who take eight hours on the same article are almost never slower typists — they are doing research, drafting and editing in a blender, and paying the restart cost dozens of times.

## Where AI drafting helps, and where it does not

AI tools are useful for the mechanical parts: turning a list of reader questions into an outline, suggesting questions you missed, or producing a rough draft to react to. That can save real time in steps 2 and 4.

![Comparison of where AI tools help with writing, such as outlines and rough drafts, and where they fall short, such as invented facts and padded prose.](/images/guides/write-blog-posts-faster/3-where-ai-drafting-fits.webp "An AI draft still needs all three editing passes, with extra care on the fact check.")

They cannot supply what you know. A model will state an invented price or rule as confidently as a real one, and its default prose is the padded "before" paragraph above. So an AI draft needs all three editing passes, with extra care on the second.

Google's position is worth reading in its own words. Its [guidance on using generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) does not prohibit AI-assisted writing. It warns that AI output can be inaccurate, and that generating many pages without adding value for users may violate its spam policy on scaled content abuse. Publishing unedited AI text in bulk is the pattern that policy describes. If you are wondering what is left for a human writer to offer, the guide on [competing with AI content as a small site](/guide/building-a-moat-in-the-age-of-ai) covers exactly that.

## Mistakes that keep writing slow

- **Researching without a list.** You open one article to check one fact and surface 45 minutes later with nine tabs and no notes. The facts-to-check line in the outline is the fence.
- **Editing the opening for an hour.** The opening matters, but polish it in pass three, when you know what the article actually says.
- **Outlining in your head.** It feels faster and is not. The outline is where the slow decisions live; putting them on paper is what makes the drafting fast.
- **Aiming for the final draft in one pass.** Every writer you admire produces a rough draft. They just do not show you that part.

## Pre-publish checklist

- The opening answers the question from step 1.
- Every number, price, rule and quote has a source you opened yourself.
- No TK markers are left.
- Each heading tells a skimmer what the section covers.
- You have read it aloud once, start to finish.
- It links to the next thing the reader needs, and those links work.

For titles, meta descriptions and the other on-page details, run through the [SEO checklist](/guide/seo-checklist) before you hit publish.

## Frequently asked questions

### How long should it take to write a blog post?

For a researched 1,500–2,500 word article, a few hours is normal once the process is familiar — the example above lands near three. Your first articles will take longer, and that is not a character flaw; the process speeds up with repetition, not with pressure.

### How do I stop editing while I draft?

Make it a rule with a mechanism: when you catch yourself re-reading a finished paragraph, type TK and move to the next section. The marker promises your editing brain that nothing is being skipped — it is being scheduled. Most people find the urge fades after two or three articles.

### Should I write every day to get faster?

No. Consistency beats volume. Two articles a week written with the same process will make you faster than a daily burst followed by burnout, and a [content calendar](/guide/annual-blog-content-calendar-guide) set at a pace you can keep is what makes that consistency possible.

### Can I use AI to write my posts for me?

You can use it to outline and rough-draft, and that genuinely saves time. Publishing its output unedited is where it goes wrong: invented facts, padded prose, and a real risk under Google's scaled content abuse policy. Your knowledge and your edit passes are the product.

### What if I am just a slow writer?

Then your edge is elsewhere: depth, accuracy, original examples. Speed matters because it decides how many articles exist, not because fast articles rank better. A slower writer with a tight process still out-publishes a fast writer who restarts every draft five times.

## Your next step

Time your next article, stage by stage, without changing anything about how you write. The numbers will show you which job is eating the time — it is almost never the typing. Then run that same article through the five steps above and time it again. When you are ready to remove the other bottleneck — deciding what to write each week — the [content calendar guide](/guide/annual-blog-content-calendar-guide) takes that decision off your desk entirely.

One more way to get more from each finished article: turn the post itself into a narrated video. Recording your own voiceover is the slow part, which is why I put together [the Speechelo quick-start walkthrough](/funnel/speechelo) — it covers turning a written script into a finished voiceover, the real price, and who should skip it. The playbooks behind this writing process live in [The Guide Vault](https://the-guide-vault.vercel.app).
`
  },
  {
    id: 'post-blog-3',
    title: 'How to Start a Paid Newsletter in 2026 (and Whether It\'s Worth It)',
    slug: 'how-to-start-a-paid-newsletter',
    excerpt: 'A paid newsletter is a small layer on a free list that already trusts you. Judge if yours is ready, see what platforms take, run the fee math, and plan for churn.',
    category: 'Blogging',
    tags: ['Newsletter', 'Recurring Revenue', 'Monetization', 'Substack'],
    coverImage: '/images/covers/how-to-start-a-paid-newsletter.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-16',
    updatedAt: '2026-12-06',
    readTimeMinutes: 11,
    difficulty: 'Intermediate',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to start a paid newsletter', 'is a paid newsletter worth it', 'how much can you make from a paid newsletter', 'what should go behind a newsletter paywall', 'Substack vs Beehiiv for paid newsletters', 'how many free subscribers before charging'],
    metaDescription: 'How to start a paid newsletter in 2026: what to paywall, what Substack and Beehiiv charge, how many free subscribers you need first, and the fee math.',
    keyTakeaways: [
      'Build an engaged free list first; a paywall monetizes an audience, it does not create one.',
      'Put something specific behind the paywall — depth, specifics, access or the archive — and spell it out on the subscribe page.',
      'Compare platforms by how they charge: a percentage of subscriptions, or a flat monthly fee, plus processor fees either way.',
      'Run the arithmetic with your own numbers: subscribers times conversion times price, minus every fee.',
      'Churn sets your growth floor — you must replace cancellations before the paid list can grow at all.',
    ],
    content: `
Short answer: a paid newsletter works when you already have a free audience that trusts you on one specific topic — or you are willing to build that audience first. Almost nobody pays a stranger for email. Turning on a paywall does not create an audience; it monetizes one that already exists.

So most of the work is the free list. The paid tier is a small layer on top: a share of your free readers decide your writing is worth a few dollars a month, and you keep earning that only as long as you keep showing up. Whether it is worth it comes down to arithmetic you can do before you launch, plus an honest look at whether you want a publishing deadline that paying customers hold you to. Results vary a lot, and plenty of paid newsletters never cover the time put into them.

Some links here are affiliate links — if you buy through them I may earn a commission at no extra cost to you.

## Is your free list ready for a paid tier?

There is no subscriber number that makes you ready. A small list that opens, replies and forwards your emails is a better base than a big list that ignores them. I would look for three things before charging:

- You have published on a steady schedule for a few months and know you can keep it up.
- Readers reply or ask follow-up questions without being prompted.
- You can name, in one sentence, something those readers want that your free issues do not give them.

If the third one is fuzzy, wait. You can test it cheaply by asking your list what they would pay for, the same way you would [check demand for any digital product before building it](/guide/validate-a-business-idea).

If you do not have a list at all, start there. A blog that ranks for a focused topic is one of the steadier ways to feed one, and [a short welcome sequence for new subscribers](/guide/build-automated-affiliate-email-funnel) does a lot of the early trust-building for you.

## What goes behind the paywall

Keep the free tier good. It is how new readers find you and decide whether you are worth paying, so thinning it out to push upgrades tends to cost you both audiences.

![Four kinds of paid newsletter content: depth, specifics, access to Q&A or community, and the archive of older issues.](/images/guides/how-to-start-a-paid-newsletter/1-what-a-paid-tier-can-add.webp "The paid tier should add something a reader can describe, while the free tier stays good.")

The paid tier should add something a reader can describe, not just "more". Things that usually hold up:

- **Depth:** the full analysis, data, templates or step-by-step version of what the free issue summarizes.
- **Specifics:** the exact numbers, tools or examples that are too detailed for a general audience.
- **Access:** a Q&A thread, the chance to submit questions, or a small community.
- **The archive:** recent issues free, older ones paid.

Spell out the difference on your subscribe page. "Free: one essay a week. Paid: the essay plus a monthly teardown and the template library" is easier to say yes to than a vague promise of premium content, and it also tells you what you have committed to delivering.

Mention the paid option at the end of free issues that show what you can do. An upgrade prompt in the middle of every email makes the free edition read like a sales pitch, and readers can tell.

## Which platform, and what each one takes

The main difference between platforms is how they charge. Some are free until you earn and then take a percentage. Others charge a monthly fee and take nothing from your subscriptions. A percentage is cheaper when you are small; a flat fee usually wins once paid revenue grows.

![Comparison of newsletter platforms that take a percentage of paid subscriptions with those that charge a flat monthly fee.](/images/guides/how-to-start-a-paid-newsletter/2-percentage-cut-vs-flat-monthly-fee.webp "A percentage is cheaper when you're small; a flat fee usually wins once paid revenue grows.")

These are the terms each platform published at the time of writing. Plans and fees change, so check the linked pages before you commit.

| Platform | Suits | How it charges |
| --- | --- | --- |
| Substack | Starting with no upfront cost | Free to publish; 10% of paid subscriptions, plus Stripe fees |
| Kit | Email marketers who also sell products | Paid newsletters on every plan, including free; 3.5% + 30¢ per transaction |
| beehiiv | Growth-focused newsletters | Paid subscriptions need a paid plan; 0% take, Stripe fees apply |
| Ghost | Writers who want their own site | Monthly plan; 0% take on its paid-subscription plans, processor fees apply |

Sources: [Substack's own breakdown of its costs](https://support.substack.com/hc/en-us/articles/360037607131-How-much-does-Substack-cost), [Kit's pricing page](https://kit.com/pricing), [beehiiv's pricing page](https://www.beehiiv.com/pricing) and [Ghost's pricing page](https://ghost.org/pricing/).

On top of any platform cut, the payment processor takes its share. Stripe's standard US rate is 2.9% + 30¢ per successful card payment, and Substack says an extra 0.7% Stripe billing fee applies to recurring subscriptions. International cards and currency conversion cost more.

Ghost is also a full publishing platform, so if you are weighing it as your main site, the [comparison of WordPress, Ghost and a custom build](/guide/wordpress-vs-ghost-vs-nextjs) covers that side of the decision.

If Kit is the fit for how you plan to sell alongside your newsletter, you can [start with Kit through my link](/go/blog-kit). It is a referral link, so if you move to a paid plan I may earn a commission at no extra cost to you.

## How to price a paid newsletter

Look at what paid newsletters in your own niche charge and start near them. Newsletters that help readers make or save money at work can charge more than general-interest writing, because the reader can see a payback.

Offer monthly and annual billing. An annual plan at a modest discount gives you cash up front and one renewal decision a year instead of twelve. The fixed 30¢ per charge also hurts less on annual payments: on a 5 dollar monthly plan, that 30¢ is 6% of every payment before any percentage fee is applied.

Do not agonize over the first price. You can change it later; check how your platform treats existing subscribers when you do. The same logic applies here as in [pricing any digital product](/guide/how-to-price-a-digital-product): too cheap can signal low value and makes the fees bite harder.

## A worked example (made-up numbers)

I am not going to quote a "typical" free-to-paid conversion rate. The percentages passed around online rarely come with a source, and the real figure depends on your niche, your price and how warm your list is. The numbers below are invented to show the arithmetic. Swap in your own.

Example, not a promise: say you have 2,000 free subscribers, 3% of them go paid, and you charge 8 dollars a month.

| Step | Calculation | Result |
| --- | --- | --- |
| Paid subscribers | 2,000 × 3% | 60 |
| Gross per month | 60 × 8 dollars | 480 dollars |
| Platform cut at 10% | 480 × 10% | −48 dollars |
| Card fees | 480 × 2.9% + 60 × 0.30 dollars | −31.92 dollars |
| Billing fee | 480 × 0.7% | −3.36 dollars |
| Left before tax | | 396.72 dollars |

That is about 17% gone before income tax. On a platform with no percentage cut you would keep roughly 448 of the 480 dollars, then subtract the monthly plan fee. Run both versions with your own numbers, because the break-even point moves with your list size.

Notice which lever matters most. Doubling the price or the conversion rate is hard. Doubling the free list is slow but doable, and that is where the growth comes from.

## Churn: the number that decides whether it lasts

Churn is the share of paying subscribers who cancel in a given period. Some is normal. Cards expire, budgets tighten, people lose interest.

![Example churn flow: 60 paid subscribers, 5% cancel each month, 3 people leave, so 3 new paid subscribers are needed just to stand still.](/images/guides/how-to-start-a-paid-newsletter/3-why-churn-sets-your-growth-floor.webp "You have to replace cancellations before your paid list can grow at all.")

It matters because you have to replace cancellations before you grow. Using the made-up example again: if 5% of 60 paid subscribers leave each month, that is 3 people, so you need 3 new paid subscribers a month just to stand still.

What keeps churn down is mostly unglamorous:

- Publish when you said you would. Missed issues are the fastest way to lose a paying reader.
- Watch open rates among paid subscribers. A drop there usually shows up before the cancellations do.
- Ask people who cancel why, and read the answers.
- Answer billing and access questions quickly, and state your refund policy up front.
- Keep the paid tier focused on one clear thing instead of piling on extras.

## How to launch without embarrassing yourself

Launch to your existing free list first, not to the public. A simple sequence works:

1. **Two weeks out:** mention in a free issue that a paid tier is coming, and say exactly what it adds.
2. **One week out:** publish one free issue that demonstrates the paid benefit — give away one teardown, one template, one deep dive.
3. **Launch day:** one email whose only job is the paid tier, with the price, what is included, and how to cancel.
4. **Three days later:** one short reminder, then stop. Your free readers did not subscribe to a sales funnel.

A founding-member offer — a locked-in lower price for the first group — is a fair way to reward early trust, as long as the discount is real and the deadline is real. Invented scarcity is the fastest way to spend the trust the whole model runs on.

## Mistakes that sink paid newsletters early

- **Paywalling everything.** If the free tier becomes a trailer, new readers stop arriving and existing ones stop forwarding. The free tier is the marketing; protect it.
- **Promising a schedule you cannot keep.** Two issues a week sounds generous in January and becomes a debt by March. Promise the floor you can hit on a bad week.
- **Pricing from fear.** A very low price does not double your conversion; it mostly halves your revenue and makes the fixed per-charge fees eat a bigger share.
- **Ignoring the cancel survey.** The people leaving are telling you, for free, exactly what the paid tier is missing.

## Tax and legal basics

Subscription income is business income, so set part of it aside for tax from the first payment. Separately, sales tax, VAT or GST on digital subscriptions varies by country and US state, and can depend on where your readers live. Check what your platform collects for you and confirm the rest with an accountant; this guide is not tax advice.

In the US, the [CAN-SPAM Act](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) also requires commercial email to include a working way to opt out and a valid physical postal address. Newsletter platforms normally build both into the footer, but look before your first send.

## Frequently asked questions

### How many free subscribers do I need before charging?

There is no magic number. Readiness shows up as behavior — steady opens, unprompted replies, readers asking for more — not as a count. A list of 300 engaged readers is a better base than 5,000 silent ones, though your revenue ceiling at the start is set by the smaller number either way.

### Is a paid newsletter worth it for a small list?

Run the worked example with your own numbers before deciding. For a small list, the honest answer is often "not yet as income, maybe as a commitment device" — paying readers do concentrate the mind. Just do not count money that the arithmetic does not support.

### Substack or a flat-fee platform — which is better?

At low revenue, a percentage cut costs less than a monthly fee, and Substack's 10% is the price of zero setup. As paid revenue grows, the flat fee usually wins — the crossover point is simple division: when 10% of your monthly paid revenue passes the flat plan's price, the flat fee is cheaper. Check current pricing either way; these terms change.

### What should I do when someone cancels?

Let them go gracefully, ask one question about why, and keep them on the free tier if they want it. A former paid subscriber who still reads free is a future paid subscriber; one who had to fight to cancel is a story they tell other people.

### Can I pause my newsletter if life gets busy?

Yes, and telling readers in advance is what makes it acceptable. Most platforms let you pause billing. Going silent without pausing charges is the one unforgivable version — people forgive a break, not a surprise charge for nothing.

## Start with the free issue

If your list is small or quiet, the best move is to keep publishing free and grow it; a paid tier can wait. If readers are already asking for more, pick one specific paid benefit, run the fee arithmetic above, and launch to your existing list first using the four-step sequence.

A newsletter is also only one way to earn from an audience. If you are not sure it is the right one, compare it with [ads, affiliate links and digital products](/guide/blog-monetization-model-comparison) before you commit to a publishing schedule people are paying for — and if the list itself does not exist yet, [starting the blog that feeds it](/guide/how-to-start-a-blog-that-makes-money) is the real first step.
`
  },
  {
    id: 'post-blog-4',
    title: 'Blog Layout Best Practices: Font Size, Line Length, Contrast',
    slug: 'blog-layout-ux-reader-retention',
    excerpt: 'Body text size, line length, line height, contrast, tap targets and ad density: the values to use, which ones are real standards, and a 10-minute phone check.',
    category: 'Blogging',
    tags: ['UX Design', 'Readability', 'Blog Layout', 'Accessibility'],
    coverImage: '/images/covers/blog-layout-ux-reader-retention.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-12',
    updatedAt: '2026-12-01',
    readTimeMinutes: 11,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['blog layout best practices', 'what is the best font size for a blog', 'how wide should blog text be', 'why do readers leave my blog so fast', 'how to make a blog easier to read on mobile', 'do ads hurt blog readability'],
    metaDescription: 'The layout settings worth getting right — text size, line length, contrast, tap targets — with the exact values to use. Check your blog in 10 minutes.',
    keyTakeaways: [
      'Set body text to at least 16px (17–18px is common) with a line height of 1.5.',
      'Cap the article column at about 45–75 characters per line; WCAG’s ceiling is 80.',
      'Check every text and background colour pair for a contrast ratio of 4.5:1 or higher, 3:1 for large text.',
      'Give images width and height attributes and ad slots a minimum height so the page does not jump as it loads.',
      'Remove full-screen pop-ups on arrival and keep mobile ads well under 30% of the article’s height.',
    ],
    content: `
Short answer: body text at 16px or larger, lines of roughly 45–75 characters, a line height of 1.5, text contrast of at least 4.5:1, tap targets big enough for a thumb, and nothing covering the article when someone arrives. Set those six things sensibly and almost any theme becomes comfortable to read.

Most blog readability problems are not design problems. They are a handful of settings that were never chosen on purpose — a theme default here, a pop-up plugin there, an ad slot added one afternoon and never looked at again. The good news is that layout is one of the few parts of blogging you can fix in an afternoon and then mostly stop thinking about.

The table gives the values. The sections after it explain where each number comes from, because some are published standards and some are only convention, and it helps to know which is which before you start arguing with your theme.

## The settings, the values, and the reasons

| Setting | Recommended value | Why |
| --- | --- | --- |
| Body text size | 16px minimum; 17–18px is common | Readable on a phone without zooming |
| Line length | About 45–75 characters, never over 80 | The eye finds the next line easily |
| Line height | 1.5 × font size | Lines stop blurring into each other |
| Text contrast | 4.5:1 or higher (3:1 for large text) | Readable with low vision or in sunlight |
| Tap targets | 24×24px at the very least; 44–48px is better | Fewer mis-taps |
| Images and ad slots | Space reserved before they load | The page does not jump while you read |
| Pop-ups | No full-screen overlay on arrival | Readers and Google can reach the content |
| Mobile ads | Well under 30% of the article's height | Past that, ads crowd out the article |

## Text size, line length and line height

**Text size.** There is no official minimum. WCAG, the web accessibility standard published by the W3C, does not set one. The 16px figure is convention: it is the default size in every major browser, and it is the floor most designers work from. Plenty of blogs use 17 or 18px for body text, and I would pick 18px for anything long. If your theme sets body text at 14px, that is the first thing to change.

![Table separating what WCAG sets for text size, line length, line height and tap targets from common design convention.](/images/guides/blog-layout-ux-reader-retention/1-which-numbers-come-from-a-standard.webp "Some values are published rules and some are habit. Knowing which is which tells you where you have room to adjust.")

**Line length.** This one does have a published number. WCAG's Visual Presentation criterion (1.4.8) says a line should be no more than 80 characters wide. It is a Level AAA criterion, the strictest of WCAG's three tiers, so treat it as a sensible ceiling more than a requirement. Typographers go further and commonly recommend about 45–75 characters. That range is long-standing convention, and no standard sets it.

On a phone the screen does this for you. The problem shows up on laptops and tablets, where a theme lets text run the full width of the window. The fix is a maximum width on the article column: around 65ch in CSS, or somewhere near 600–700px at an 18px font size depending on the typeface.

The same criterion says text should not be justified, so leave body text left-aligned. Justified text on the web creates uneven gaps between words that make lines harder to track, especially on narrow screens.

**Line height.** WCAG 1.4.8 asks for line spacing of at least "space-and-a-half", meaning 1.5. A second criterion, Text Spacing (1.4.12, Level AA), uses the same 1.5 figure in a different way: your page must not break when a reader overrides the spacing to that value. So 1.5 is both a good default and the value your layout has to survive. Anything from 1.5 to about 1.7 reads well for body text. Headings can be tighter.

## Contrast: the one with a hard number

WCAG's Contrast (Minimum) criterion, which is Level AA, requires a contrast ratio of at least 4.5:1 between text and its background. Large text, defined as 18pt (about 24px) or 14pt bold (about 18.5px), only needs 3:1. The full wording is in the [WCAG 2.2 specification on w3.org](https://www.w3.org/TR/WCAG22/).

Black on white passes with a huge margin. The usual failures are elsewhere: light grey body text, pale link colours, grey dates and author lines, and white text on a brand-coloured button. Put each text and background pair into a free contrast checker (WebAIM has a well-known one) and fix whatever comes in under 4.5:1.

If your site has a dark mode, check those colours too. The ratio applies to every colour scheme you ship, and dark mode is where pale-grey-on-charcoal quietly fails.

## Tap targets on a phone

WCAG 2.2 added Target Size (Minimum), which asks for targets of at least 24 by 24 CSS pixels. That is a floor, not a goal. Google's web.dev guidance recommends about 48px with roughly 8px between targets, and Apple tells app designers to make controls at least 44 by 44 points.

Links inside a sentence are exempt from the WCAG rule, so you do not need to restyle your paragraphs. Look instead at menu items, the search icon, share buttons, pagination, footer links stacked close together, and the close button on any banner — which is, reliably, the smallest and most important target on the page. If a reader cannot dismiss your pop-up, your pop-up is the whole page.

## Headings and paragraphs

Many readers scan the headings before deciding whether to read. A heading should say what its section covers. "Contrast: the one with a hard number" tells you something. "Things to consider" does not.

Keep the levels in order: the title, then H2 for sections, then H3 inside them. People using screen readers often jump from heading to heading, and skipped levels make that harder. Search engines read the same structure, so honest headings do double duty.

Short paragraphs help on a phone, where four sentences can fill the screen. Two to four sentences is a reasonable habit. Do not chop everything into single lines, though, because an explanation that needs five sentences reads worse as five fragments. The [guide to writing posts faster](/guide/write-blog-posts-faster) covers paragraph habits from the drafting side.

## Stop the page from jumping

Text that moves while you are reading it is one of the most irritating layout faults, and it is usually caused by an image or an ad loading late and pushing everything down.

![Four cards: the cause of layout shift, fixes for images and ad slots, and Google's Cumulative Layout Shift target of 0.1 or less.](/images/guides/blog-layout-ux-reader-retention/2-reserve-the-space-before-it-loads.webp "Text jumps when something loads late and pushes it down. Holding the gap in advance stops it.")

The fix is to reserve the space in advance. Give every image width and height attributes (or a CSS aspect-ratio) so the browser holds the right-sized gap. For ad slots, set a minimum height on the container so the slot is already there when the ad arrives. Google measures this as Cumulative Layout Shift and treats a score of 0.1 or less as good. The [Core Web Vitals guide](/guide/core-web-vitals-optimization-guide) explains how to find your score and what else moves it, and the [guide to blog images](/guide/free-blog-graphics-and-photography-guide) is useful if oversized images are part of the problem.

## Pop-ups and ads

Google's documentation on [intrusive interstitials and dialogs](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials) is direct about this: do not cover the whole page with an overlay, and do not redirect visitors to a separate page for sign-up or consent. It warns that intrusive dialogs can make content harder for Google to understand, which may lead to poor search performance. Its suggested alternative is a banner that takes up a small fraction of the screen. Interstitials you are legally required to show, such as age gates, are exempt.

![Comparison of acceptable sign-up and ad formats, like in-article forms and slim banners, against full-screen overlays and heavy ad density.](/images/guides/blog-layout-ux-reader-retention/3-pop-ups-and-ads-keep-or-remove.webp "Google's guidance and the Coalition for Better Ads point the same way: the article comes first.")

So a newsletter form inside the article or a slim banner is fine. A full-screen sign-up box that appears the moment someone lands from search is the thing to remove.

For ads, two published limits are worth knowing. Google's publisher policies do not allow its ads on [screens with more ads than publisher content](https://support.google.com/publisherpolicies/answer/11169917?hl=en). And the Coalition for Better Ads lists [ad density above 30% on mobile](https://www.betterads.org/mobile-ad-density-higher-than-30/) as an experience that falls below its standard. It measures that by adding up the heights of the ads within the main content and dividing by the content's total height. The same list includes pop-up ads, large sticky ads and auto-playing video with sound.

I would stay well below 30%. If ads are your main income and the layout feels crowded, it may be worth looking at [how ads compare with affiliate links and digital products](/guide/blog-monetization-model-comparison) before adding another slot — a page can earn less from more ads if readers leave sooner.

## What these settings won't tell you

I am not going to quote a percentage for how much longer people stay after you fix your typography, because I have not seen a number that holds across sites. These settings remove reasons to leave; whether readers stay still depends on the article.

If you want evidence from your own site, note your scroll depth and engagement figures before a change, then compare a few weeks later. Treat the result as a rough signal, since traffic mix and seasonality move those numbers too.

Font choice and dark mode matter less than the table above. Any plain typeface designed for screens works for body text, and two fonts on a page is plenty.

## If you only fix three things, fix these

In order of how many readers they affect:

1. **Anything covering the article on arrival.** Remove the full-screen pop-up. This is the only layout problem that costs you essentially every affected reader.
2. **Body text size and column width.** 16px or more, and a maximum width on the article column. This is every reader, every article, every visit.
3. **Reserved space for images and ads.** The jumping page annoys people who were otherwise happy to stay.

Contrast and tap targets come next — they matter enormously to the readers they affect, and the checks take minutes once you know the numbers.

## A 10-minute check on your own phone

Use your phone on mobile data, in a private tab, and open one of your posts the way a stranger would.

1. Watch the first five seconds. Note anything that covers the article: a pop-up, a full-screen ad, a consent box with a tiny close button.
2. Keep watching as it loads. If the text jumps when an image or ad appears, that slot needs reserved space.
3. Read three paragraphs at arm's length without zooming. If you want to zoom, the text is too small.
4. Turn the brightness down or step outside. Check the body text, links, captions and the grey date line.
5. Tap the menu, the search icon, a share button and two footer links that sit close together. Count the mis-taps.
6. Scroll the whole article and estimate how much of its length is ads. If it looks like a third or more, cut some.
7. Scroll back up quickly, reading only the headings. You should be able to tell what each section covers.
8. Look for sideways scrolling. A wide table or image is the usual cause.
9. Later, on a laptop, count the characters in one full line of body text, spaces included. Over 80 means the column needs a maximum width.

Fix whatever failed first, starting with anything that blocks the article. Contrast is the one item you cannot judge by eye, so run your colours through a checker afterwards.

## Frequently asked questions

### What is the best font size for a blog?

16px is the floor most designers work from, and 17–18px is common for long articles. There is no official minimum — WCAG does not set one — but if readers pinch-zoom on your articles, your text is telling you it is too small.

### How wide should blog text be?

About 45–75 characters per line by convention, and never more than 80 — that ceiling is in WCAG's Visual Presentation criterion. In CSS terms, a maximum width around 65ch on the article column lands you in the right zone for most typefaces.

### Do ads hurt blog readability?

They can, in three ways: covering the article on arrival, pushing text around as they load, and crowding it out — the Coalition for Better Ads draws its line at ads taking more than 30% of a mobile page's height. Ads placed between sections, with reserved space, bother readers far less.

### What contrast ratio does my text need?

At least 4.5:1 against its background for normal text, and 3:1 for large text (about 24px, or 18.5px bold). That is WCAG's Level AA minimum, and it applies to every colour scheme you ship, including dark mode.

### Does blog layout affect SEO?

Indirectly, yes. Layout shift is a Core Web Vitals metric, full-screen interstitials can hurt how Google understands a page, and readers leaving fast helps nothing. Layout will not rescue a weak article, but a bad one can absolutely sink a good article.

## After the layout is fixed

Layout takes an afternoon to sort out and then mostly stays sorted. Once a post is comfortable to read, the next useful job is giving readers somewhere to go when they finish it, which is what [a simple internal linking audit](/guide/internal-linking-strategy-guide) is for. And if your check turned up slow-loading images as the real problem, start with the [blog images guide](/guide/free-blog-graphics-and-photography-guide) before you touch anything else.
`
  },
  {
    id: 'post-blog-5',
    title: 'How to Repurpose a Blog Post for Social Media and Email',
    slug: 'repurpose-blog-posts-social-media',
    excerpt: 'Turn one blog post into a week of social pieces: pick the right post, pull out its standalone ideas, match each to a format, and measure what sends readers back.',
    category: 'Blogging',
    tags: ['Content Repurposing', 'Social Media', 'Content Strategy'],
    coverImage: '/images/covers/repurpose-blog-posts-social-media.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-07',
    updatedAt: '2026-12-01',
    readTimeMinutes: 11,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to repurpose blog content', 'how to turn a blog post into social media posts', 'how many posts can you get from one blog article', 'how to repurpose a blog post into a video', 'should you repurpose old blog posts', 'best formats for repurposing content'],
    metaDescription: 'Pull the standalone ideas out of one post and match each to a video, carousel, pin or email. Use the format table to plan a week from one article.',
    keyTakeaways: [
      'Repurpose posts that answer one clear question; update stale posts before reusing them.',
      'Pull out three to five ideas that make sense without the rest of the article — one idea per piece.',
      'For each format, change the hook, the length and where the link goes.',
      'Republishing a full article elsewhere is the only real duplicate-content risk; a summary plus a link is safest.',
      'Tag shared links with UTM parameters and drop formats that cost time but send no visitors.',
    ],
    content: `
Short answer: repurposing a blog post does not mean pasting the same link on five platforms. It means pulling the three to five ideas in the post that make sense on their own, then rebuilding each one in the format a platform is made for — a short video script, a carousel, a single post or thread, a Pinterest pin, an email.

A post with several distinct points can supply a week of pieces this way, and the pieces send readers back to the article, which is the part that lives on your site and keeps working. The work is in three steps: choose the right post, extract the ideas, then match each idea to a format. Here is each step, a worked example, and the one place repurposing genuinely can hurt you if you do it carelessly.

## Step 1: Pick a post that answers one clear question

Start with a post whose title you could turn into a question and answer in two sentences. "How do I pick a blog name?" works. A long, heavily qualified opinion piece usually does not, because every short version drops the qualifiers and ends up saying something the post never said.

Good candidates tend to have numbered steps, a comparison, a checklist or a clear before-and-after. If your analytics show a post that already gets steady search traffic, I would start there, since you already know people want that answer — repurposing your proven posts beats gambling on the ones nobody found.

Skip posts that are out of date. Fix the post first, then repurpose it. A social piece that sends readers to stale advice costs you trust in both places, and updating the article first means every piece you build from it is current.

## Step 2: Pull out three to five ideas that stand alone

Read the post once and copy out anything that still makes sense with the rest of the article deleted. You are looking for:

- A single step that people get wrong
- A rule of thumb or a quick test
- A comparison between two options
- A mistake and its fix
- The answer to the title question, in one or two sentences

Write each one as a plain sentence in a notes file. If an idea needs two paragraphs of setup before it makes sense, leave it in the post — it is a section, not a piece.

This gets much easier when the post was built in clear sections to begin with. If yours tend to run as one long block of prose, [outlining the article in separate sections before you write](/guide/write-blog-posts-faster) fixes that at the source. I now list the standalone ideas at the bottom of my draft while the article is still open; it takes five minutes then and twenty later.

## Step 3: Match each idea to a format

Do not push every idea into every format. A sequence of steps suits a carousel. A single surprising point suits a short video or one post. The whole answer, condensed, suits an email.

![Three things that change when a blog idea becomes a social post or email: the hook comes first, each piece carries one idea, and link handling differs.](/images/guides/repurpose-blog-posts-social-media/1-what-changes-in-every-format.webp "Whatever the platform, rework these three before you post.")

| Format | Take from the post | What changes |
| --- | --- | --- |
| Short video (30–60 sec) | One idea | Hook in the first line, spoken wording, one example. Link in your profile or the description. |
| Carousel or slides | A sequence of steps or a list | One point per slide, few words, the title question on slide one. Link wherever the platform allows it. |
| Single post or thread | One opinion or rule of thumb | Lead with the claim, then two or three lines of reasoning. Link at the end or in a reply. |
| Pinterest pin | The title question | A vertical image with the question as text, a description written as a search phrase. The pin itself links to the post. |
| Email to your list | The answer plus one idea | Conversational, a few short paragraphs, one link to the full post. |

Three things change in every row.

**The hook.** A blog post can open with context because the reader already clicked a headline. On a feed, the first line has to be the point.

**The length.** Each piece carries one idea. If you catch yourself summarizing the whole article, you are writing a second blog post in the wrong place.

**The link.** Every platform handles links differently, and the rules change. Before you plan around one, check whether a link in a caption is clickable there, or whether it has to live in your profile. Pinterest is the simple case: [its pin builder has a link field](https://help.pinterest.com/en/article/create-a-pin-from-an-image-or-video) for the page you want people to visit. The guide to [getting blog traffic from Pinterest](/guide/pinterest-affiliate-marketing-traffic-guide) covers pin design and descriptions in more detail.

You will read a lot of advice about how algorithms treat posts that contain links, or content that has been posted elsewhere first. I have not found platform documentation that settles either question, so treat those claims as working assumptions and test them on your own account rather than building a routine around them.

Quick disclosure: some links in this article are affiliate links — if you buy through them I may earn a commission at no extra cost to you.

The short-video row in that table assumes you have a voice to narrate with. If you would rather not record your own for every clip, Speechelo converts a script into a natural-sounding AI voiceover in minutes — 30+ voices, several languages, and a one-time price rather than a subscription. It will not rescue a weak idea, but it does remove the recording step from the repurposing routine. [See how Speechelo works](/go/blog-speechelo).


## A worked example

This is an illustration. The post is made up.

![Grid showing how a post on picking a blog name becomes a short video, a carousel and an email, and which piece needs the link to finish.](/images/guides/repurpose-blog-posts-social-media/2-one-post-three-pieces.webp "Each piece opens on the idea itself, and none tries to cover the whole post.")

Say the post is "How to pick a blog name you won't regret." The standalone ideas in it:

1. Say the name out loud to someone. If they cannot spell it back, it fails.
2. Check the domain and the social handles before you get attached.
3. Do not put a narrow topic in the name if you might widen the blog later.
4. Avoid hyphens and numbers, because you will have to explain them every time you say the name.

Here are the first lines of three pieces built from that list.

**Short video, from idea 1:**

> "Before you buy that domain, say your blog name out loud to a friend and ask them to type it. If they get it wrong, so will everyone who hears about you."

**Carousel, from all four ideas:**

> Slide 1: "4 checks before you name your blog." Slide 2: "1. Say it out loud. Can someone spell it back?"

**Email, from idea 3:**

> "Quick one today. If you're naming a blog, leave the topic out of the name. Here's why that gives you room later, and the three other checks I'd run before paying for a domain."

Each piece opens on the idea itself, none of them tries to cover the whole post, and only the email depends on the link to finish the thought.

## One post, one week: a realistic schedule

Here is how that single post fills a week without new writing, as an example of the shape — adjust the days to the platforms you actually use.

| Day | Piece | Source idea | Time it takes |
| --- | --- | --- | --- |
| Monday | Email to your list | Idea 3, plus the link | 15 minutes |
| Tuesday | Short video | Idea 1 | 20 minutes |
| Wednesday | Carousel | All four ideas | 25 minutes |
| Friday | Pinterest pin | The title question | 10 minutes |
| Sunday | Single post or thread | Idea 2 as a rule of thumb | 5 minutes |

Example total: about 75 minutes spread across the week, from an article that already exists. The writing is done; what remains is reformatting, which is exactly why this works for a one-person site.

## Will repurposing cause a duplicate content problem?

Social posts, pins and emails will not. They are short, they are new wording, and they are not competing with your article in search.

![Comparison of short social posts, pins and emails, which cause no duplicate issue, with republishing a full article on another site.](/images/guides/repurpose-blog-posts-social-media/3-where-duplicate-content-comes-in.webp "For most small blogs, a summary that links to the original is the safest route.")

The risk is republishing the *full article* on another site, such as Medium, LinkedIn articles or a partner blog. Google then has two copies and picks one to show, and it may not pick yours. Google's documentation says that [some duplicate content is normal and is not a spam violation](https://developers.google.com/search/docs/crawling-indexing/canonicalization), so you are not facing a penalty. What is at stake is which copy ranks.

You have three ways to handle it, from safest to least safe:

- **Publish a summary and link to the original.** There is no second full copy, so there is nothing to compete with.
- **Ask the other site to keep its copy out of Google's index.** For syndication, this is what Google recommends. Its [canonicalization troubleshooting page](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting) says the most effective fix is for partners to block indexing of your content.
- **Use a canonical link pointing to your post.** Some platforms add this for you. Medium's [import tool](https://help.medium.com/hc/en-us/articles/214550207-Import-a-post-to-Medium) sets a canonical URL referencing the original. It helps, but Google treats a canonical as a hint, and the same troubleshooting page says it does not recommend relying on one for syndicated copies.

For most small blogs, I would go with the summary and link.

## Mistakes that make repurposing a waste of time

- **Copy-pasting the link everywhere.** A bare link with "new post!" is not a piece of content; it is an announcement nobody asked for. Each platform gets a rebuilt piece or nothing.
- **Repurposing everything.** Your weakest posts produce weak pieces. Spend the hour on the posts that already earn traffic or answer questions people keep asking you.
- **Making pieces that need the article to make sense.** "As I explained in point three…" means the idea was not standalone. Cut it or pick another.
- **Never checking the results.** If you do not tag the links, you will keep feeding platforms that send you nobody, out of habit.

## How to tell whether it's working

Likes on a platform do not tell you whether anyone reached your site. Add UTM parameters to the links you share so each visit is labelled with where it came from. Google Analytics expects source, medium and campaign together — for example utm_source=pinterest, utm_medium=social and utm_campaign=blog-name-post, all added to the end of the URL. Many other analytics tools read the same tags, and if you would rather not use Google's, there are [privacy-focused analytics options](/guide/privacy-friendly-web-analytics-fathom-plausible) to consider.

After a month or two, look at which formats sent visitors. Then compare that with the time each one took. If a platform takes hours a week and sends almost nobody, drop it and put the time into the one that does. Results vary a lot by niche and audience, so your own numbers matter more than anyone's general advice.

One more format worth adding to the rotation is the whiteboard explainer: [InstaDoodle for affiliate marketers and social media managers](/landing/instadoodle-for-affiliate-marketers-social-media-managers) is written for exactly this repurposing job, and [script to whiteboard video](/landing/script-to-whiteboard-video-instadoodle-workflow) shows the production steps in order.

## Frequently asked questions

### How many social posts can you get from one blog article?

Usually three to five solid pieces — one per standalone idea — plus an email. A post with a numbered process can stretch further (one step per short video, for instance). When you find yourself summarizing the whole article to fill a slot, you have run out of pieces, and that is fine.

### Should you repurpose old blog posts?

Yes, after updating them. Old posts with steady traffic are your best raw material. Check the facts, fix anything stale, then extract the ideas. Repurposing an outdated post just distributes the outdated advice further.

### Does repurposing hurt SEO?

The social pieces do not — they are short, original wording on other platforms. The risk is only in republishing the full article elsewhere, where the second copy can compete with yours. The summary-plus-link approach avoids that entirely.

### Which platform should a blogger start with?

The one your readers already use, and the one whose format fits your content. How-to and visual topics suit Pinterest and short video; professional topics suit LinkedIn-style posts and email. Start with one post in two formats, measure, then expand — do not launch on five platforms at once.

### How long does repurposing take?

About an hour per article once it becomes routine, spread across the week — the example schedule above totals roughly 75 minutes. Extracting the ideas while the draft is still open is the single biggest time-saver.

## Make it part of publishing

The easiest time to do Step 2 is while the post is still fresh. Add a line to your publishing routine: before you hit publish, list the standalone ideas at the bottom of your draft notes. If you plan posts ahead, give each one a row for its repurposed pieces in your [content calendar](/guide/annual-blog-content-calendar-guide).

Start with one post and two formats this week. And if the email version turns out to be the one you enjoy writing, a [welcome sequence for new subscribers](/guide/build-automated-affiliate-email-funnel) is a good place to reuse your best posts next — it turns your strongest articles into the first impression every new subscriber gets.
`
  },
  {
    id: 'post-blog-6',
    title: 'How to Monetize a Blog in 2026: Ads vs Affiliate Links vs Your Own Products',
    slug: 'blog-monetization-model-comparison',
    excerpt: 'Display ads, affiliate links and digital products each suit a different blog. Compare what each needs and risks, then pick by your traffic, topic, trust and time.',
    category: 'Blogging',
    tags: ['Monetization', 'Display Ads', 'Digital Products', 'Affiliate Marketing'],
    coverImage: '/images/covers/blog-monetization-model-comparison.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-03',
    updatedAt: '2026-12-06',
    readTimeMinutes: 11,
    difficulty: 'Intermediate',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to monetize a blog', 'ads vs affiliate marketing which makes more money', 'when should a blog start showing ads', 'how much traffic do you need to make money blogging', 'digital products vs affiliate marketing for blogs', 'what is the best way to monetize a small blog'],
    metaDescription: 'How to monetize a blog in 2026: display ads, affiliate links or digital products — which fits your traffic, topic and time, and the order to add them in.',
    keyTakeaways: [
      'If your topic has products readers shop for, add affiliate links from your first relevant article; they can earn at low traffic.',
      'Hold off on display ads until traffic is steady: AdSense has no published traffic minimum, but low traffic earns little and ads cost readers a cleaner page.',
      'Check premium networks’ own requirement pages before planning around them, because their thresholds change.',
      'Build a digital product only after readers have shown demand, and test it with a small paid version first.',
      'Add models in order — affiliate, then ads, then a product — and keep ads light on pages that earn from affiliate links.',
    ],
    content: `
Short answer: the best way to monetize a blog depends on four things — how much traffic you have, how much readers trust you, how much time you can spare, and whether your topic involves products people buy. If your topic has products readers are already shopping for, start with affiliate links, because they can earn at low traffic. If your traffic is large and your topic is not commercial, display ads are the natural fit. If you have a small audience that trusts you and keeps asking for the same help, a digital product can earn more per reader than either, but it costs the most time before it pays anything.

Most small sites end up using all three, added in roughly that order. This guide compares them honestly — what each one needs, what each one risks, and which one fits the blog you have today rather than the one you hope to have.

Some links here are affiliate links — if you buy through them I may earn a commission at no extra cost to you.

## The three models side by side

| | Display ads | Affiliate links | Digital products |
| --- | --- | --- | --- |
| What it needs | Lots of pageviews | Readers close to buying something | Trust, plus a problem people pay to solve |
| When it starts paying | Once traffic is large | From the first sale, even at low traffic | After you build and launch it |
| Effort | Low once set up | Medium: the content has to help a buying decision | High up front, plus support |
| Main risk | Worse reading experience; policy problems | Programs change rates and terms | You build something nobody buys |
| Who controls the terms | The ad network | The program owner | You |

That last row is the one people underestimate. With ads and affiliate links, someone else can change your income overnight — a rate cut, a policy change, a closed program. A product is the only model where the terms are yours. It is also the only one where all the work lands on you. Both halves of that sentence matter. Pricing is part of those terms, and [how to price a digital product](/guide/how-to-price-a-digital-product) is worth reading before you set your first number.

## Display ads pay for volume

Ads pay a small amount per pageview, so the only way to earn much is to have a lot of pageviews. That makes them a poor first choice for a new blog and a sensible one for a busy site.

![Entry requirements for AdSense, Raptive, Mediavine and Mediavine Journey, from no minimum traffic to set pageview, session or revenue thresholds.](/images/guides/blog-monetization-model-comparison/1-what-each-ad-network-asks-for.webp "AdSense is the usual first step; premium networks set traffic or revenue thresholds.")

To show the shape of it, here is some made-up arithmetic. Example, not a promise — these are not typical figures. Suppose a site earned 10 dollars for every 1,000 pageviews. At 5,000 pageviews a month, that is 50 dollars. At 200,000, it is 2,000 dollars. Real rates swing widely by topic, season, reader location and ad network, and yours could be far lower or higher. Whatever the rate, income rises and falls with traffic.

Getting in is easier than most people assume. Google AdSense publishes no minimum traffic number. Its [eligibility requirements](https://support.google.com/adsense/answer/9724) ask for original, high-quality content, compliance with its program policies, and an applicant who is at least 18. Those policies are strict about things like encouraging clicks or building pages mainly to show ads, and Google can disable an account that breaks them.

The premium networks do set thresholds. At the time of writing, [Raptive's eligibility page](https://help.raptive.com/hc/en-us/articles/360032840891-Who-is-eligible-for-Raptive) lists a minimum of 25,000 monthly pageviews, along with conditions on where the traffic comes from and a domain at least six months old. [Mediavine's requirements page](https://www.mediavine.com/mediavine-requirements/) asks for at least 5,000 dollars in annual ad revenue, while its entry-level program, Journey, asks for 1,000 sessions in a 30-day period from the US, Canada, the UK or Australia. These numbers have changed before, so check each page before you plan around them.

The cost of ads is paid by your readers. Ads slow pages down, push content around as they load, and interrupt reading, and a page crowded with them looks less trustworthy. At low traffic you would be accepting all of that for very little money. If you do run ads, keep them light and pay attention to [layout and readability choices](/guide/blog-layout-ux-reader-retention) so the article is still pleasant to read.

## Affiliate links pay for relevance

An affiliate link earns a commission when a reader buys through it. Income depends on how many readers are close to a purchase, which is why a small site with the right articles can out-earn a much bigger one with the wrong ones.

This model only works if your topic has products people buy and your articles help with the decision. Comparisons, reviews and "which one should I get" articles do the work here. An affiliate link dropped into a general-interest post rarely earns anything. If you want to do this well, start with [buyer's guides that help a reader choose](/guide/write-buyers-guides-that-convert).

The catch is that you do not control the terms. A program can cut its commission rate, shorten its cookie window or close altogether, and your income changes overnight. Spreading links across several programs softens that. You also have to tell readers about the relationship, clearly and near the link. The guide to [affiliate disclosures that meet FTC rules](/guide/affiliate-disclosure-ftc-compliance-guide) covers the wording.

Adding a relevant link costs your reader nothing, so there is no reason to wait for traffic. It just will not earn much until people arrive and trust what you recommend. If you are weighing the whole model, [whether affiliate marketing is worth it](/guide/is-affiliate-marketing-worth-it) runs the honest checks before you commit to it.

## Digital products pay for trust

An ebook, template, course or paid newsletter is something you make once and sell yourself. You set the price and keep the sale, minus payment fees, so a small audience can go a long way. Nobody else's commission table or ad rate affects it.

![Steps before making a digital product: watch for repeated reader demand, test the idea with a small paid version, then price it without assuming cheap is safe.](/images/guides/blog-monetization-model-comparison/2-wait-for-evidence-before-you-build.webp "The common failure is making a product nobody asked for, so let readers show you first.")

It is also the most work and the easiest to get wrong. You build the whole thing before earning anything, then you handle refunds, questions and updates. The common failure is making a product nobody asked for.

So wait for evidence. Repeated reader questions on one problem, emails asking whether you offer something, or one article that draws far more engagement than the rest are all decent signs. Then [test the idea before you build it](/guide/validate-a-business-idea), ideally with a small paid version. When you get to pricing, do not assume cheap is safe. The guide on [pricing digital products](/guide/how-to-price-a-digital-product) explains why. A [paid newsletter](/guide/how-to-start-a-paid-newsletter) is the subscription version of this model, and it has its own fee math worth running before you launch one.

If the product you land on is an ebook, the formatting step is where many first products stall. Sqribble takes a finished draft and formats it into a clean, professional ebook you can list on a marketplace like Gumroad — the write-it, list-it, sell-it route, without hiring a designer or formatter. [See how Sqribble works](/go/blog-sqribble).


## Which model fits your situation

**Low traffic, commercial topic.** Affiliate links first. Write the articles that help people choose.

![Five situations matched to a model: affiliate links, an email list, display ads, a digital product, or ads and affiliates when time is short.](/images/guides/blog-monetization-model-comparison/3-which-model-fits-your-blog-now.webp "Match the model to the traffic and topic you have today, not the ones you hope to have.")

**Low traffic, no obvious products.** Skip monetizing for now and build an email list. Ads would earn pennies, and you do not know yet what readers would pay for. The list is the asset that makes every later model work better.

**High traffic, general-interest topic.** Display ads, and it is worth applying to a premium network once you qualify.

**Small audience that trusts you.** A digital product or paid newsletter, once readers have shown you what they want.

**Very little time.** Ads and affiliate links need the least upkeep. A product creates customer support, and that does not stop.

Your topic can rule a model out entirely. With no relevant products, affiliate income stays near zero however good the writing is. And if free content already covers everything readers need, a paid product is a hard sell. In either case, shifting your angle toward a more commercial corner of the topic usually works better than forcing the model.

## What I would do, stage by stage

If I were starting a small blog today, the sequence would look like this — not because it is the only order that works, but because each stage funds and informs the next:

1. **Months 1–3:** Publish the core articles. Add affiliate links only where a reader is genuinely making a decision. Start the email list on day one.
2. **When traffic is steady:** Turn on AdSense, keep the density low, and check the pages still read well on a phone. Keep ads light or off your best affiliate pages.
3. **When readers repeat a question:** Build the smallest paid answer to it — a template, a short guide, a paid newsletter tier — and test it before expanding it.
4. **Once a year:** Revisit the mix. Drop what earns little and costs reader goodwill; double down on what readers actually use.

## Mistakes that cost bloggers money

- **Turning on heavy ads at 200 pageviews a month.** You earn almost nothing and pay for it in reader trust and page speed. The math only starts working with volume.
- **Building the product first.** A course built before an audience exists is a guess with a price tag. Evidence first, product second.
- **Putting every model on every page.** A buyer's guide plastered with ads and a pop-up for your course earns less from all three than it would from one done properly.
- **Depending on one program.** If a single affiliate program is most of your income, a rate cut is a pay cut you did not agree to. Spread the risk as soon as you reasonably can.

## Combining models, and the order most small sites add them

Using more than one model protects you when one of them changes. The usual order: affiliate links from the first relevant article, because there is no traffic requirement and no cost to the reader. Then display ads once traffic is steady, when the income is worth the hit to the reading experience — many sites start with AdSense and move to a premium network later. Then a digital product once demand is clear, because by then you have traffic to launch to and reader questions to build around.

Do not stack everything on every page. A buyer's guide earns from its affiliate links, and heavy ads on that page only pull readers away from them. Many sites keep ads light or off on their best-converting pages and run them on general articles instead.

Sponsored posts and paid communities exist too, but both need an established audience, so they come later. Revisit the mix about once a year. A site with more traffic, a bigger email list and a clearer idea of what readers value has options it did not have at launch.

## Frequently asked questions

### How much traffic do you need to make money blogging?

For affiliate links, very little — the right hundred readers can out-earn ten thousand casual ones. For ads, volume is the whole model: the made-up example above shows why a few thousand pageviews a month earns pocket change at typical-looking rates. For a product, what matters is trust and a proven problem, not raw traffic.

### When should a blog start showing ads?

When traffic is steady enough that the earnings are worth the cost to the reading experience — and when your content comfortably meets the ad network's policies. AdSense sets no traffic minimum, so the decision is economic, not administrative. Premium networks set their own thresholds, listed above.

### Ads vs affiliate marketing — which makes more money?

It depends on the topic more than the effort. Commercial topics with real products usually earn more per reader from affiliate links. High-traffic general topics usually earn more from ads. Most established small blogs run both and let each page do what it is good at.

### Should a small blog sell a digital product?

Only after readers have shown demand — repeated questions, requests, one article that clearly outperforms the rest. Then start with the smallest paid version and let sales, not hope, decide whether to build more.

### Can you combine all three models?

Yes, and most lasting blogs do. The discipline is in the placement: affiliate links on decision pages, ads kept light there, and the product offered where the reader's problem matches it. Combined carelessly, the three models compete with each other on the same page.

## Where to go from here

Pick the one model that matches the traffic and topic you have today, and give it a few months before adding a second. Income from any of these varies a lot between sites and usually builds slowly. If you are still setting up, the guide on [starting a blog that makes money](/guide/how-to-start-a-blog-that-makes-money) covers choosing a topic with monetization in mind, and the [blog content calendar](/guide/annual-blog-content-calendar-guide) will help you plan the articles each model needs. One more thing worth knowing early: a site earning steadily from any of these models becomes an asset in its own right, and [how to sell a content site](/guide/how-to-sell-a-content-site) explains how that value is calculated and how a sale actually runs.

Whichever model you pick first, the programs behind it matter more than the model. [My offers page](/offers) lists every program I actually promote, with honest notes and pricing, and the deeper playbooks for each model are in [The Guide Vault](https://the-guide-vault.vercel.app).
`
  },
  {
    id: 'post-blog-7',
    title: 'Blog Content Calendar: Plan a Year of Posts',
    slug: 'annual-blog-content-calendar-guide',
    excerpt: 'Turn a keyword list into a publishing calendar you can keep: merge duplicates, cluster topics, set a pace from your hours, plan seasons, and copy the template.',
    category: 'Blogging',
    tags: ['Content Calendar', 'Keyword Research', 'SEO Strategy', 'Blogging System'],
    coverImage: '/images/covers/annual-blog-content-calendar-guide.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-06-28',
    updatedAt: '2026-12-01',
    readTimeMinutes: 11,
    difficulty: 'Intermediate',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['blog content calendar', 'how to create a content calendar for a blog', 'how many blog posts per month for a new blog', 'how to plan blog posts for a whole year', 'blog content calendar template for one person', 'how to plan blog content around seasons'],
    metaDescription: 'Turn a keyword list into a calendar one person can actually keep — pace, clusters and seasonality, with a template. Plan your next quarter today.',
    keyTakeaways: [
      'Merge keywords that return the same search results into one article, then tag each article with its cluster.',
      'Set your pace from real hours: weekly hours divided by hours per article, then plan for about three quarters of that.',
      'Finish one cluster before starting the next, and schedule the internal links when each post goes live.',
      'Use Google Trends for timing only; it shows relative interest on a 0–100 scale, not search volume.',
      'Keep one slot a month for updating an older post, and plan in detail only about three months ahead.',
    ],
    content: `
Short answer: a blog content calendar turns a pile of keywords into a decision you have already made. Group the keywords into clusters, merge the phrases that belong in one article, work out a pace from your actual hours, order the clusters, and write the next three months into a simple four-column spreadsheet. The whole setup takes an afternoon, and it removes the "what do I write this week?" stall that quietly kills more blogs than bad writing ever does.

A keyword list tells you what you could write. It does not tell you what to write this week, and that gap is where most blogs stall. This guide assumes you already have a keyword list. If you do not, start with the guide to [starting a blog that makes money](/guide/how-to-start-a-blog-that-makes-money) for the setup, build your list, and come back.

## Step 1: Turn the keyword list into articles, then clusters

A raw keyword list overstates how much you have to write, because several phrases usually belong to one article. "How often to water a snake plant" and "snake plant watering schedule" are the same question. Search both: if the results are mostly the same pages, treat them as one article and pick the clearer phrase as the target query.

Once the list is down to one row per article, tag each row with its parent topic. Rows that share a parent are a cluster: one broad pillar article and the narrower posts that support it. I will not re-teach clustering here, since the guide on [building a topic cluster on a small site](/guide/topical-authority-topic-clusters) covers how to choose and size one.

For the calendar, you only need two things from this step: a list of articles, and a cluster name next to each. Do not skip the merging step to make the list look bigger — a calendar built on duplicate articles produces two posts competing for the same search, which helps neither.

## Step 2: Set a pace you can keep for six months

Google documents no posting-frequency requirement. Its guidance on [creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) goes the other way: it asks whether you are adding a lot of new content mainly because you think it will make the site seem "fresh", and answers that it will not help. So "publish three times a week to rank" is not a rule you need to plan around.

![Three steps for setting a posting pace: time one finished article, count your weekly hours, then divide and plan for about three quarters.](/images/guides/annual-blog-content-calendar-guide/1-work-out-a-pace-from-your-hours.webp "Plan from the hours you actually have, not a number that sounds ambitious.")

My opinion is that a pace you can sustain beats a higher one you abandon. A calendar that assumes four posts a week and collapses in month two leaves you with a few half-finished clusters and nothing to show for the planning.

Work the number out from your hours instead of picking one that sounds ambitious:

1. Estimate how long one finished article takes you, including research, editing, images and publishing. Time your next one if you do not know.
2. Count the hours a week you can reliably give the blog.
3. Divide, then plan for about three quarters of the result. The spare quarter covers the weeks that go wrong — and some weeks always go wrong.

As an illustration: six hours a week and about five hours per article works out to roughly one article a week, so the plan would be three new articles a month with the fourth slot left open. If the hours themselves are the problem, sort that out before you plan anything: a [weekly schedule with protected writing blocks](/guide/solopreneur-operating-system-deep-work-schedule) will do more for your pace than a tighter calendar, and the [process for writing posts faster](/guide/write-blog-posts-faster) shrinks the hours-per-article side of the equation.

## Step 3: Decide the order

Finish one cluster before starting the next. Five articles on one topic that link to each other are more useful to a reader than five articles on five topics, and they are easier to write while the research is still in your head.

### Pillar first, or supporting posts first?

Either order works, because internal links can be added after the fact. Google publishes no guidance preferring one.

![Decision chart: on a new site publish two or three supporting posts before the pillar; if you know the topic well, the pillar can go first.](/images/guides/annual-blog-content-calendar-guide/2-pillar-first-or-supporting-posts-first.webp "Either order works, because internal links can be added after the fact.")

On a new site I would publish two or three supporting posts first. They target narrower queries, they are quicker to finish, and writing them shows you what the pillar needs to cover. Then publish the pillar and go back to add links in both directions. The one thing to avoid is leaving supporting posts orphaned for months, so put the pillar no later than the fourth or fifth slot in the cluster.

If you already know the topic well, writing the pillar first is fine too. Put a "links to add" task on the calendar for the week each new post goes live. [Internal linking](/guide/internal-linking-strategy-guide) is the step that gets skipped when it is not scheduled, and it is too valuable to leave to memory.

## Step 4: Move seasonal articles ahead of their season

Some queries peak at the same time every year, and an article published during the peak has often missed it. A new page needs time to be crawled, indexed and to settle in the results, and nobody can tell you exactly how long that takes for your site.

Google Trends is the free way to check. Enter the query, set the time range to the past five years, and look for a repeating shape. Note the month interest starts to climb, which matters more than the month it peaks.

Be clear about what the chart shows. According to [Google's explanation of Trends data](https://support.google.com/trends/answer/4365533), each point is search interest relative to all searches in that place and time, scaled from 0 to 100. It is a proportion drawn from a sample of searches, so a score of 100 marks the query's own high point and says nothing about how many people searched. Use Trends for timing, and your keyword tool for size.

As a rule of thumb (mine, with no official figure behind it), schedule a seasonal article a month or two before interest starts rising. That can mean pulling one article out of its cluster order, which is fine. Clusters are a default, not a law.

## Step 5: Reserve slots for updating old posts

Once you have a dozen or so articles, some will be out of date or sitting just off the first page. Fixing them often takes less time than writing a new one, so give updates a recurring slot. One a month is a reasonable start.

![Comparison of a real update, which corrects facts, fills gaps and replaces stale examples, with a date-only change Google lists as a warning sign.](/images/guides/annual-blog-content-calendar-guide/3-what-counts-as-an-update.webp "Give updates a recurring slot. One a month is a reasonable start.")

An update means changing the content: correcting facts, filling gaps, replacing stale examples. Google's helpful content guidance specifically lists changing a page's date to make it seem fresh, when the content has not substantially changed, as a warning sign. A real update also gives you something to share again — the updated post can be [repurposed into fresh social pieces](/guide/repurpose-blog-posts-social-media) the same week.

## The calendar template

A spreadsheet is enough. A project board or notes app works too if you already use one, but you do not need a dedicated tool. Four columns cover it:

- **Week:** the publishing week, or an exact date if you prefer.
- **Article and target query:** the working title plus the one query the article has to answer.
- **Cluster:** the parent topic from step 1.
- **Status:** Idea, Outlined, Drafting, Scheduled, Published, or Update.

Here is one month filled in. It is an illustrative example for a made-up houseplant blog at one article a week, with no real search data behind it.

| Week | Article and target query | Cluster | Status |
| --- | --- | --- | --- |
| 1 | How often to water a snake plant ("snake plant watering schedule") | Snake plants | Published |
| 2 | Why snake plant leaves turn yellow ("snake plant yellow leaves") | Snake plants | Drafting |
| 3 | Snake plant care for beginners, the pillar ("snake plant care") | Snake plants | Outlined |
| 4 | Update: refresh the oldest post and add links to the pillar | Snake plants | Update |

If you work on a wider screen, two extra columns earn their place: "links to add" and "notes". Keep everything else, such as search volume and competitor URLs, in your keyword sheet so the calendar stays readable.

## What a quarter looks like

Zoom out one level and the same calendar becomes a quarter plan — still an example, using the same made-up blog:

| Month | Focus | Slots |
| --- | --- | --- |
| Month 1 | Snake plant cluster | 3 new + 1 update |
| Month 2 | Finish snake plants, start low-light plants | 3 new + 1 update |
| Month 3 | Low-light cluster + one seasonal piece pulled forward | 3 new + 1 update |

Twelve slots, ten new articles, two updates, two clusters finished. That is a genuinely productive quarter for a one-person blog, and it fits in six hours a week. Notice what is not in it: no week assumes a burst of motivation, and no month depends on everything going right.

## Mistakes that break calendars

- **Planning a year in detail.** Month nine's plan will be wrong in ways you cannot predict yet. Detail the next quarter; keep the rest as an ordered backlog.
- **Setting the pace from your best week.** Plan from an average week, then take a quarter off the top. A calendar you keep beating feels great; one you keep missing teaches you to ignore it.
- **No update slots.** A calendar that only adds new posts slowly fills the site with aging articles, and the oldest ones are often your best traffic.
- **Treating a missed week as a failed plan.** Move the row forward and keep going. The calendar serves the blog, not the other way round.

## How far ahead to plan

Plan about three months in detail and keep the rest as an ordered backlog. A year-long plan is useful only as a rough sequence of clusters, because the specifics will change once you can see which articles get impressions in Google Search Console.

At the end of each quarter, spend an hour on it. Move unfinished rows forward, drop topics that no longer fit, and check whether you hit your pace. If you missed it two months running, lower the pace before you add anything new. A smaller calendar you actually complete beats an ambitious one you abandon, every single time.

## Frequently asked questions

### How many blog posts per month does a new blog need?

There is no required number — Google publishes no posting-frequency rule. What matters is a pace you can hold for six months or more. For most one-person blogs with a few hours a week, that works out to two to four solid articles a month, plus an update.

### How do I create a content calendar for a blog?

Merge your keyword list into one row per article, tag each with a cluster, set your pace from your weekly hours, order the clusters, and write three months into a spreadsheet with week, article, cluster and status columns. The template above is the whole system.

### Should I plan blog content around seasons?

Only where your topics genuinely have seasons. Check five years of Google Trends data; if interest repeats a climb at the same time each year, schedule that article a month or two before the climb starts. If the line is flat, ignore seasonality and follow your clusters.

### What if I fall behind on my calendar?

Move the unfinished rows forward and lower the pace if it happens twice in a row. Falling behind usually means the pace was set from an optimistic week, not that you lack discipline. Never "catch up" by publishing several rushed posts at once — the quality drop costs more than the gap.

### Can I use a calendar tool instead of a spreadsheet?

Yes — any tool you already open daily beats a dedicated app you forget. The system is the four columns and the quarterly review, not the software. If a tool adds friction to moving a row, it is the wrong tool.

## Start with one cluster

Do not schedule the whole keyword list. Pick the cluster with the easiest queries, fill in four to six weeks using the template above, and publish the first row. When you sit down to write it, the [repeatable process for drafting articles](/guide/write-blog-posts-faster) will help you keep the pace you just set — and once posts are live, [repurposing each one into social pieces](/guide/repurpose-blog-posts-social-media) gives every slot on the calendar a second life.
`
  },
  {
    id: 'post-blog-8',
    title: 'Imposter Syndrome as a New Blogger: What Actually Helps',
    slug: 'overcome-imposter-syndrome-creators',
    excerpt: 'You do not need to feel like an expert to publish. Test whether the doubt points at a real gap, claim only what is true, and build evidence one small post at a time.',
    category: 'Blogging',
    tags: ['Creator Mindset', 'Imposter Syndrome', 'Publishing Confidence'],
    coverImage: '/images/covers/overcome-imposter-syndrome-creators.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-06-24',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['imposter syndrome as a blogger', 'how to stop feeling like a fraud as a new blogger', 'is it normal to feel unqualified to blog', 'how to publish when you feel like an imposter', 'why do new bloggers compare themselves to experts', 'how to write with confidence as a beginner'],
    metaDescription: 'Feeling like a fraud publishing your first posts? Learn to tell useful doubt from noise and honest ways to keep writing anyway. Read this before you quit.',
    keyTakeaways: [
      'Ask what specifically would make the post ready. If you can name a gap, fix it; if you cannot, publish.',
      'Claim only what is true: write from what you have done or learned and say what you have not tested.',
      'Narrow the topic until it is something you know completely, and publish small posts.',
      'Save reader replies and compare new posts with your own earlier ones, not with established creators.',
      'Persistent anxiety or low mood that affects daily life is worth raising with a doctor or mental-health professional.',
    ],
    content: `
Short answer: you do not have to feel like an expert before you publish, and you should not pretend to be one. Write about what you have actually done or learned, say plainly what you have and have not tested, and let the feeling shrink as your published work and your readers' replies pile up. Trying to argue yourself into confidence first rarely works, because there is nothing yet for the confidence to rest on.

If you have a draft sitting unpublished because a voice keeps asking "who am I to write about this?", you are dealing with what most people call imposter syndrome. It is a normal reaction to putting your name on something public, and it does not mean you should stop. I still hear that voice, by the way. It has just learned that I publish anyway.

## What imposter syndrome is, and what it isn't

The idea has a specific origin. Psychologists Pauline Clance and Suzanne Imes described the "impostor phenomenon" in a 1978 paper about high-achieving women who, despite real accomplishments, believed they were not actually capable and had fooled the people around them. The term has since been used far more broadly than that original group.

Two things are worth knowing about it. First, it is not a clinical diagnosis. It is [not listed as a disorder in the DSM-5 or the ICD-10](https://link.springer.com/article/10.1186/s43045-025-00512-2), the manuals clinicians use; it is a name for a pattern of thoughts. Second, the original idea describes people whose doubt does not match their track record. A new blogger is in a slightly different spot: you do not have a track record yet, so some of your doubt is simply accurate. That is fine, and it changes what you should do about it — you do not need a mindset fix, you need a method for publishing honestly while the track record builds.

## Check whether the doubt is pointing at something real

Before you treat the feeling as noise, ask what, specifically, you would need to do to feel ready to publish this post.

![Decision chart: if you can name what you need to do before publishing, do it; if you can't and the post is accurate, publish it.](/images/guides/overcome-imposter-syndrome-creators/1-is-the-doubt-pointing-at-something-real.webp "Useful doubt points at a specific gap. Vague doubt about an accurate post is a reason to publish.")

If you can name it, do it. Maybe there is a claim you have not checked, a step you described but never tried, or a section you paraphrased from someone else without really understanding it. That kind of doubt is useful. It is your judgment telling you the post is not finished.

If you cannot name anything, and the post is accurate and honest about what you know, then more research will not help. You will just keep polishing a draft that was ready a week ago. Publish it.

This one test is worth memorizing, because it splits every wobble into two kinds with two different responses:

| The doubt sounds like | It usually means | The response |
| --- | --- | --- |
| "I haven't actually tried step 3" | A real gap | Try it, or say in the post that you haven't |
| "This statistic might be wrong" | A checkable fact | Check it against the source, then publish |
| "Real experts will laugh at this" | Comparison, not information | Publish; experts are not your first readers |
| "Who am I to write about this?" with nothing behind it | The general feeling | Publish; this is the feeling, not a finding |
| "This contradicts what I wrote last month" | A consistency problem | Fix one of the two posts, openly |

## "Who am I to write about this?" has a practical answer

Most advice treats this question as a confidence problem. I think it is better treated as a question about what you are claiming.

![Four cards: write from what you've done, say what you have and haven't tested, document instead of posing, and be honest about your level.](/images/guides/overcome-imposter-syndrome-creators/2-claim-only-whats-true.webp "You feel like a fraud when a post implies more than you can back up, so close the gap from that side.")

You feel like a fraud when the post implies more than you can back up. So close that gap from the other side: claim only what is true.

- **Write from what you've done or learned.** "Here's how I set up my first blog and what confused me" is a post you're fully qualified to write. "The definitive guide to blogging" isn't, yet.
- **Say what you have and haven't tested.** If you compared two tools by reading their documentation rather than using both, say so. Readers can work with that. What they can't work with is a confident recommendation that turns out to be a guess.
- **Document instead of posing.** A record of what you tried, what happened and what you'd do differently is useful to the person one step behind you, and it doesn't require you to be an authority.
- **Be honest about your level.** One line is enough: how long you've been doing this and where your information comes from. Don't inflate it, and don't bury the post in apologies either.

This is the ethical way to write, and it also lines up with what Google asks for. Its [guidance on helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) asks whether a page shows "first-hand expertise and a depth of knowledge", giving the example of having actually used a product or visited a place, and says that of experience, expertise, authoritativeness and trust, "trust is most important." A modest post that is accurate about its own limits fits that better than one that performs expertise. It is also harder to copy, which matters more now that generic articles are cheap to produce; the guide to [competing with AI content as a small site](/guide/building-a-moat-in-the-age-of-ai) goes into that.

## Why the comparison trap makes it worse

New bloggers rarely compare themselves with other new bloggers. They compare their third post with the polished output of someone in year five — someone with an editor's instincts built over hundreds of articles, a back catalogue, and an audience that forgives their misses.

That comparison contains no information about you. It compares your beginning with someone else's highlight reel, on a topic where they also once had a third post they were embarrassed by. You just never saw it, because beginners' early work is invisible — which, if you think about it, is quietly good news for your own early work too.

A fairer comparison set exists: people writing about your topic at roughly your stage. Read them to learn, and notice that their posts have gaps too. Everyone's do. The gap between their published post and a perfect post did not stop them, and it is not a standard anyone is actually being held to.

## Habits that make the feeling quieter over time

None of these make the doubt disappear. They give you evidence, and evidence is what the feeling responds to.

![Checklist of five habits: publish small, narrow the topic, keep a record of reader replies, compare against your own earlier work, and fix mistakes openly.](/images/guides/overcome-imposter-syndrome-creators/3-habits-that-build-evidence.webp "These don't make the doubt disappear. They give it evidence to respond to.")

**Publish small.** A 600-word post answering one narrow question is easier to get right and easier to stand behind than a giant guide. If structure is what slows you down, a [repeatable writing framework](/guide/write-blog-posts-faster) takes some of the decisions off your plate.

**Narrow the topic until you do know it.** "Email marketing" is too big for anyone to feel sure about. "How I set up a welcome email for a brand-new list" is something you can know completely. Narrow topics are also where a new site has a realistic chance of being found, so this pairs well with [looking for low-competition keywords](/guide/low-competition-keyword-research).

**Keep a record of reader replies.** Save the comments, emails and messages where someone says a post helped, in a folder or a note. It's easy to wave these off when they arrive and forget them a week later. Reading back through actual words from actual readers is more convincing than telling yourself you're doing fine.

**Compare yourself to your own earlier work.** Your first ten posts next to an established creator's last ten isn't a fair comparison. Your tenth post next to your first one is, and it usually shows progress you hadn't noticed.

**Fix mistakes in the open.** You will get something wrong eventually. Correct it, note the update, and move on. Knowing you'll handle errors that way takes some of the pressure off getting every post perfect.

Expect the feeling to come back when you try something new, such as a different topic, a first video or a first paid product. The same approach applies there: shrink the claim to what you can back up, and publish the small honest version.

## A publishing ladder for the first month

If "just publish" feels like being told to jump, use a ladder instead. Each rung is a complete, honest post — just smaller stakes:

1. **Week 1:** One narrow how-to from something you did this month, under 800 words.
2. **Week 2:** A "what I tried and what happened" post, with the result stated plainly, good or bad.
3. **Week 3:** A comparison of two things you have genuinely used, with your pick and your reasoning.
4. **Week 4:** Answer, in a post, the question a reader or friend actually asked you.

By the end of the month you have four published posts, at least one reader reaction, and a much clearer sense of what you can claim. That is the track record the confidence was waiting for. If you don't have a site yet, the ladder sits on top of the [step-by-step blog setup](/guide/how-to-start-a-blog-that-makes-money) — set up first, then climb.

## When it's more than nerves about publishing

Ordinary self-doubt about a new blog is uncomfortable but manageable. If anxiety or low mood is persistent, or it's getting in the way of sleep, work or daily life beyond your blog, please talk to a doctor or a mental-health professional. That's a sensible thing to do, and an article about blogging can't stand in for it.

## Frequently asked questions

### Is it normal to feel unqualified to blog?

Completely. The feeling is so common it has a name and a research literature going back to 1978, and it shows up in experienced professionals as much as beginners. Feeling unqualified and being unqualified are different things — the test above, naming the specific gap, is how you tell them apart on any given day.

### How do I publish when I feel like an imposter?

Shrink the claim until it's true and shrink the post until it's finishable. Write "how I set up my first welcome email" instead of "the ultimate guide to email marketing", state what you haven't tested, and publish that. The feeling usually quiets after the post is out and nothing bad happens — because nothing bad happens.

### Do I need credentials or experience to start a blog?

No. You need honesty about the experience you do have. Readers and search engines both respond to first-hand detail — what you tried, what it cost, what went wrong — and a beginner documenting real attempts has that in a way a content farm summarizing other sites does not.

### What if someone more expert criticizes my post?

Then you get a free review. If they're right, fix the post and note the correction — that builds more trust than never being wrong. If they're unkind but wrong, you still have an accurate post. Either way, the feared outcome turns out to be survivable, which is the lesson the feeling never believes in advance.

### Does imposter syndrome ever go away?

For most people it fades in a specific area as evidence accumulates, then reappears when they start something new. Treat it as a sign you're at the edge of what you've done before — which is where the interesting posts live — rather than as a verdict on whether you belong.

## Start with one small, honest post

You don't need to settle whether you're "qualified" in general. Pick one narrow thing you've done or learned, write it up with your limits stated, and publish it. The voice asking who you are to write this will not be argued away — but it does get quieter every time a published post proves it wrong.
`
  },
  {
    id: 'post-blog-9',
    title: 'Guest Posting for Backlinks: What Still Works Safely',
    slug: 'guest-posting-strategy-backlinks-traffic',
    excerpt: 'Guest posting still works for reaching readers, not for collecting links. Where Google draws the line, how to vet a site in ten minutes, and a pitch email you can copy.',
    category: 'Blogging',
    tags: ['Guest Posting', 'Link Building', 'Backlinks', 'Outreach'],
    coverImage: '/images/covers/guest-posting-strategy-backlinks-traffic.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-06-19',
    updatedAt: '2026-12-01',
    readTimeMinutes: 11,
    difficulty: 'Intermediate',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['guest posting for backlinks', 'does guest posting still work for SEO', 'how to find sites that accept guest posts', 'what to write in a guest post pitch email', 'is guest posting against Google’s rules', 'how many backlinks can one guest post get'],
    metaDescription: 'What Google’s spam policy actually says, how to pick sites worth writing for, and a pitch email you can copy. Send your first pitch this week.',
    keyTakeaways: [
      'Guest post to reach a relevant audience; treat any link as a byproduct, not the goal.',
      'Do not pay for followed links or trade links for publication. Paid or exchanged links need rel="sponsored" or rel="nofollow".',
      'Use your name or site name as anchor text and keep the main link in an honest author bio.',
      'Vet a site by reading it: one topic, real editing, signs of readers, no price list for links. Ignore DA/DR cut-offs.',
      'Expect referral visitors and editor relationships more than a ranking change.',
    ],
    content: `
Short answer: guest posting still works if what you want is readers. Writing a useful article for a site your audience already reads puts your name in front of them, sends some of them your way, and can start a working relationship with an editor. It does not work as a link machine — placing lots of articles on other sites mainly to collect keyword-anchored links is link spam under Google's rules, and so is paying for a link that passes ranking credit.

So the whole strategy comes down to one discipline: treat the link as a small byproduct and the audience as the goal. Do that, and you stay on the right side of Google's line, you write better articles, and — not coincidentally — you get invited back. Here is where the line is, how to find sites worth writing for, how to judge them in ten minutes, and a pitch email you can copy.

## Where Google draws the line

[Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) define link spam as creating links "primarily for the purpose of manipulating search rankings." The examples on that page that touch guest posting are:

![Comparison of guest posting practices Google allows, like labelled sponsored posts, against link spam such as paid followed links and keyword anchors.](/images/guides/guest-posting-strategy-backlinks-traffic/1-guest-posting-vs-link-spam.webp "Treat the link as a small byproduct and the audience as the goal.")

- Exchanging money, goods or services for links, or for posts that contain links.
- Excessive link exchanges ("Link to me and I'll link to you").
- Advertorials or native advertising where payment is received for articles with links that pass ranking credit.
- Links with optimized anchor text in articles, guest posts or press releases distributed on other sites.

Paid placements aren't banned. The same page says buying and selling links is a normal part of advertising and sponsorship, and that it isn't a violation as long as those links carry a rel="sponsored" or rel="nofollow" attribute. Google's guide to [qualifying outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) explains the attributes. So a sponsored post is fine when it's labelled as one and its links are qualified. A paid post dressed up as an editorial one, with a normal followed link, is the violation.

There's a second policy that matters more to the site hosting you. "Site reputation abuse" covers third-party content published on a host site mainly because of that host's already-established ranking signals. Google lists ordinary editorial pieces and properly disclosed native advertising as things that are not abuse. A real publication running your article for its own readers is fine. A site that rents out its domain to anyone with a keyword to rank is the target of that policy, and it isn't somewhere you want your name.

Google says sites that violate these policies may rank lower or not appear at all, and that it enforces them through automated systems and human review, which can end in a manual action.

In practice that leaves a short list of rules:

1. Write only for sites whose readers overlap with yours.
2. Don't pay for a followed link, and don't trade links as the price of publication.
3. Link to yourself the way you'd link to anyone: your name or site name in the bio, and a plain descriptive link in the body only if it helps the host's reader.
4. Accept whatever link attribute the host uses. Many sites nofollow contributor links, and people can still click them.
5. Keep it occasional. A handful of good articles a year is a writing habit. Dozens of near-identical ones is a campaign.

## How to find sites worth writing for

Start with the sites you already read in your niche and the newsletters you actually open. You know their audience and tone, and you can tell whether your idea would fit. This sounds obvious, and it eliminates most of the bad options immediately — the sites you'd enjoy writing for are rarely the ones selling placements.

Then look at where people in your field have been published. Search a writer's name in quotes along with a phrase like "guest post" or "contributor", and check the "as seen in" lines on their about pages. That gives you a list of sites that take outside writers and already publish your subject.

Check for a contributor or submissions page, usually linked in the footer. If there isn't one, an email to the editor is still reasonable for a site that clearly runs bylined outside pieces.

I'd skip searching for "write for us" plus your keyword. Those results lean heavily towards sites that exist to publish guest posts, and that's the group you're trying to avoid.

## How to judge a site before you pitch

Ten minutes of reading the site is enough. These are the things to look for.

![Decision chart asking whether you would still write for a site if it put a nofollow on your link, with yes meaning a good target and no meaning walk away.](/images/guides/guest-posting-strategy-backlinks-traffic/2-the-nofollow-test.webp "Authority scores are estimates from SEO tool companies. Google doesn't use them.")

| Check | Good sign | Walk away if |
| --- | --- | --- |
| Topic focus | One subject area, covered consistently | Casino, crypto, plumbing and pet posts side by side |
| Who writes | Named staff or regular authors, with bios | Nearly every post is by a different one-off guest |
| Editing | Guidelines that ask for quality; editors request changes | "Publish within 24 hours", no edits |
| Audience | Comments, a newsletter, active social accounts | No sign anyone reads it |
| Money | No fee, or a clearly labelled sponsored option | A price list for "dofollow" links |
| Outbound links | Links that help the reader | Keyword-anchored links to unrelated businesses in most posts |

A note on authority scores. Domain Authority, Domain Rating and similar numbers are estimates made by SEO tool companies, and Google doesn't use them. There's no score that makes a site worth writing for, link sellers like to quote them, and they can be gamed. Use them as a rough hint at most, and trust what you see on the site.

One more test I find useful: if this site put a nofollow on your link, would you still want to write for it? If yes, it's a good target. If the answer is no, the link was the only reason you were there, and the editor will probably be able to tell.

## A pitch email you can copy

Editors get a lot of pitches, and most are obviously mass-mailed. Yours needs to show that you read the site, offer one specific idea, and be easy to answer. Keep it under 150 words or so.

> Subject: Pitch: [working headline]

> Hi [editor's first name],

> I've been reading [site] for a while, and your piece on [specific article] made me think about [the gap or follow-up question it left open].

> I'd like to write "[working headline]" for your readers. It would cover [point one], [point two] and [point three], with [a worked example, screenshots or data you actually have].

> I write about [topic] at [your site]. Two recent pieces: [link] and [link].

> If it's not a fit, no problem. I can send an outline or a full draft, whichever you prefer.

> Thanks, [your name]

Before you send it, read the site's guidelines and follow them to the letter, including word count and format. Confirm they haven't already published your idea. Send one polite follow-up after a week or so, then let it go — a second follow-up converts nobody and costs you the relationship. If you pitch brands as well as editors, the same structure works for [asking a company for a direct affiliate deal](/guide/find-direct-brand-affiliate-deals).

## What to write once you get a yes

Write the article for their readers, at the depth and in the tone the site already uses. Bring something they don't have yet: a process you can explain step by step, an example, or a point of view on a question their existing posts leave open. If you tend to stall on drafts, a [repeatable structure for writing articles](/guide/write-blog-posts-faster) helps you deliver on time, and editors notice who does.

![Checklist for writing a guest post: match the host's tone, add something new, send original work, use plain anchor text and put the honest link in your bio.](/images/guides/guest-posting-strategy-backlinks-traffic/3-writing-the-accepted-guest-post.webp "Exact-match keyword anchors are the pattern Google's policy names.")

Give them original work. Don't send the same article to several sites, and don't hand over a reworded copy of something already on your blog.

Link to their relevant articles and to good outside sources. Link to your own site in the body only if a reader would want that page at that moment, and use plain anchor text such as your site name or a description of what's there. Exact-match keyword anchors are the pattern Google's policy names.

Your author bio is where the honest link goes: who you are, what you write about, and where to find you. Point it at the page a new reader should see first, which is often a strong guide or your newsletter signup, not your homepage.

If money, a free product or a link swap is part of the arrangement, tell the editor it should be labelled and the links qualified. On your own site, paid relationships also need a clear disclosure for readers, which is covered in the guide to [writing an affiliate disclosure that meets FTC rules](/guide/affiliate-disclosure-ftc-compliance-guide).

## Mistakes that get pitches deleted

- **Pitching a topic the site covered last month.** Five minutes of searching their archive saves you the embarrassment and the editor the eye-roll.
- **Offering five topics at once.** It reads as a menu from someone who doesn't care which one lands. One idea, well matched, beats a buffet.
- **Leading with your link requirements.** Any sentence about anchor text or followed links in a first pitch tells the editor exactly why you're writing, and it isn't for their readers.
- **Sending the finished article uninvited to a big site.** Most editors want to shape the piece. Pitch first, write second — unless their guidelines say otherwise.
- **Disappearing after publication.** Share the piece, answer comments, thank the editor. The second article is where the real value starts.

## What to expect from a guest post

Expect a burst of visitors from that site in the first days, and then a trickle for as long as the article keeps getting read. How many depends on the host's audience and how well your topic matches it. Some posts send very few. Check your analytics for referral visits from that domain, and look at what those visitors did after they arrived — a small number who join your email list is worth more than a large number who bounce.

Don't expect a ranking jump. Google doesn't say how much weight any single link carries, a nofollowed link is one you've asked it not to count, and no one can promise a result from one article. If your pages aren't ranking, the work on your own site matters far more: covering your topic thoroughly enough to [build topical authority](/guide/topical-authority-topic-clusters) and fixing the basics in the [SEO checklist](/guide/seo-checklist).

The benefit that lasts is the relationship. A second article for the same site is easier to land than the first, and editors who trust you tend to mention you to others. Measured over a year, a handful of good placements on sites your readers trust is a real channel — just not a shortcut.

## Frequently asked questions

### Does guest posting still work for SEO?

It works for reaching readers, which is the honest version of the benefit. As a pure link-building tactic it sits inside Google's link spam definition when the links are the point — especially paid followed links and keyword-anchored ones. Guest post for the audience and the relationship; treat any ranking effect as a bonus nobody promised you.

### Is it OK to pay for a guest post?

You can pay for a sponsored post, but it has to be labelled as sponsored and its links need rel="sponsored" or rel="nofollow". Paying for a followed link breaks Google's policy, and both sites carry the risk. A site that sells followed links to you is selling them to everyone else too.

### How do I find sites that accept guest posts?

Start with sites you already read, then trace where writers in your field have been published — their bylines and "as seen in" pages point to sites that take contributors. Check footer links for contributor or submissions pages. Avoid "write for us" search results as your main source; they skew toward sites built to sell placements.

### How many backlinks can one guest post get?

Usually one author-bio link, plus a body link if it genuinely helps the host's readers. That's the healthy pattern. A guest post stuffed with links to your site reads as advertising, and editors either strip them or decline the piece.

### Should I accept guest posts on my own site?

Only ones you'd have been glad to publish with no link in them. Edit them like your own work, qualify any link that involves payment or a swap, and turn down the "we'll pay for a dofollow post" emails. Once your site is filling up with unrelated third-party articles, it's the kind of host the site reputation abuse policy describes.

## Start with one site

Pick one site you already read, find the gap in what it has published, and send one specific pitch this week. One good placement beats a month of planning ten mediocre ones. And make sure the readers who come back with you land on something solid: if your own blog is still thin, fix that first with the [step-by-step guide to starting a blog that can make money](/guide/how-to-start-a-blog-that-makes-money), then pitch from strength.
`
  },
  {
    id: 'post-blog-10',
    title: 'Free Blog Images: Where to Get Them and Stay Legal',
    slug: 'free-blog-graphics-and-photography-guide',
    excerpt: 'Where to find free images you can legally use on a blog that earns money, what the licenses actually allow, how to make your own graphics, and how to optimize them.',
    category: 'Blogging',
    tags: ['Visual Design', 'Graphics', 'Canva', 'Blogging Tools'],
    coverImage: '/images/covers/free-blog-graphics-and-photography-guide.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-06-14',
    updatedAt: '2026-12-01',
    readTimeMinutes: 11,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['free images for blogs', 'where to get free images for a blog legally', 'can you use Unsplash photos on a monetized blog', 'are Pexels and Pixabay images free for commercial use', 'how to optimize images for blog SEO', 'what happens if you use a copyrighted image on a blog'],
    metaDescription: 'What Unsplash, Pexels, Pixabay and Creative Commons licenses really allow on a monetized blog, plus how to optimize images. Source photos safely today.',
    keyTakeaways: [
      'Unsplash, Pexels and Pixabay allow commercial use without attribution, but each has limits, so read the license page before relying on it.',
      'A free-photo license does not clear the people, logos or trademarks shown in the picture, so avoid using them in ways that imply endorsement.',
      'Do not copy images from Google Images or other sites, and skip Creative Commons NC images on a blog that earns money.',
      'Charts, annotated screenshots and simple diagrams you make yourself add more to a post than generic stock photos.',
      'Use descriptive file names and alt text, resize and compress, export WebP or AVIF, set width and height, and lazy-load only images below the fold.',
    ],
    content: `
Short answer: you can illustrate a blog for nothing, legally. Unsplash, Pexels and Pixabay all let you use their photos on a commercial site without paying or crediting anyone, and a free design tool plus your own screenshots will cover most of the rest. The part people get wrong is the license — "free to download" and "free to use on a blog that earns money" are different things, and an image copied from a Google search is usually neither.

So this guide starts with what each free source actually allows, then covers the traps that look safe but aren't, how to make simple graphics of your own that no other site has, and how to stop images slowing your pages down.

One caveat first: this is a plain-English summary, not legal advice, and licenses change. Everything below reflects each site's own license page at the time of writing. Read the page yourself before you rely on it — that habit matters more than any summary, including this one.

## Where free blog images are safe to get

Three big libraries have similar terms. All three allow commercial use and none requires attribution, though each says credit is appreciated.

| Source | What's allowed | Main limits |
| --- | --- | --- |
| Unsplash | Download, modify and use, including commercially | No compiling its images into a similar or competing service |
| Pexels | Use and modify for free | No selling unaltered copies, no reselling on other stock sites |
| Pixabay | Use and modify for free | No selling or distributing the content on its own, unchanged |

The [Unsplash license](https://unsplash.com/license) is the shortest. It grants a broad right to use images for free, commercial purposes included, and carves out one thing: building a competing image service from them. Unsplash's help pages add that it doesn't offer a license for selling prints or products with its images printed on them. Images marked Unsplash+ are a paid tier with a separate license.

The [Pexels license](https://www.pexels.com/license/) spells out more. You can't sell unaltered copies (as a poster or print, say), you can't redistribute the photos on other stock or wallpaper platforms, identifiable people can't be shown in a bad light or offensively, and you can't imply that the people or brands in a photo endorse your product.

Pixabay's [content license summary](https://pixabay.com/service/license-summary/) is similar: no selling the content standalone, no misleading use, and no commercial use of images showing recognizable trademarks, logos or brands in connection with goods and services.

### What these licenses don't cover

They cover the photographer's copyright. They don't clear the rights of whoever or whatever is in the picture.

Unsplash says this directly in its help centre: recognizable people have rights over commercial use of their likeness, a logo on someone's T-shirt may be trademarked, and it can't guarantee every upload has a model release. For a blog, that means a photo of a stranger is fine as general illustration and a bad choice next to "this is who uses our product" or a sensitive topic like debt or illness. If a photo features a visible brand, pick a different one.

It's also worth saving the image's page URL and the download date somewhere. If a photo is later removed or the terms change, you'll have a record of where it came from. A simple spreadsheet with the image name, source page and date takes minutes and settles arguments you never want to have from memory.

## Creative Commons in one minute

Plenty of images on Wikimedia Commons, Flickr and elsewhere carry a [Creative Commons license](https://creativecommons.org/share-your-work/cclicenses/). The letters tell you what you can do:

![Reference grid of Creative Commons terms CC0, BY, SA, NC and ND, what each requires, and how each fits a monetized blog.](/images/guides/free-blog-graphics-and-photography-guide/1-creative-commons-letters-at-a-glance.webp "On a blog with ads or affiliate links, NC images are the ones to skip entirely.")

- **CC0:** the creator has waived their rights. No credit needed.
- **BY:** you must credit the creator. CC BY allows commercial use and editing.
- **SA:** if you adapt it, you share your version under the same terms.
- **NC:** non-commercial use only. Creative Commons defines that as not primarily intended for commercial advantage or monetary compensation.
- **ND:** no adaptations. Use it as it is.

For a blog that runs ads or affiliate links, I'd avoid NC images altogether. Whether a monetised blog counts as non-commercial is exactly the argument you don't want to have. ND is a problem too if you plan to add text or combine the image into a graphic, because that goes beyond using it unchanged.

When credit is required, give it properly: title, creator, source link and the license name. Put it where a reader can find it — a caption or an image credits section — not in tiny text you hope nobody reads.

## Three things that aren't as safe as they look

**Images from Google Images or someone else's site.** Google shows you images; it doesn't license them. Most are copyrighted by default, and adding a "source" credit doesn't change that. The usage-rights filter helps you find licensed images, but check the license on the page that hosts the image, not in the search results.

**"Royalty-free."** This means you don't pay a royalty each time you use the image. It usually still means paying once for a license, and that license has its own terms. Royalty-free is a pricing model, not a permission slip.

**Screenshots of software and websites.** Tutorial and review screenshots are common practice, and in the US they're often defended as fair use. Fair use isn't a rule you can look up, though. The US Copyright Office notes that courts decide it case by case. Keep the risk low by capturing only what the reader needs, adding your own commentary, checking whether the company publishes brand or press guidelines, and blurring anyone's personal data.

A fourth one, while we're here: **images from a previous designer, client or employer.** If someone made or bought images for a project you worked on, the license usually belongs to them, not to you. Ask before you reuse them on your own site.

## Using AI-generated images

AI image tools are a reasonable option for abstract or decorative images, with three checks.

![Checklist for AI-generated blog images: read commercial terms, avoid real people and logos, don't assume ownership, ask if it adds value.](/images/guides/free-blog-graphics-and-photography-guide/2-checks-before-using-an-ai-image.webp "AI tools suit abstract or decorative images, as long as the terms and subject matter are clear.")

Read the tool's terms for commercial use. Some plans allow it and some don't, and the terms differ between tools and between free and paid tiers.

Don't generate real people or brand logos. A convincing image of a real person raises likeness and deception problems, and a generated logo is still someone's trademark.

Don't assume you own the result. The US Copyright Office's [2025 report on AI and copyrightability](https://www.copyright.gov/ai/) concluded that AI output can be protected only where a human author has determined enough of the expressive elements, and that prompts alone don't get you there. In practice, you may not be able to stop someone copying a purely AI-generated image. Other countries treat this differently, and the law is still moving.

I'd also be honest with yourself about value. A generated "person at laptop" adds as little to an article as the stock version does.

## Make your own graphics instead of decorating with stock

The most useful image in a post is usually one nobody else has. It explains something, and it can't turn up on another site.

![Four kinds of original blog graphics: charts from your own data, annotated screenshots, simple diagrams and your own photos.](/images/guides/free-blog-graphics-and-photography-guide/3-graphics-nobody-else-has.webp "The most useful image in a post explains something and can't turn up on another site.")

- **Charts from your own data.** Any spreadsheet app can produce a clean bar or line chart. Label the axes, cut the gridlines, and say where the numbers came from.
- **Annotated screenshots.** An arrow and a short label on the exact button beats a paragraph describing where to click.
- **Simple diagrams.** Boxes and arrows for a process, or a two-column comparison. Sketch it on paper first so you know what it needs to say before you open a tool.
- **Your own photos.** For reviews and hands-on tutorials, a phone photo taken near a window against a plain background is more convincing than a studio shot from a library.

For tools, Canva has a free plan with templates sized for blog and social formats, and Figma has a free Starter plan if you want more control. Both limit some features and content to paid plans, so check what's included before you build a workflow around one. One more caution with template tools: some of their stock elements carry their own license limits inside the tool, so a graphic built from a template isn't automatically cleared just because the tool let you export it.

Whatever you use, pick two or three colors and one or two fonts, save a template, and reuse it. A site where the graphics share a style looks more considered than one with a different look on every post, and a template means you aren't redesigning each time. This is part of the wider set of [layout and readability choices](/guide/blog-layout-ux-reader-retention) that decide whether people keep reading.

If you share posts on Pinterest, a vertical graphic with a readable headline is worth making from the same template — it takes two extra minutes while the files are open. The [Pinterest traffic guide](/guide/pinterest-affiliate-marketing-traffic-guide) covers pin design in more detail, and the guide to [repurposing posts for social media](/guide/repurpose-blog-posts-social-media) shows how the same graphics get reused across platforms.

Quick disclosure: some links in this article are affiliate links — if you buy through them I may earn a commission at no extra cost to you.

The same make-your-own logic extends to video. If a post would work better explained than decorated, InstaDoodle turns a script into a whiteboard doodle video in the cloud — a hand draws the elements on screen while the voiceover plays, with no filming or drawing skills needed from you. [See how InstaDoodle works](/go/blog-instadoodle).


## Image SEO and page speed basics

Large, unoptimized images are one of the easiest ways to slow a page down. These steps cover most of the fix.

1. **Name the file for what it shows.** Google's own example is that "my-new-black-kitten.jpg" beats "IMG00023.JPG".
2. **Write alt text that describes the image.** It's read aloud by screen readers and used by search engines. "Bar chart comparing monthly page views before and after a redesign" is useful. A string of keywords isn't, and [Google's image guidelines](https://developers.google.com/search/docs/appearance/google-images) warn that stuffing alt text can get a site treated as spam.
3. **Resize before you upload.** If your content column is 800 pixels wide, a 4,000-pixel photo is wasted bandwidth. Export at roughly the largest size it will display, or up to double that for sharp screens.
4. **Use a modern format.** WebP is smaller than JPEG or PNG at similar quality, and AVIF is often smaller again. Google Search indexes both.
5. **Compress.** Most design tools have a quality slider on export. Lower it until you can see the difference, then go back a step.
6. **Set width and height.** With both attributes on the image, the browser reserves the space and the text doesn't jump when the image arrives.
7. **Lazy-load images further down the page.** The loading="lazy" attribute delays off-screen images. Don't put it on the image at the top of the post, because that slows down the thing readers see first.

Many blog platforms handle some of this for you, such as resizing and lazy-loading, so check what yours already does. If the terms here are new, the [Core Web Vitals guide](/guide/core-web-vitals-optimization-guide) explains how images affect loading and layout-shift scores.

## Frequently asked questions

### Can you use Unsplash photos on a monetized blog?

Yes. The Unsplash license allows commercial use without payment or attribution. The limits are about what the photo shows and what you do with it: don't imply the people or brands pictured endorse you, don't use recognizable people in misleading ways, and don't build a competing image service from the library.

### What happens if you use a copyrighted image on a blog?

The realistic outcomes range from nothing, to a takedown request, to a demand for a license fee — stock agencies and photographers do send invoices for unlicensed use, sometimes long after publication. "I found it on Google" and "I credited the source" are not defenses. Removing the image when asked is the floor, not a guarantee of no bill.

### Are Pexels and Pixabay images really free for commercial use?

Yes, under their own licenses, which both allow commercial use and modification without attribution. Their main restrictions are about selling or redistributing the images themselves, and about misleading use of the people and brands in them. Read the license page once, save the date you did, and you're on solid ground.

### How do I credit a Creative Commons image correctly?

Give the title of the work, the creator's name, a link to the source, and the name of the license (with a link to it). If you changed the image, say so. And check the letters first: on a blog with ads or affiliate links, skip NC images entirely, whatever the credit line says.

### Should I use AI-generated images on my blog?

For abstract or decorative images, yes, if your tool's terms allow commercial use. Avoid generated images of real people or logos, and remember you may not own the result in the way you'd own a photo you took. Where an image needs to prove something — a product, a result, a place — use a real photo or your own graphic instead.

## Start with the images you already have

Go through your five most-visited posts and check where each image came from. Replace anything you can't trace to a license, swap one decorative stock photo for a chart or annotated screenshot, and fix the file names and alt text while you're there. To look at the rest of the page at the same time, the [one-hour SEO audit](/guide/diy-seo-audit-1-hour-guide) is the natural next step — and if you're starting from zero, the [guide to starting a blog](/guide/how-to-start-a-blog-that-makes-money) puts images in their proper place: after the first articles exist.
`
  },
  {
    id: 'post-blog-11',
    title: 'Kit (Formerly ConvertKit) for Creators: Setup, Features and an Honest Verdict',
    slug: 'kit-email-marketing-for-creators',
    excerpt: 'Why email outsells social posts for creators, what Kit does in plain terms, and the exact setup for your first list, lead magnet and welcome sequence.',
    category: 'Blogging',
    tags: ['Email Marketing', 'Kit', 'Newsletter', 'Creator Tools'],
    coverImage: '/images/covers/kit-email-marketing-for-creators.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-06',
    readTimeMinutes: 10,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['kit email marketing for creators', 'convertkit for creators review', 'how to start an email list for a blog', 'best email platform for selling digital products', 'lead magnet setup for creators', 'email list for selling ebooks'],
    metaDescription: 'Kit (formerly ConvertKit) is the email platform built for creators: what it does, the exact first-list setup, and who it fits.',
    keyTakeaways: [
      'Social platforms rent you reach and change the terms; an email list is an audience you own, export and take with you.',
      'Kit (formerly ConvertKit) is built for creators: forms, landing pages, broadcasts, sequences, tagging and paid newsletters in one account.',
      'Start with one lead magnet, one landing page and a three-email welcome sequence — the simple version live beats the perfect plan.',
      'Keep everyone on one list and tag subscribers by what they do, instead of splitting them across separate lists.',
      'Email on a steady schedule, not only when you have something to sell, or the list learns to ignore you.',
    ],
    content: `
Short answer: if you sell guides, courses, coaching or anything else you make, email is the one channel you truly own, and Kit is the email platform I recommend to creators because it was built for people who sell their own work. A social platform rents you reach and raises the rent whenever it changes its algorithm. An email list is yours. You can write to it on a quiet Tuesday and know the message went to inboxes, not into a feed lottery.

This guide explains why email beats social media for selling digital products, what Kit does in plain terms, the setup order I recommend for your first list and lead magnet, the mistakes that quietly stall small lists, and the questions creators ask me before they switch.

Some links in this guide are affiliate links — if you sign up through them I may earn a commission at no extra cost to you.

## Why email beats the algorithm for creators

Social media is a discovery engine. Email is a sales engine. Confusing the two is why a lot of creators post every day and still sell almost nothing.

When you publish a post on a social platform, the platform decides who sees it. A small share of your followers see a typical post, and that share shrinks whenever the platform wants more room for ads or whatever format it is pushing this quarter. Your follower count is really the platform's audience, lent to you under terms that change without asking.

Email works differently. When someone joins your list, your message goes to their inbox. Inbox providers filter spam, and plenty of email still lands in promotions tabs or gets ignored, so email is not magic. But there is no central algorithm deciding that only four percent of your subscribers are allowed to see your launch announcement. The list is also an asset you can export. If you change platforms, your subscribers come with you. Try exporting your followers from a social app.

There is a second, quieter advantage: intent. People open email in the same place they get receipts, invoices and delivery notices. Buying from an email feels normal. Buying from a random post wedged between a meme and an argument feels like an interruption. When I launch a guide, the email list hears about it in a calm, complete way — the problem it solves, who it is for, what it costs — instead of a caption fighting for three seconds of attention.

The honest downside is that email does not discover anybody. Nobody stumbles onto your list. You still need content somewhere — a blog, videos, social posts — doing the finding, and the list doing the keeping and the selling. The two work as a pair: content rents attention, email owns the relationship.

There is also the simple matter of timing. A guide launch, a sale, a new video — you decide when your audience hears about it. An email goes out when you send it, to people who asked for it, and it sits in the inbox until they open it or delete it. A post has a shelf life measured in hours. A good welcome sequence keeps working for every new subscriber for years after you wrote it, which makes email the closest thing a solo creator has to work that compounds while they sleep.

## What Kit does, in plain terms

Kit used to be called ConvertKit, and it was built from the start for creators: bloggers, authors, course sellers, coaches and newsletter writers. That focus shows in what it treats as normal.

Forms and landing pages come first. You can build a signup form to embed on your site, or a full landing page hosted by Kit if you do not have a site yet. One form, one clear promise, is all a first list needs.

Broadcasts are the regular emails you send to your whole list or part of it — your weekly newsletter, your launch announcement. Sequences are the automatic series: the welcome emails a new subscriber gets over their first few days, written once and sent forever. Kit also has visual automations and rules, so a click or a purchase can start or stop a sequence without you touching anything.

Tagging is the feature creators feel most. Instead of splitting people across five separate lists, everyone lives on one list and gets tags: downloaded the free guide, bought the blogging book, clicked the course link. You email people based on what they actually did, which is how a small list starts behaving like a much bigger one.

Kit also handles paid newsletters and sells digital products and subscriptions inside the same account, and its creator network lets similar newsletters recommend each other, which can bring in subscribers you did not have to find yourself. There is a free tier to start on, and paid plans scale with how many subscribers you have, so the bill grows with the list instead of arriving before it. Check the current tiers on their site before you budget, because the details change.

![Comparison of newsletter platforms that take a percentage of paid subscriptions with those that charge a flat monthly fee.](/images/guides/how-to-start-a-paid-newsletter/2-percentage-cut-vs-flat-monthly-fee.webp "A percentage is cheaper when you're small; a flat fee usually wins once paid revenue grows.")

If you want to look while you read, you can [start a free Kit account here](https://partners.kit.com/4gz1mcy8pr3a) and follow the setup below in a second tab.

![Four kinds of paid newsletter content: depth, specifics, access to Q&A or community, and the archive of older issues.](/images/guides/how-to-start-a-paid-newsletter/1-what-a-paid-tier-can-add.webp "The paid tier should add something a reader can describe, while the free tier stays good.")

## Your first list and lead magnet, step by step

You do not need a funnel with eleven steps. You need one useful free thing, one page that offers it, and a short welcome that does not waste the signup. If that free thing is an ebook, it has to look like one — formatting a draft into a finished file is its own job, and [my Sqribble review](/guide/sqribble-ebook-creator-review) covers one tool built for exactly that. Here is the order I recommend:

1. Create your account and confirm your sending details. [Create your Kit account](https://partners.kit.com/4gz1mcy8pr3a), add your name and a real reply-to address — emails from a person get replies; emails from a brand get deleted.
2. Make the lead magnet before you touch any design. It should solve one small, specific problem for the exact reader you want. Mine is a free guide called First Dollar Online: the first steps to earning your first dollar online, free, because that is the problem every reader of my site shares. Short and genuinely useful beats long and padded.
3. Build one landing page for it in Kit. The headline states the outcome, three or four lines say what is inside, one email field, one button. Nothing else. Every extra field and link lowers signups.
4. Connect the delivery. In Kit, set the success step to send the file or the download link automatically, so a signup at 2 a.m. still gets the guide at 2 a.m. Test it with your own email address before you share the page anywhere.
5. Write a three-email welcome sequence. Email one delivers the freebie and says what to do with it. Email two, a day or two later, shares your best free content and a little of why you write about this. Email three introduces your paid guides honestly — who they help, who they do not — with links. Then stop selling and go back to being useful.
6. Put the form everywhere your content lives. Inside related blog posts, on your about page, in video descriptions, in your social bios. One form, one lead magnet, linked from everything.
7. Send a broadcast on a schedule you can actually keep — weekly is great, every two weeks is fine — so new subscribers hear from you before your next launch instead of months later.

That is the whole machine. Everything after this is refinement: better subject lines, a longer sequence, a second lead magnet for a second topic. Get the simple version live first, because a list of fifty people you email beats a plan for five thousand you never started.

## Mistakes that stall small lists

The first mistake is collecting subscribers with no welcome sequence, so the relationship starts with silence and the first email they ever get is a sales pitch months later. People forget who you are, and forgotten senders get marked as spam.

The second is emailing only when there is something to sell. A list that hears from you four times a year, always with a price tag, learns to ignore you. The fix is boring: regular useful emails, with offers as a minority.

The third is judging the list by its size. A small list that replies, clicks and buys is worth more than a big list of strangers collected from a giveaway. Related to that: never buy or rent a list. Those addresses did not ask to hear from you, inbox providers can tell, and the damage to your sending reputation outlasts the campaign.

The fourth is skipping the math because the numbers feel small. Run them anyway, with your own figures. Example, not a promise: say your list has 200 subscribers and you email them about a guide priced at 15 dollars. If 80 people open it, 10 click through, and 3 buy, that is 45 dollars from one email to a tiny list. The same announcement as a social post might be shown to a small fraction of your followers, most of them mid-scroll. The example is invented and your numbers will differ — the point is that a small owned list converts in a way a large rented audience usually does not.

## Frequently asked questions

### Is Kit free to start?

There is a free tier with limits on subscribers and features, which is enough to build your first form, landing page and welcome sequence. Paid plans scale with subscriber count. Check the current tiers on Kit's site before you budget, since the exact limits change over time.

### How is Kit different from a free newsletter platform?

Some platforms are free because they take a percentage of your paid subscriptions instead. Kit charges for the platform and scales with your list size, and it is built around selling your own products and tagging subscribers by behavior. Which model wins depends on whether your money comes from paid subscriptions, product sales, or both.

### Can I move my existing list to Kit?

Yes. Export your subscribers from your current platform as a CSV file, import them into Kit, then rebuild your forms and sequences there before you send anything. Only import people who actually subscribed to you — importing a purchased or scraped list can get your account shut down, and rightly so.

### Do I need a website to use Kit?

No. Kit hosts landing pages, so you can start collecting emails with nothing but a lead magnet and a link to share. A website still helps, because articles keep sending new readers to that page for years, but it is not a prerequisite.

### How often should I email a small list?

On the most frequent schedule you can sustain without dreading it — weekly or every two weeks suits most creators. Consistency matters more than frequency. A list emailed steadily for six months will outsell a list blasted daily for three weeks and then abandoned.

## Your next steps

Start the list before you feel ready, because the list is what makes every later launch easier. Open your account, ship the simple version — one lead magnet, one page, three welcome emails — and let it grow while you make content.

If charging readers directly is part of your plan, read [how to start a paid newsletter](/guide/how-to-start-a-paid-newsletter) before you turn on payments, and use the [blog monetization model comparison](/guide/blog-monetization-model-comparison) to decide how your list should earn: products, subscriptions, affiliate recommendations, or a mix. If you are still choosing the platform itself, my comparison of the [best email marketing tools for creators](/guide/best-email-marketing-tools-for-creators) puts Kit next to GetResponse and ActiveCampaign. If you still need the traffic engine that feeds the list, [how to start a blog that makes money](/guide/how-to-start-a-blog-that-makes-money) is the step-by-step.

And when you are ready to set up the account itself, [try Kit here](https://partners.kit.com/4gz1mcy8pr3a) — start free, build the one page, and send yourself the first signup. That first subscriber email, even when it is your own test, is the moment the list stops being an idea.
`
  },
  {
    id: 'post-blog-12',
    title: 'Best Email Marketing Tools for Creators in 2026: Kit, GetResponse, ActiveCampaign',
    slug: 'best-email-marketing-tools-for-creators',
    excerpt: 'Email tools for creators, honestly framed: why Kit leads this list, what GetResponse and ActiveCampaign are for according to my tools page, and the criteria that matter more than any feature chart.',
    category: 'Blogging',
    tags: ['Email Marketing', 'Kit', 'Creators', 'Newsletter', 'Blogging Tools'],
    coverImage: '/images/covers/best-email-marketing-tools-for-creators.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-08',
    readTimeMinutes: 9,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['best email marketing tools for creators', 'kit vs getresponse vs mailchimp for creators', 'email marketing for creators', 'best email platform for bloggers', 'creator email tools'],
    metaDescription: 'Best email marketing tools for creators in 2026: Kit for creator-first selling, GetResponse as the all-in-one, ActiveCampaign for automation — compared.',
    keyTakeaways: [
      'Kit leads this list because it is the email platform built for creators and writers, and the one I cover in depth on this site \u2014 start with my full Kit guide before comparing anything else.',
      'On my tools page, GetResponse is the all-in-one option with webinar hosting and CRM integration, and ActiveCampaign is the advanced CRM and automation option \u2014 different tools for different stages.',
      'Do not buy on feature charts: the criteria that decide a creator\u2019s experience are how fast you can ship a form and a welcome sequence, how tagging works, and whether you can export your list.',
      'A small owned list emailed consistently will outsell a large rented audience; the tool matters less than starting the list before you feel ready.',
    ],
    content: `
Affiliate disclosure: Some links in this article are affiliate links. If you buy through them, I may earn a commission at no extra cost to you — the price you pay is the same either way.

Every creator eventually hits the same wall: the audience lives on platforms that can change the rules, throttle the reach, or disappear, and none of it is theirs. Email is the fix, and the tool question follows immediately. This guide is honest about its basis: it is built from the email tools on my own [tools page](/tools) — Kit, GetResponse and ActiveCampaign — described only as far as that data supports, plus the criteria I would actually buy on. For the deep dive on the tool I recommend first, start with my [Kit email marketing guide for creators](/guide/kit-email-marketing-for-creators).

## Kit — the creator-first pick, and my lead recommendation

Kit (ConvertKit) is described on my tools page as the email marketing platform built for creators and writers, with creator-friendly design, beautiful templates, automation and subscriber growth features. That positioning is the reason it leads this list: it is built around the exact workflow a creator runs — a lead magnet, a landing page or form, a welcome sequence, and regular broadcasts to people who asked to hear from you. Kit also hosts landing pages, so you can start collecting emails with nothing but a lead magnet and a link, before a website exists. There is a free tier with limits on subscribers and features, which is enough to build your first form, landing page and welcome sequence; paid plans scale with subscriber count, so check the current tiers on Kit\u2019s site before you budget. Its affiliate term, stated on my tools page, is 50% of each referred customer\u2019s payments for their first 12 months — which is also why you will see me recommend it openly, with this disclosure attached. When you are ready, you can [see Kit here](https://www.jaysmoneyguides.com/go/blog-kit).

## GetResponse — the all-in-one option

GetResponse is listed on my tools page as an all-in-one email marketing and automation platform, with email campaigns, webinar hosting, automation and CRM integration among its features. That all-in-one shape is its honest selling point: if your plan already includes webinars and a broader marketing suite in one account, it is the option on this list built for that. If you only need a creator\u2019s core loop — forms, sequences, broadcasts — an all-in-one can be more platform than the job requires, so match it to a plan you actually have rather than one you might have someday.

## ActiveCampaign — the advanced automation option

ActiveCampaign is listed as an advanced CRM with email marketing and automation, with CRM plus email, advanced automation, a sales pipeline and deal tracking. That is a different job from a creator\u2019s first list: it suits a business managing leads and deals, where a subscriber is also a sales prospect moving through a pipeline. Most solo creators are not there yet, and buying pipeline tooling before you have a list is the classic way to spend a month configuring software instead of sending email.

## What to look for, whatever you choose

Four criteria matter more than any feature chart. One: how fast can you ship the simple version — one lead magnet, one page or form, three welcome emails? Two: can you tag and segment subscribers by what they did, so the right people get the right offers? Three: can you export your list in full, any time? A tool you cannot export from is a tool you are only borrowing. Four: does the pricing model match how you earn — per subscriber, per feature tier, or a cut of paid subscriptions? My guide on [how to start a paid newsletter](/guide/how-to-start-a-paid-newsletter) walks through the charging-readers side of that decision, and the [free tech stack for a one-person business](/guide/free-tech-stack-one-person-business) shows where email fits a zero-budget start. The [free resources page](/free-resources) is also worth a look before you spend anything.

## What each tool feels like in daily use

Feature charts do not tell you what an ordinary afternoon of using a tool looks like. Here is the honest version for each of the three.

Kit is the one that gets out of your way. Building a form or a landing page takes minutes, tagging a subscriber is a small action instead of a project, and the welcome sequence builder reads in the order the emails will arrive — first this one, then that one. The trade-off runs the other direction: if you want fine design control over every pixel of an email, or deep reporting and store integrations, Kit is deliberately simpler than the bigger platforms. For a creator whose real job is writing and publishing, that simplicity is the feature.

GetResponse feels like walking into a bigger building. Email is one room, webinars are another, and the CRM is down the hall. If you will genuinely use those rooms, having them under one roof is convenient, and its automation covers the standard welcome and follow-up paths. The honest limitation is the flip side of breadth: more menus, more settings, and learning time spent on parts of the platform your plan may never touch. A creator who only needs the core loop can end up paying for a suite built for a larger operation.

ActiveCampaign is the most powerful of the three, and it behaves like it. Its automation can branch on almost anything a subscriber does, and the CRM keeps contacts and deals in one place. The limitation is not capability, it is fit and effort: the first setup takes real time, the interface assumes someone will maintain it, and a solo creator with a few hundred subscribers will use a small fraction of what they are paying for.

## How to choose: list size, budget, and workflow

By list size. Under roughly a thousand subscribers, almost any reputable tool works, so choose on ease: you are building the habit of emailing, and the tool that lets you ship a form and a welcome sequence this week is the right one. A free tier for small lists, like the one Kit offers, is built for exactly this stage. Between a thousand and ten thousand, tagging and automation start to matter more than the editor, because readers who arrived for different reasons should not get the same emails. Past that, deliverability support, reporting, and what each additional subscriber costs deserve a hard look before you renew.

By budget. Start free if money is tight — a free tier with limits beats a paid tier you resent every month. Move up when the list is connected to income: a product of your own, a service, or recommendations you actually send. I run the list for this site on that principle: a welcome email that delivers my free First Dollar Online guide, then follow-up emails over the next several days. That loop needs a form people trust and a signup gift worth trading an email address for — not expensive software.

By workflow. If you write content and sell your own products or recommendations, that is the creator workflow, and it points to Kit. If live webinars are a real part of how you sell, the all-in-one shape of GetResponse fits. If you manage leads through stages toward calls and closed deals, that is a sales pipeline, and ActiveCampaign was built for it. Name your workflow honestly and the tool follows.

## A simple decision walkthrough

Still torn? Answer four questions in order, and stop at the first clear yes. One: do you have a sales pipeline, with deals someone has to track to closing? If yes, look at ActiveCampaign first. Two: are webinars central to your plan this year — not someday, this year? If yes, look at GetResponse. Three: are you a creator or writer building a list around content, a lead magnet, and regular emails? If yes, start with Kit. Four: whichever tool you landed on, can you export your full list today, in one file, without asking support for permission? If the answer is no, start over — that one answer protects every other decision you make. Then pick this week, build the simple version, and judge the tool by the emails you sent, not the settings you explored.

## The verdict for creators

Start with Kit if you are a creator building a first list — it is the tool shaped like your workflow, it is the one I cover in depth, and its free tier is enough to prove the habit of emailing before you pay for scale. Consider GetResponse when webinars and an all-in-one suite are genuinely part of the plan, and ActiveCampaign when your business has a real sales pipeline to manage. Whichever you pick, start the list before you feel ready: the list is what makes every later launch easier, and no tool choice matters as much as the month you did not wait.

## Frequently asked questions

### What is the best email marketing tool for creators?

Kit is my lead recommendation for creators: it is built for creators and writers, covers forms, landing pages, automation and broadcasts, and has a free tier to start with. GetResponse fits an all-in-one plan with webinars; ActiveCampaign fits businesses that need CRM and a sales pipeline.

### Is Kit free to start?

There is a free tier with limits on subscribers and features, which is enough to build your first form, landing page and welcome sequence. Paid plans scale with subscriber count. Check the current tiers on Kit\u2019s site before you budget, since the exact limits change over time.

### Do I need a website to use an email tool?

No. Kit hosts landing pages, so you can start collecting emails with nothing but a lead magnet and a link to share. A website still helps, because articles keep sending new readers to that page for years, but it is not a prerequisite.

### Is the link in this article an affiliate link?

Yes. If you buy through it, I may earn a commission at no extra cost to you — the price you pay is the same either way.
`
  },
  {
    id: 'post-blog-13',
    title: 'YouTube Shorts for Beginners: Your First 30 Days, Post by Post',
    slug: 'youtube-shorts-for-beginners-first-30-days',
    excerpt: 'A week-by-week plan for your first month on YouTube Shorts: simple setup, your first five videos, repeatable formats, the two analytics that matter, and the systems that keep you posting.',
    category: 'Blogging',
    tags: ['YouTube Shorts', 'Video Content', 'Content Strategy', 'Creator Growth'],
    coverImage: '/images/covers/youtube-shorts-for-beginners-first-30-days.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-11',
    readTimeMinutes: 14,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to start youtube shorts as a beginner', 'how many shorts should a beginner post each day', 'why are my youtube shorts getting no views', 'how long should a youtube short be', 'what makes a good hook for a youtube short', 'how do youtube shorts analytics work', 'how long does it take to grow on youtube shorts', 'youtube shorts posting plan for the first month'],
    metaDescription: 'Your first 30 days of YouTube Shorts, week by week: setup, your first five videos, repeatable formats, key analytics, and systems that keep you posting.',
    keyTakeaways: [
      'Your first month is for information and habit, not growth: judge it by what you learn and whether you are still posting at day 30.',
      'One idea per Short, the hook spoken in the first two seconds, and captions on beats any camera or editing upgrade.',
      'Compare your videos against each other using viewed versus swiped away and average view duration; those two numbers say what to make next.',
      'A flop is noise, not a verdict: leave it up, post the next one, and let the catalogue compound.',
    ],
    content: `
Here is the honest version of your first month on YouTube Shorts: most of what you post will get modest views, a few videos will clearly do better than the rest, and by day 30 you will understand what your viewers actually want in a way no amount of planning could have told you. That is the real job of the first 30 days. Not growth. Information, habit, and a small catalogue of videos that keeps working while you are not looking.

I run a small channel, @Jaysmoneyguideschannel, where I post a Short every day. Most of mine are quick, useful ideas about AI tools, side hustles and the guides I publish on this site. My first month was not dramatic, and that is exactly why I trust the routine below. It is built for a beginner with a phone, a little time each day, and no interest in buying gear before knowing whether they even enjoy making videos.

The plan goes week by week. Week 1 is setup and your first five Shorts. Week 2 is finding formats you can repeat without dreading them. Week 3 is reading the two analytics numbers that actually matter. Week 4 is building the small systems that carry you past day 30, when most beginners quietly stop.

## First, the honest expectations

Shorts grow slowly at first, and there are structural reasons for that. YouTube has no history on a new channel, so it tests each video with small batches of viewers before deciding whether to show it to more people. Early videos are auditions. Small numbers in the first weeks are the normal experience, not evidence that you picked the wrong topic or that the platform is rigged against you.

Shorts are a catalogue game, not a lottery ticket. A lottery mindset says: one video will change everything, so each post feels like a coin flip with your motivation riding on it. A catalogue mindset says: every Short is a door into your channel that stays open. Old videos keep getting found months later. When one video does perform, viewers who like it often go and watch your others, which is why channels with forty decent videos grow differently from channels with four. You cannot schedule the video that takes off. You can only raise the number of decent attempts you have in the catalogue when it happens.

So here is what a successful day 30 actually looks like: a posting habit you can keep, somewhere around twenty to thirty videos live, a short list of topics and formats that clearly outperformed the rest, and the confidence that comes from having finished a month of anything. If you have those, the month worked, whatever the view counts say.

## Week 1: Set up once, then post your first five Shorts

Do the setup in one sitting and then stop setting up. Create the channel, choose a handle you can say out loud without spelling it, write a one-line channel description that says who the videos help and with what, and pick your topic lane. One lane. You can widen it later; in month one, a clear lane is what makes the next video easy to choose. Decide now whether you will be on camera or faceless. Both work. On camera is simpler to start; faceless takes a little more production but suits plenty of topics, and I cover the voice side of it in week 2.

Every Short you make this month follows the same few rules, because they are the ones that actually move the numbers:

- **One idea per Short.** If your idea needs the words "and also", it is two Shorts. A single clear point is what a viewer can absorb in twenty seconds, and it is what they remember you for.
- **The hook is spoken in the first two seconds.** Your first line is a promise or a problem, said out loud and ideally echoed in on-screen text: the tool that fixes a specific annoyance, the mistake that costs beginners money, the step everyone skips. There is no room for a warm-up. Nobody swiping through a feed owes you five seconds of introductions.
- **Film simply.** Phone vertical, 1080x1920, facing a window or a decent light, in the quietest room you have. Fifteen to thirty seconds is a perfectly good length for a single tip. Turn captions on and check them, because a large share of viewing happens with the sound low or off, and captions hold people who would otherwise drift.
- **Keep the edit boring.** Trim the dead air at the start and end, add the captions, post it. Every hour spent polishing a twenty-second video is an hour not spent on the next one, and the next one is where the learning is.
- **Write titles that say what the viewer gets.** A Shorts title is a label, not a riddle. If someone reads only the title, they should know exactly what the next twenty seconds will give them.
- **Use the description and a pinned comment properly.** Two or three sentences of context in the description, and pin a comment carrying the relevant link: the guide, the tool page, the longer article. When a video mentions a paid tool I have an affiliate relationship with, I say so plainly in the description. That disclosure is not just a legal nicety; viewers can smell a hidden sales pitch, and honesty is cheaper than rebuilding trust.

Your first five Shorts, in an order that works: one common mistake in your topic; one tool or resource you genuinely use and what it does; one jargon term from your field explained in plain words; one thing you wish someone had told you at the start; and one short numbered list, three steps or three items. Spread them across the week rather than dumping all five in one day, because the spacing teaches you the posting rhythm you are trying to build. At the end of week 1 you have a channel that looks alive and five real data points. That was the entire goal.

## Week 2: Find a format you can repeat

A format is a shape: the same opening style, the same structure, a new idea dropped in each time. Formats matter because they lower the cost of every video. When the shape is decided in advance, filming day is just execution, and execution is what a daily habit runs on.

Rotate three or four shapes this week and watch which ones feel sustainable. The ones I rotate between on my own channel are the single tip (one useful idea, stated fast), the mistake fix (stop doing this, do that instead), the quick demo (here is the tool, here is the one thing it does well, watch), and myth versus reality (what people believe about a topic, and what is actually true). Your topic will have its own natural shapes; the test is whether you can imagine making thirty of them without running dry or getting bored.

Two production habits start this week. First, repurpose what you already have. If you write anything at all — articles, notes, answers you give people in comments and messages — each piece is raw material for several Shorts. I turn my own guides into Shorts constantly, and I wrote up the method in my guide to [repurposing blog posts into social media content](/guide/repurpose-blog-posts-social-media). Second, if you are making faceless videos, treat the voice as production quality, not an afterthought: a clear, natural voiceover and accurate captions are most of what separates a watchable faceless Short from an unwatchable one, and my guide to the [best text-to-speech tools for faceless YouTube](/guide/best-text-to-speech-for-faceless-youtube) covers what to look for.

Also film three Shorts in one sitting at least once this week. Batching feels awkward the first time and noticeably easier by the third video, and it is the single habit that makes daily posting survivable later. By the end of week 2 you will have favourites among your formats. That preference is data too: the format you enjoy making is the one you will still be making in month three.

## Week 3: Read the two numbers that matter

This is the week you open YouTube Studio analytics properly, and the good news is that for Shorts, two numbers carry most of the signal.

The first is **viewed versus swiped away**: the share of people who were shown your Short and chose to keep watching rather than swipe past. This number is mostly about the topic's clarity and the first two seconds. A weak score usually means the hook was vague, the opening frame did not signal what the video was about, or the idea itself was not something a scrolling stranger could grasp instantly. It is rarely about your editing.

The second is **average view duration**: how long people stayed. On a twenty-five second Short, viewers leaving at four seconds means the promise and the payoff are not matching — the hook said one thing and the video wandered somewhere else, or the point arrived too late. Viewers staying to the end, or looping, means the structure worked.

Use the numbers the right way: compare your videos against each other, never against other channels. You do not have their topics, their history or their audiences, so their numbers cannot tell you anything useful about yours. Your own top three videos, though, are a to-do list. Look at what they share — topic, format, opening line — and make follow-ups to each of them this week. Doubling down on demonstrated interest beats guessing at new directions, and it is most of what "the algorithm rewards" actually means in practice.

Just as important is what to ignore this month: the day-to-day subscriber count, your total channel views as a mood, and any comment explaining the algorithm to you. Those numbers are either too small to mean anything yet or not yours to control. Your job in week 3 is a short list of what to make more of. That is all analytics needs to give a beginner.

## What to do when a Short flops

It will happen this month, probably several times, so here is the whole protocol. First, check nothing is actually broken: the video plays, the title is there, it is public. Then post the next one.

A single flop is noise. The feed tests videos in waves, timing and the first batch of viewers are partly luck, and a video that stalls on day one sometimes gets picked up again weeks later, which is one more reason never to delete your weak performers. Deleting removes the video from the catalogue permanently and teaches you nothing. Five flops in a row on the same format is different: that is a signal, and the correct response is to change the format or the topic angle, not to quit and not to post the identical thing a sixth time with more hope.

And one firm rule: never buy views or engagement. Purchased numbers poison the only honest feedback you have, your analytics, and they can put the channel itself at risk. A small channel with real data is worth more than a bigger-looking one with fake data, because the real data is what tells you what to make next.

## Week 4: Build the system that keeps you posting

By week 4 the risk is no longer quality; it is friction. The beginners who stop, stop because each video requires a fresh act of will: a new idea hunt, a new setup, a new round of decisions. Systems remove the decisions.

Start with an idea bank. Keep one running note, on your phone, where every candidate idea goes the moment it appears: a question someone asked you, a mistake you watched a beginner make, a tool you tried, a line from an article you wrote. Aim to always have at least ten ideas waiting, so a filming day never starts from an empty page. This is the same drafting discipline that speeds up writing, by the way; the habits in my guide to [writing blog posts faster](/guide/write-blog-posts-faster) transfer almost directly to scripting Shorts, because a Short script is just a very small article with a spoken first line.

Then fix your production template. Same filming spot, same caption style, same title pattern, same description structure, same pinned-comment habit. When the wrapper is identical every time, the only creative work left is the idea itself, and ideas are the part you have a bank for. Round it out with a weekly rhythm you can actually sustain: one batch-filming session, light editing on posting days, one short analytics look per week. Daily posting is what I do, but five good Shorts a week on a schedule you keep beats seven for two weeks followed by silence. The channel cannot tell the difference between your ambition and your consistency, but your catalogue can.

One more asset pays off over time: clean, decent visuals for your channel page and the posts around your videos. You do not need paid stock for this; my guide to [free blog graphics and photography resources](/guide/free-blog-graphics-and-photography-guide) lists where to find images you can legally use, and the same sources work for channel art and community posts.

Finish the month with a short, honest review. List your five best videos by viewed versus swiped away and average view duration. Write one sentence describing what they have in common. Then plan month two around that sentence: more of those topics, in those formats, with the same system. That one sentence is the most valuable thing the first 30 days produce.

## The point of the first 30 days

Thirty Shorts will not make a channel, and anyone who tells you otherwise is selling something. What thirty Shorts make is a foundation: a catalogue that can be discovered on any future day, real evidence about what your viewers want, and a routine that no longer depends on motivation. Growth on Shorts tends to arrive slowly and then in uneven steps, usually after a catalogue exists for the steps to land on. Post the next one, keep the honest disclosures, read the two numbers once a week, and let the catalogue compound. That is the whole strategy, and it is enough.

## Frequently asked questions

### How many Shorts should a beginner post each day?

One a day is a strong, sustainable target for a first month, and it is what I do on my own channel. If your schedule honestly only allows four or five a week, do that consistently instead. A pace you keep for six months builds a far bigger catalogue than a heroic pace you abandon in week three.

### How long should a YouTube Short be?

As long as the single idea needs, and no longer. Most beginner tips land well between fifteen and thirty seconds. Shorts can run up to three minutes, but length is not a virtue on its own: a padded sixty-second video teaches viewers to swipe away from you, which is the opposite of the signal you want to send.

### Why are my Shorts getting so few views at first?

Because the channel is new and the platform is testing each video with small audiences before trusting it with bigger ones. Low early numbers are the default experience, not a diagnosis. Judge the first month by whether your later videos beat your earlier ones on viewed versus swiped away and average view duration, not by the raw counts.

### Do I need to show my face to grow on Shorts?

No. Faceless channels grow in plenty of topics, including mine-adjacent ones like tool tutorials and explainers. What faceless videos cannot survive is a robotic voice and sloppy captions, because those are the whole product. If you go faceless, invest your effort in natural-sounding voiceover and accurate on-screen text.

### Should I delete a Short that flopped?

No. A flop costs you nothing sitting in your catalogue, it occasionally gets discovered later, and deleting it destroys a data point you paid for with your time. Change what you make next based on the pattern across several videos, not on one disappointment.

### When should I expect real growth?

Honestly, usually not inside the first month, and sometimes not for a while after. Treat month one as training and evidence-gathering. Growth tends to come in uneven steps once a catalogue exists, and plenty of worthwhile channels grow slowly for a long time. Anyone promising fast, predictable growth on Shorts is describing the exception as if it were the rule.
`
  },
];
