import { BlogPost } from '../types';

export const SEO_POSTS: BlogPost[] = [
  {
    id: 'post-seo-1',
    title: 'The Complete SEO Checklist for Beginners: Every Check, in Priority Order',
    slug: 'seo-checklist',
    excerpt: 'A prioritized SEO checklist in six groups, in the order that actually matters — indexing before titles, answers before polish. Every item names the free tool to check it with and says whether the advice is Google-documented or good practice.',
    category: 'SEO',
    tags: ['SEO Checklist', 'On-Page SEO', 'Technical SEO', 'E-E-A-T'],
    coverImage: '/images/covers/seo-checklist.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-21',
    updatedAt: '2026-12-06',
    readTimeMinutes: 11,
    difficulty: 'Beginner',
    featured: true,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['seo checklist', 'SEO checklist for beginners', 'complete SEO checklist for a new website', 'what should you check first in SEO', 'how often should you run through an SEO checklist', 'free tools to check your SEO', 'most important SEO ranking checks', 'on-page checks', 'Search Console basics'],
    metaDescription: 'The complete SEO checklist for beginners: six prioritized groups from indexing to trust, each item with the free tool that checks it.',
    keyTakeaways: [
      'Run the checks in order: indexing first, then intent, on-page basics, internal links, speed, and trust — a page Google cannot index gains nothing from a perfect title.',
      'Every item is labeled: Google-documented advice is close to fact; good practice is worth doing but is not a rule Google enforces.',
      'The meta description does not raise rankings, but a clear one raises clicks — and alt text written for readers who cannot see the image is also correct for search.',
      'Every important page needs at least one internal link; new articles should link out and have older articles link back on publish day.',
      'Hit the Core Web Vitals targets (LCP 2.5s, INP 200ms, CLS 0.1) for 75 percent of visits, and check the page on your own phone before calling it done.',
    ],
    content: `
Short answer first: if you only have an hour, run the checks in this order — can Google index the page at all, does the page actually answer the search, are the on-page basics right, do your internal links point at it, is it fast enough on a phone, and does the page look trustworthy. In that order, because a page Google cannot index gets zero benefit from a perfect title tag, and a fast page nobody can find is just a fast page nobody finds.

I run JaysMoneyGuides with this checklist. It is not magic and it will not rescue a page on a topic nobody searches for. What it does is catch the boring, fixable problems that quietly keep decent articles invisible — and on a small site, boring and fixable is exactly where the wins are.

One honest note before we start: this checklist will not tell you whether your topic is worth writing about. That decision happens earlier. If you are still choosing topics, start with [how to find low-competition keywords](/guide/low-competition-keyword-research) and come back here once the article exists.

## How to read the labels

Every item below carries one of two labels, because SEO advice comes in two very different flavors and most checklists mix them together without telling you.

- **Google-documented** means Google states it in its own search documentation or spam policies. When Google bothers to write something down, I treat it as close to fact as SEO gets.
- **Good practice** means sensible, widely used advice that Google does not spell out. It is often still worth doing — you just should not treat it as a rule Google enforces.

![Comparison of the Google-documented label, from Google's own documentation, and the good practice label, for sensible advice Google doesn't spell out.](/images/guides/seo-checklist/1-the-two-labels-in-this-checklist.webp "Neither label means ranking factor, and no item guarantees a position.")

Knowing which is which saves you from two mistakes: ignoring something Google actually requires, and panicking over a "rule" that was invented by a forum post in 2014.

## 1. Can Google crawl and index the page?

*Google-documented.* Nothing else on this page matters until this group passes.

- **Run a site: search.** Search Google for site:yourblog.com (with your real domain). You should see your important pages. If the homepage is missing entirely, stop and fix that before anything else.
- **Check the URL in Search Console.** Paste the page URL into the URL Inspection tool in Google Search Console. You want "URL is on Google." If it says the page is excluded, the tool tells you why — follow that thread first.
- **Look for an accidental noindex.** *Google-documented:* a noindex directive tells Google to drop the page, full stop. Site builders and SEO plugins occasionally add one during a redesign or a staging copy that went live. This one mistake explains a surprising number of "my traffic fell off a cliff" stories.
- **Check robots.txt is not blocking the page.** *Google-documented:* if your robots.txt file disallows the page or the resources it needs, Google may never see the content properly. Search Console's settings show your robots.txt; you are looking for a stray Disallow line covering your article folders.
- **Confirm the page is in your sitemap.** *Good practice:* a sitemap does not guarantee indexing, but it is a free, clear signal of which pages you consider canonical and important.

## 2. Does the page answer the query?

*Good practice built on a Google-documented idea:* Google's own guidance is to create helpful, reliable, people-first content. The practical test is simpler than it sounds.

Search the exact query you want the page to rank for, in a private window. Read the top few results honestly. Then ask three questions about your page. Does it answer the same question those pages answer, or a slightly different one you wish people were asking? Does it cover anything the top results cover that yours skips? And is there anything yours does better — a clearer example, a table, a worked number, a first-hand detail?

If your page answers a different question than the results Google already shows, no amount of on-page polish fixes that. Rewrite the page to match the intent, or retarget it to the query it actually answers. I have done both, and retargeting an honest page to the right query is some of the highest-value editing there is.

## 3. On-page basics

This is the group most people start with, which is why it sits third here — it only pays off once the page is indexable and aimed at the right query.

![Reference table of on-page SEO elements, what to check for each, and whether the advice is Google-documented or good practice.](/images/guides/seo-checklist/2-on-page-basics-at-a-glance.webp "A site: search shows how your titles appear and makes duplicates easy to spot.")

| Element | What to check | Label |
|---|---|---|
| Title tag | States the topic plainly, matches what the page delivers, one per page | Google-documented |
| H1 heading | One per page, close in meaning to the title, written for readers | Good practice |
| Headings (H2, H3) | Describe each section so a skimmer can follow the page by headings alone | Good practice |
| Meta description | Honest summary that earns the click; not a ranking input, still worth writing | Google-documented |
| URL | Short, readable, words separated by hyphens, stable once published | Google-documented |
| Image alt text | Describes the image for someone who cannot see it; not a keyword list | Google-documented |
| First 100 words | Say what the page covers and for whom, without throat-clearing | Good practice |

Two of these deserve a sentence each. The meta description does not raise rankings — Google says descriptions are not a ranking signal — but a clear one raises clicks, and clicks are the point. And alt text exists for accessibility first; write it for the reader who cannot see the image and you will accidentally write it correctly for search too.

## 4. Site structure and internal links

*Good practice, with Google-documented support:* Google finds pages largely by following links, and it has documented that internal links help it understand which pages matter.

- **Every important page has at least one internal link pointing to it.** A page nothing links to is called an orphan, and orphans underperform for reasons that are not mysterious.
- **Anchor text describes the destination.** "Our guide to internal linking" beats "click here" for readers and for Google. Vary the wording naturally instead of repeating one exact phrase everywhere.
- **New articles link out, and old articles link back.** When you publish, add a link from the new post to two or three related older ones, then open your most relevant older posts and add a link forward to the new one. This takes ten minutes and is the cheapest ranking work on this entire checklist. The full method is in my [internal linking strategy guide](/guide/internal-linking-strategy-guide).
- **Navigation matches your topics.** If you write in clusters, your menus and category pages should reflect them, so a reader (and a crawler) can walk the cluster without a map.

## 5. Speed and mobile

*Google-documented:* Google measures page experience with three Core Web Vitals and publishes the targets. Your page should hit them for at least 75 percent of visits.

![Cards showing Core Web Vitals targets: Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint under 200 milliseconds, Layout Shift under 0.1.](/images/guides/seo-checklist/3-googles-core-web-vitals-targets.webp "Fix what's failing, and don't spend a month chasing a perfect score.")

- **Largest Contentful Paint (LCP) within 2.5 seconds** — how fast the main content appears.
- **Interaction to Next Paint (INP) under 200 milliseconds** — how quickly the page responds when tapped or clicked.
- **Cumulative Layout Shift (CLS) under 0.1** — how much the page jumps around while loading.

Check your real numbers free in PageSpeed Insights or the Core Web Vitals report in Search Console. On most small blogs the fixes are unglamorous: compress and resize images before uploading, do not lazy-load the main image, reserve space for ads and embeds so content does not jump, and cut fonts and scripts you do not need. My [Core Web Vitals guide](/guide/core-web-vitals-optimization-guide) walks through each fix. And since most readers arrive on phones, open the page on your own phone before you call it done — if it annoys you, it annoys them more.

## 6. Trust

*Google-documented direction, good-practice details.* Google's quality guidance keeps coming back to whether a reader can tell who is behind a page and why they should believe it.

- A real author name and a short bio on the article.
- An About page that says who runs the site and what it covers.
- A working contact route — an email address or form that a human actually reads.
- Dates that tell the truth: a published date, and an updated date only when you genuinely revised the page.
- A disclosure wherever you recommend something you might earn from. This is also the law in the US; my [affiliate disclosure guide](/guide/affiliate-disclosure-ftc-compliance-guide) covers the wording.
- Claims you can stand behind. If a number appears on the page, you should be able to say where it came from.

None of this is glamorous. All of it is the difference between a page that looks like a content farm and a page that looks like a person with a reputation to protect — because there is one.

## Mistakes I see beginners make with checklists

The checklist itself creates a few traps, so let me name them.

**Treating every item as equal.** They are not, and that is why this one is ordered. An indexing problem is a fire; a slightly long title tag is a chore for a rainy afternoon. Work top-down.

**Re-running the whole list weekly.** Rankings move slowly. Running this checklist on a page every week mostly produces anxiety and edits that undo last week's edits. Run it when you publish, run a site-wide pass a few times a year, and otherwise spend the time writing.

**Confusing a tool score with Google.** A plugin turning a light green, or a speed tool showing 100, is not a ranking. Tools check what tools can measure. Google has told you what it documents; the labels in this article exist to keep that straight.

**Polishing pages that should be replaced.** If group 2 fails — the page answers the wrong question — no checklist pass saves it. Rewrite it or retarget it. Sentimentality about drafts is expensive.

## What Google says you can skip

Google's documentation is also useful for what it tells you to stop worrying about. Meta keywords have been ignored by Google for years. Keyword density is not a documented target — write the words the topic needs, no more. Exact-match domains, heading-count formulas, and word-count minimums are not Google requirements either. Word count deserves one extra sentence: longer is not a ranking factor by itself, but a thin page rarely answers a real question completely, which is the actual problem. Fix the completeness, not the counter. Hreflang tags sit in the same category for most small sites: they matter only when you publish in more than one language or region — and when that day comes, [the international SEO and hreflang guide](/guide/international-seo-hreflang-guide) covers how to add them properly.

## How long until changes show up?

Honestly: it depends on the change, and anyone who gives you an exact day is guessing. Fixing a noindex or a crawl block can show results within days once Google re-crawls. Content and link changes usually take weeks to settle, and Google's own guidance on re-crawling talks in terms of days to months depending on the site. Make the fix, note the date, and check back in a few weeks rather than refreshing Search Console daily. I speak from refresh-heavy experience.

## Frequently asked questions

### What should you check first in SEO?

Whether Google can crawl and index the page. Use Search Console's URL Inspection tool and a site: search. Every other improvement is wasted on a page Google cannot include in its results, so indexing always comes first.

### How often should you run through an SEO checklist?

Run it on each article when you publish, then do a site-wide pass a few times a year or after any redesign, migration or traffic drop. More often than that, you are mostly re-measuring slow-moving numbers.

### Which free tools do you need for this checklist?

Google Search Console and PageSpeed Insights cover nearly everything here, and both are free. A private browser window for checking search results is the third tool. Paid tools can speed up keyword work, but nothing in this checklist requires one.

### Is a longer article always better for SEO?

No. Google does not rank word counts; it ranks how well a page satisfies the search. A complete 1,200-word answer beats a padded 3,000-word one. The right length is however long fully answering the question takes.

### Do I need an SEO plugin to do all this?

No. A plugin can help with titles, sitemaps and noindex settings on some platforms, but every check here can be done by hand with the free tools above. The plugin is a convenience, not the SEO.

## After the checklist

Here is what I would do with the next hour. Pick your five most important pages — the ones you most want found. Run groups 1 and 2 on all five; that is where the expensive problems hide. Then fix one thing per page, note what you changed and when, and move on to writing the next article.

When you are ready to go deeper, these three guides pick up where the checklist stops:

- [How to do an SEO audit in about an hour](/guide/diy-seo-audit-1-hour-guide) — the timed, site-wide version of this process.
- [Internal linking strategy for SEO](/guide/internal-linking-strategy-guide) — the full linking routine and a 30-minute audit.
- [How to improve Core Web Vitals on a small blog](/guide/core-web-vitals-optimization-guide) — the speed fixes in detail.

A checklist will not make a site good. But it will reliably stop a good site from defeating itself, and that is worth an hour a few times a year.

If you would rather follow this as a worked system than a checklist, my SEO playbooks in [The Guide Vault](https://the-guide-vault.vercel.app) go through the same ground in order, with the audit and internal-linking routines filled in.

`
  },
  {
    id: 'post-seo-2',
    title: 'How to Build Topical Authority With Clusters',
    slug: 'topical-authority-topic-clusters',
    excerpt: 'Topical authority is shorthand, not a Google score. Here is how to pick a topic narrow enough to finish, map a pillar page and supporting articles, link them properly, and tell from Search Console whether it is working.',
    category: 'SEO',
    tags: ['Topical Authority', 'SEO Strategy', 'Content Clusters', 'Content Marketing'],
    coverImage: '/images/covers/topical-authority-topic-clusters.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-17',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Intermediate',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to build topical authority', 'what is topical authority in SEO', 'how to build a topic cluster on a small site', 'how many articles in a topic cluster', 'do topic clusters help you rank faster', 'how to measure topical authority', 'topic clusters', 'pillar pages', 'content mapping'],
    metaDescription: 'What topical authority really means, what Google documents, and how to scope, map, link and measure a cluster on a small site. Map yours today.',
    keyTakeaways: [
      'Topical authority is not a Google metric or score — it is shorthand for covering one subject completely, with pages that answer its real questions.',
      'Scope the topic with the question list: under eight real questions is an article, 15–40 is a cluster, over sixty is a category to carve up.',
      'The pillar page maps the topic and links to every supporting article; each supporting article answers one question fully and links back up.',
      'Judge a cluster in Search Console by impressions and queries across the whole group of pages — and give it a couple of months, not two weeks.',
      'An unfinished cluster is just a pile of articles; finishing one topic beats running two at half speed.',
    ],
    content: `
Short answer: topical authority is not a Google ranking factor, a score, or a setting you can check. It is SEO shorthand for a real and useful idea — a site that covers one subject completely, with articles that answer the subject's actual questions and link to each other sensibly, tends to earn more trust from readers and more consistent rankings than a site that publishes one shallow post about everything. You build it by picking a topic narrow enough to finish, mapping a pillar page and supporting articles, and linking them like you mean it.

I say this as someone who runs a small site and has to choose where limited writing hours go. A topic cluster is the best planning tool I have found for that choice, precisely because it forces the honest question first: can one person actually cover this topic well?

## What Google actually says

It is worth being precise here, because "topical authority" gets sold as if Google publishes a score for it. It does not. There is no topical authority metric in Search Console, no threshold Google announces, and no documentation page that uses the phrase as a ranking input.

What Google does document is adjacent and more useful. Its systems aim to surface relevant, reliable information, and its guidance for creators emphasizes demonstrating first-hand expertise and covering topics thoroughly rather than thinly. Google has also described, in general terms, systems that identify sites with particular strength on a topic for news surfaces. SEOs stitched those threads together and named the blanket "topical authority."

So treat the term as a planning shorthand, not a mechanism. The mechanism underneath is plain: pages that answer real questions well, on a site whose other pages reinforce the same subject, give Google more reasons — and more internal links — to rank each page. Nothing mystical. Also nothing you can buy in a dashboard.

## How narrow should the topic be?

This is the decision the whole project stands on, so take it slowly. A topic is too broad if finishing it would take you more than about six months of your normal publishing pace. It is too thin if you cannot list at least eight or so genuine questions people ask about it — real questions, with search demand behind them, not variations of the same question wearing different hats.

![Decision chart on topic scope: under about eight article-worthy questions is too thin, more than six months of writing is too broad.](/images/guides/topical-authority-topic-clusters/1-is-your-topic-the-right-size.webp "A rule of thumb for scoping a project. Google publishes no threshold.")

A practical test I use: write the questions down. If the list runs to 15–40 distinct questions that a beginner would actually type into Google, you have a cluster. If you are stretching to reach eight by splitting one question into synonyms, the topic is a single article, not a cluster — write the article and move on. If the list passes 60 and keeps growing, you have a category, and you should carve the first cluster out of one corner of it.

Narrow also beats prestigious. "Home espresso troubleshooting" is a cluster a person can own. "Coffee" is an industry. The narrower topic is not a consolation prize; it is where a small site's completeness can genuinely beat a big site's single passing article.

## Mapping the pillar page and supporting articles

A cluster has two kinds of pages, and confusing them produces mush.

![Comparison of a pillar page, an overview linking to every subtopic, and a supporting article, which answers one question fully.](/images/guides/topical-authority-topic-clusters/2-pillar-page-vs-supporting-article.webp "Write the map before the articles so gaps and overlaps show up early.")

The **pillar page** is the broad overview of the topic: what it is, the main subtopics, the order a beginner should learn them in. It links down to every supporting article. It is usually the page you most want to rank for the topic's head term, and it earns that by being the best map of the territory, not the deepest treatment of any single question.

Each **supporting article** answers one question completely — the question in its title, answered well enough that the reader does not need to open a second tab. Supporting articles link up to the pillar and sideways to the one or two siblings a reader would logically want next.

Before writing anything, put the map on one page: pillar in the middle, supporting questions around it, each with the query it targets. If two supporting articles target the same query, merge them now, on paper, where merging is cheap. If a question has no real query behind it, it may still be worth writing for readers — just know that is what you are doing.

## How to link the cluster

Internal links are the cluster's plumbing, and sloppy plumbing is where most clusters quietly fail.

- The pillar links to every supporting article, with anchor text that names the question each one answers.
- Every supporting article links back to the pillar — from the body, not just a breadcrumb or a sidebar widget.
- Supporting articles link to siblings where a reader would genuinely continue: two or three links, chosen by logic, not by quota.
- Anchor text varies naturally. Repeating the pillar's exact target phrase in every link looks engineered, because it is.

Publish order matters less than people think, but there is a sensible sequence: pillar first or early, then supporting articles in order of demand, updating the pillar's links each time. A cluster is a living page set, not a launch event. My [internal linking strategy guide](/guide/internal-linking-strategy-guide) covers anchor text and orphan-hunting in detail if you want the full method.

## A worked example

Example, not a promise: here is how a cluster map looks for a hypothetical small site about home coffee, built by one person publishing weekly.

| Page | Type | Query it targets |
|---|---|---|
| Home Espresso Troubleshooting: The Complete Guide | Pillar | espresso troubleshooting |
| Why is my espresso sour? | Supporting | why is my espresso sour |
| Why is my espresso bitter? | Supporting | why is my espresso bitter |
| Espresso channeling: causes and fixes | Supporting | espresso channeling causes |
| How to dial in a grinder for espresso | Supporting | how to dial in espresso grinder |
| Why is my shot pulling too fast? | Supporting | espresso shot pulling too fast |
| How often should you descale an espresso machine? | Supporting | how often to descale espresso machine |

Seven supporting articles is roughly two months of weekly posts — a finishable project. Notice what the map does not include: coffee news, café reviews, bean brand rankings. Those may be fine articles someday, but they are not this cluster, and writing them instead would leave the cluster permanently unfinished. That discipline — finishing one topic before starting the next — is most of what "building topical authority" actually means in practice.

## How to tell from Search Console whether it's working

You cannot measure authority, but you can measure whether the cluster's pages are gaining visibility, which is the part that pays rent.

![Five steps to check a topic cluster in Search Console: filter the pages, compare periods, watch impressions, read queries, and review each page.](/images/guides/topical-authority-topic-clusters/3-check-a-cluster-in-search-console.webp "Read the trend rather than exact totals, and be patient: some changes take several months.")

In Search Console's Performance report, filter to the cluster's pages (the pillar and its supporting articles — a page filter or a shared URL folder makes this easy). Compare the last 28 days with the previous period. You are watching three things: total impressions for the group (is Google showing these pages for more queries?), the queries each page appears for (are they the questions you targeted, or drift?), and the pillar's position on the topic's head term.

Read the results with patience. A cluster usually shows impressions spreading across the supporting articles first, with clicks following unevenly. One strong supporting article pulling traffic while siblings sit quiet is normal — it is also information: that is the corner of the topic with demand, and the next cluster might live next door. What you should not do is judge at two weeks. Give a finished cluster a couple of months before deciding it failed; search visibility compounds slowly, then visibly.

## What a cluster won't do

Honesty section, because cluster advice is often sold with a halo. A cluster will not rescue weak articles — ten thin pages on one topic is a thin site with better navigation. It will not outrank a genuinely better page from a big publisher on a head term just because your site is more "focused." It will not protect you if the topic has no search demand; completeness on a subject nobody asks about is a diary. And it is not a substitute for the basics — if the pages are not indexed, fast enough, and internally reachable, fix those first with the [SEO checklist](/guide/seo-checklist).

The most common failure I see is abandonment at 60 percent: pillar published, half the supporting articles written, then a shiny new topic arrives. An unfinished cluster is just a pile of articles. The strategy only works because it gets finished.

## Sequencing a cluster against everything else you publish

A fair question at this point: does every article you write have to belong to the cluster until it is done? No — a site that publishes nothing but one topic for three months will bore its author before it bores Google, and bored authors quit. My workable split is roughly two cluster articles for every one article written for another reason: a timely piece, an idea you cannot put down, an experiment. The cluster keeps advancing every week, the site stays alive to write for, and the off-cluster pieces often become the seeds of the next cluster when this one finishes.

What you should not do is run two clusters at half speed simultaneously. Two unfinished topics have the same problem as one, twice: no complete coverage anywhere, no pillar that can honestly claim to map a finished territory. Finish one, let it start compounding, then take everything you learned about pacing and scoping into the second. The second cluster goes noticeably faster than the first — you will scope it better, because you now know exactly how a 20-article project feels from the inside at article nine.

## Frequently asked questions

### What is topical authority in SEO?

It is shorthand — not a Google metric — for how completely and credibly a site covers a subject. Sites that answer a topic's real questions in depth, with pages that link together logically, tend to rank more consistently across that topic than sites with one shallow post on everything.

### How many articles are in a topic cluster?

Enough to answer the topic's genuine questions — often somewhere between 8 and 40 supporting articles around one pillar for a small site. The right test is the question list: if you cannot list eight real questions, it is an article, not a cluster; if you pass sixty, split the topic.

### Do topic clusters help you rank faster?

They help you rank more reliably, which is different. Internal links pass context and authority between the pages, and complete coverage gives Google more entry points. Nothing about a cluster makes indexing or ranking instant; expect months, not days.

### Can one site cover several unrelated topics?

Yes, and most established sites do. The cluster logic applies per topic: each subject area should still be covered completely and linked internally. The risk for a small site is spreading one person's hours across five unfinished topics instead of finishing one.

### How do you measure topical authority?

You cannot measure it directly, because Google does not report it. Measure the cluster instead: impressions, clicks and queries for the group of pages in Search Console, compared period over period. Rising impressions across more of the targeted queries is the signal that coverage is registering.

## Start with the map

If you do one thing this week, do the paper exercise: pick the topic your site most wants to be known for, and write down every real question your reader asks about it. That list tells you whether you have a cluster, an article, or a category to carve up — before you write a word.

Then build in this order: pillar page, supporting articles by demand, links updated as you go. These guides fill in the pieces:

- [How to find low-competition keywords](/guide/low-competition-keyword-research) — finding the real questions and judging which ones a small site can win.
- [Blog content calendar guide](/guide/annual-blog-content-calendar-guide) — turning the map into a publishing schedule one person can keep.
- [Internal linking strategy for SEO](/guide/internal-linking-strategy-guide) — the linking routine that holds the cluster together.

Authority, topical or otherwise, is a reputation. Reputations are built by finishing what you started, in public, one complete topic at a time.

`
  },
  {
    id: 'post-seo-3',
    title: 'Internal Linking for SEO: A How-To and 30-Minute Audit',
    slug: 'internal-linking-strategy-guide',
    excerpt: 'Internal links are how Google finds your pages and how readers reach the second article. Here is the anchor-text method, a free way to find orphan pages, a 30-minute audit, and the ten-minute routine to run on every new post.',
    category: 'SEO',
    tags: ['Internal Links', 'On-Page SEO', 'Site Structure'],
    coverImage: '/images/covers/internal-linking-strategy-guide.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-13',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['internal linking strategy for SEO', 'how to build internal links on a blog', 'what is good anchor text for internal links', 'how to find orphan pages on your site', 'how many internal links per blog post', 'do internal links help SEO rankings', 'internal links', 'anchor text', 'orphan pages'],
    metaDescription: 'Write better anchor text, find orphan pages in Search Console, and link every new post properly — plus a 30-minute audit. Run it on your site today.',
    keyTakeaways: [
      'Internal links do three jobs: they help Google discover pages, signal which pages matter most, and carry context through anchor text.',
      'Anchor text should pass the read-it-alone test, vary naturally, and describe the destination — never \'click here\'.',
      'A typical article earns three to six body links; the test is whether a reader at that exact point would thank you for each one.',
      'Find orphan pages free in Search Console\'s Links report, and fix them with a 30-minute audit a few times a year.',
      'Every new post gets linked three ways on publish day: out to older pages, back from older pages, and up into its pillar page.',
    ],
    content: `
Short answer: internal links are how Google finds your pages, how it works out which of them matter most, and how readers actually reach the second article — the one that turns a visitor into a subscriber or a buyer. A workable strategy is not complicated: every important page gets linked from relevant places, anchor text describes where the link goes, and every new post is linked into the site the day it publishes. Most small sites fail at internal linking not through bad technique but through neglect — pages published, announced, and never connected to anything.

This is the exact routine I use on JaysMoneyGuides, including the free 30-minute audit I run a few times a year. No paid tools, no spreadsheet heroics.

## Why internal links matter to Google

Three jobs, all documented or directly implied by how Google describes crawling and ranking.

First, **discovery**. Google finds pages by following links. A page that nothing links to — an orphan — may still be found through a sitemap, but it starts life with a handicap it did not need.

Second, **importance**. Google has said plainly that internal links help it understand which pages on a site are more important. A page linked from your homepage and ten articles is sending a different signal than a page linked from one footer. You are, in effect, voting with your own site's structure — and unlike external backlinks, these votes are entirely yours to cast. External backlinks have to be earned from other sites — [guest posting for backlinks](/guide/guest-posting-strategy-backlinks-traffic) is still the most controllable way to earn them without buying trouble.

Third, **context**. The words in and around a link tell Google what the destination page is about. Descriptive anchor text is a relevance signal a reader can see, which is the best kind: it helps the human decide whether to click, and it helps Google file the page correctly. One mechanism, two beneficiaries, zero tricks.

## How to write anchor text

Anchor text — the clickable words — follows a few simple rules that all reduce to "write it for the reader standing at that link."

![Checklist for internal link anchor text: passes the read-it-alone test, varied wording, text between links, alt text on image links, standard HTML links.](/images/guides/internal-linking-strategy-guide/1-anchor-text-that-does-its-job.webp "Read the anchor on its own. If it still tells you what's behind the link, it's fine.")

- **Pass the read-it-alone test.** Cover everything except the link text. If you can tell where the link goes, it passes. "Our guide to fixing a poor LCP score" passes; "click here" and "this article" never do.
- **Vary the wording.** Use the destination's topic in natural variations. The same exact phrase repeated across forty links looks engineered, because it is, and it also makes your prose read like it was assembled by a robot having a bad day.
- **Keep it as long as it needs to be.** A few words to a short phrase. Whole sentences as links are hard to read and usually a sign the sentence should be rewritten.
- **Leave space between links.** Two links in adjacent words pointing to different pages help nobody; merge the thought or pick the destination that matters.
- **Use standard HTML links.** Links Google can follow are ordinary a-href links. Buttons and scripts that merely look like links may not pass anything.
- **Image links need alt text.** If an image is the link, its alt text does the anchor text's job — one more reason to write alt text properly.

## How many internal links should a post have?

Fewer than the plugins suggest, more than most posts get. There is no magic number, and Google has never published one. As a working range, a typical article of 1,500–2,500 words usually earns three to six body links to related pages: enough to connect it properly, few enough that each link is a real recommendation.

Judge by the reader, not the counter. Every link should answer the question "if this reader wants more on exactly this point, where should they go?" If you cannot finish that sentence for a link, delete the link. A page with three links a reader would thank you for beats a page with fifteen inserted to satisfy a dashboard.

Direction matters too. Link down to specifics, up to overviews, and sideways to siblings — and remember the flow is two-way. A new post should receive links from older relevant posts, not only give them. That receiving step is the one everyone forgets, including me, which is why it is built into the audit below.

## How to find orphan pages and under-linked pages for free

Search Console's Links report (Links, in the left menu) shows your internally linked pages ranked by how many internal links point at them. Scroll to the bottom of that list. Pages with zero or one internal links that you actually care about are your work list. Pages at the bottom that are tag archives, old news posts or utility pages can be left alone — not every page deserves links.

A second free method: list your published articles (your CMS or sitemap gives you the URLs), and for the ones that matter, ask a blunt question — if a reader lands on my homepage today, how many clicks take them here? If the honest answer is "they would have to already know the URL," that page is functionally orphaned even if a sitemap technically lists it.

Example, not a promise: on a 50-article site, this check typically surfaces three to six worthwhile pages sitting at zero or one internal links — often older articles published before any linking routine existed. Fixing those is an afternoon's work that regularly outperforms writing a new article, because the page, the content and any external links it has already exist. You are only adding the missing wiring.

## A 30-minute internal link audit

Set a timer. This is a maintenance task, not a research project.

![Five steps of an internal link audit: export Search Console data, find gaps, pick five pages, add links, then check and note changes.](/images/guides/internal-linking-strategy-guide/2-the-30-minute-link-audit.webp "Give Google a few weeks to recrawl before judging the results.")

1. **Export or open the Links report (5 minutes).** Note every important page with zero or one internal links.
2. **Pick five target pages (5 minutes).** Choose pages you want to rank or convert better — usually a mix of the orphans you found and one or two money pages that deserve more support.
3. **Find donor pages (10 minutes).** For each target, search your own site for its topic (your site's search, or Google with site:yourblog.com plus the topic). Open the two or three most relevant articles that mention the subject.
4. **Add the links (5 minutes).** In each donor, find the paragraph where the target genuinely helps, and add the link with descriptive anchor text. If no paragraph fits, add one honest sentence that earns the link — or skip that donor. Forced links read forced.
5. **Note what you changed (5 minutes).** A line in a notebook or doc: date, target page, where links were added. Future you, staring at a traffic change in two months, will be grateful.

That is the whole audit. Run it a few times a year, or whenever you publish a cluster of related articles at once.

## A routine for every new post

Audits fix the past; a routine prevents the backlog. Mine takes about ten minutes at publish time.

Before publishing, the new post links out to two or three existing pages where they genuinely extend a point. Immediately after publishing, I open the two or three existing articles closest in topic and add a link forward to the new post — from the body, in a paragraph where a reader would want it. Finally, if the post belongs to a topic cluster, I add it to the pillar page's list, because the pillar is the map and maps should be current.

Ten minutes, three directions: out, back, and up. Skip it and the audit gets longer every quarter; do it and the audit stays at thirty minutes forever.

## A note on related-posts boxes and sitewide links

Most themes and plugins offer to automate this — a "related posts" box at the end of every article, or a sidebar listing your popular pages. Use them, but do not mistake them for the strategy. Automated boxes choose links by tag or category, not by the logic of the paragraph, and the links sit outside the body where they carry less editorial weight and get clicked less. They are a decent safety net for a page you forgot, and a poor substitute for the two or three deliberate links a post earns in its text.

The same caution applies to sitewide links — a footer or sidebar link that appears on every page. A sitewide link to your single most important page can make sense. Sitewide links to ten pages make sense of nothing: they dilute each other, they clutter every page you own, and they can make your linking pattern look manufactured, because appearing everywhere is what manufactured patterns do. Keep sitewide links few and obvious — homepage, contact, the one offer or guide the whole site exists to support — and let body links do the persuading everywhere else.

## Common internal linking mistakes

![Four common internal linking mistakes: the same anchor everywhere, links only in menus or widgets, pages linking to themselves, and nofollow internal links.](/images/guides/internal-linking-strategy-guide/3-internal-linking-mistakes-to-fix.webp "Older posts often carry most of your traffic, so go back and add links to newer pages too.")

- **The same anchor text everywhere.** Covered above, but it is the most common one, so it bears repeating: vary it like a human writer, because the alternative reads like a script.
- **Links only in menus, sidebars and footers.** Navigational links help people move around, but body links carry the editorial signal — this page, in this paragraph, recommends that page. A site where all linking is navigational has structure without endorsement.
- **Pages linking to themselves.** It happens through copied templates and "related reading" boxes gone wrong. A self-link passes nothing and clutters the page; strip them when you spot them.
- **Nofollow on internal links.** Nofollow tells Google not to follow or credit the link. On your own site, pointing at your own pages, it is almost always a leftover setting or a misunderstanding. Your internal links should be ordinary followed links.
- **Linking to the homepage for everything.** The homepage is already the most-linked page on nearly every site. Your articles need the votes far more than it does.

## Frequently asked questions

### Do internal links help SEO rankings?

Yes. Google documents that internal links help it discover pages and understand which pages on a site are more important, and descriptive anchor text helps it understand what a page is about. They are one of the few ranking inputs entirely under your control.

### How many internal links per blog post is right?

There is no official number. For a typical 1,500–2,500-word article, three to six body links to genuinely related pages is a sane working range. The test is the reader: every link should be one a reader at that exact point might thank you for.

### How do I find orphan pages on my site?

Open the Links report in Google Search Console and look at the internal links list — pages you care about sitting at zero or one internal links are effectively orphaned. Cross-check against your sitemap or article list so nothing important is missing from the report.

### Should internal links open in a new tab?

Generally no. Readers know how to use a back button, and forcing new tabs is a small annoyance multiplied across every link. Keep internal links in the same tab; save new-tab behavior, if you use it at all, for external references.

### How often should I run an internal link audit?

A few times a year is plenty for a small site, plus a quick pass whenever you publish several related articles. If you link every new post in and back at publish time, the audit stays short.

## Where to go from here

Start with the Links report and one honest scroll to the bottom of it. The orphans you find there are your cheapest wins in SEO: finished pages, already indexed, waiting only for wiring.

Then fold the ten-minute routine into your publishing process so the list stops growing. These guides cover the neighboring ground:

- [SEO checklist for beginners](/guide/seo-checklist) — where internal links sit in the full order of checks.
- [How to build topical authority with clusters](/guide/topical-authority-topic-clusters) — the cluster structure your links should serve.
- [How to do an SEO audit in about an hour](/guide/diy-seo-audit-1-hour-guide) — the wider audit, of which linking is one part.

Internal linking is unglamorous, free, and entirely yours. That combination is rare in SEO. Use it.

`
  },
  {
    id: 'post-seo-4',
    title: 'How to Find Low-Competition Keywords for a New Site',
    slug: 'low-competition-keyword-research',
    excerpt: 'New sites rank by winning specific questions the big sites have not answered well. Here is the free process: collect real phrases, mine Search Console, check intent, and judge difficulty by reading the results page — not a score.',
    category: 'SEO',
    tags: ['Keyword Research', 'Search Intent', 'SEO Strategy', 'Content Planning'],
    coverImage: '/images/covers/low-competition-keyword-research.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-09',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to find low competition keywords', 'how to find keywords a new website can rank for', 'best free tools for keyword research', 'how to judge keyword difficulty without paid tools', 'what are long-tail keywords with examples', 'how many keywords should a new blog target', 'keyword research for beginners', 'long-tail keywords', 'keyword difficulty'],
    metaDescription: 'A repeatable, free-tools-first process for finding long-tail keywords a new site can actually win, judged by reading the results page. Try it today.',
    keyTakeaways: [
      'Low-competition keywords are specific long-tail questions whose current results pages are weak — judged by reading the results, not by a difficulty score.',
      'The best phrase sources are free: Google autocomplete, People Also Ask, related searches, forum threads, and your own Search Console queries.',
      'Pages already appearing in positions 11–30 for a query are your fastest wins — Google has half-granted the relevance already.',
      'Search volume numbers order your list; they should never veto a phrase, because \'zero volume\' often just means the tool has no data.',
      'Give every article one primary query, chosen before writing, with supporting phrases as sections inside it.',
    ],
    content: `
Short answer: a new site ranks by aiming at specific, narrow questions the big sites have not bothered to answer well — long-tail queries with modest volume and weak results pages. You find them free, in Google's own suggestions and in your own Search Console data, and you judge each one by reading the results page yourself instead of trusting a difficulty score. That process, repeated, is the whole method in this article.

A disclosure before we start, since I will mention tools: some links on this site are affiliate links — if you buy through them I may earn a commission at no extra cost to you. Everything essential below is free; the paid tools in the last section are optional speed, not a requirement.

## Step 1: Collect the phrases people really type

Keyword research starts with real wording, and the best sources of real wording are free because Google and your future readers generate them constantly.

![Four free sources of real search wording: Google autocomplete, People Also Ask, related searches, and forum or Reddit thread titles.](/images/guides/low-competition-keyword-research/1-four-free-places-to-find-phrases.webp "Put everything in a spreadsheet and don't filter yet.")

- **Google autocomplete.** Start typing your topic into Google and note the completions. These are phrases real people search, in roughly the words they use. Type slowly, try the topic with a letter added ("topic a", "topic b") if you need more.
- **People Also Ask.** The question boxes on the results page are genuine questions with demonstrated demand. Expand a few; each one opens more.
- **Related searches.** The block at the bottom of the results page shows adjacent phrasing — often the more specific, more winnable version of your topic.
- **Forums and community threads.** Reddit threads, niche forums and Q&A sites use the language of people with the actual problem, which is frequently narrower and more honest than the language of articles. A thread title is often a perfect long-tail query wearing casual clothes.

Collect generously at this stage — fifty to a hundred raw phrases is a good haul — because the next steps are filters, and filters need material. Do not judge yet. The phrase that sounds too small is often the one a new site can win this quarter instead of next year.

## Step 2: Check Search Console for queries you already appear for

If your site has been live for even a few weeks, Google Search Console's Performance report is the most underused keyword tool you own. Filter to the last three months and read the Queries list, sorted by impressions.

You are looking for queries where your site already appears on page two or three — positions roughly 11 to 30 — with a page that was not really written for that query. Google is telling you, in its own data, that it considers your site vaguely relevant and your page not quite the answer. A new article written precisely for that query, or a serious edit of the page that already appears, starts with a head start no fresh topic can match.

Also note the queries your pages appear for that you never targeted at all. Sites drift into relevance in unexpected corners. Some of those corners are worth a deliberate article. This step costs nothing and regularly produces the fastest wins in the whole process, because you are improving a position Google has already half-granted instead of applying for a new one.

## Step 3: Work out what the searcher wants

Before judging difficulty, judge intent: what does the person typing this query actually want to happen next? Search the phrase and read the results page as a description of the intent Google believes is behind it.

If the top results are product pages and stores, the searcher wants to buy. If they are how-to articles, the searcher wants instructions. If they are comparison tables, the searcher is deciding. Your article must be the kind of thing the results page already rewards, answering the same underlying want — or you are entering a race with the wrong shoes.

Intent also filters your list. A phrase can be low-competition and useless to you: wrong country, wrong audience, or a want your site cannot serve honestly. Cross those off now. The goal is not a list of easy phrases; it is a list of easy phrases your site should win.

## Step 4: Judge difficulty by reading the results page

Here is the step most beginners outsource to a score, and the step that matters most. Open the results page for your candidate query and read the top ten like an editor deciding whether to commission a competing article.

Ask four questions. **Who is ranking?** A page of results from giant publishers with dedicated teams is a hard room; a mix of small blogs, forum threads and one or two big sites is an open door. **How well do the results answer?** Thin, generic or outdated top results mean the bar is low, whatever the volume. **Does any result answer the exact question?** If the top pages answer a neighboring question and dance around yours, that gap is your opportunity. **What would your page do better?** If you cannot name one concrete improvement — a worked example, a table, fresher facts, a first-hand detail — you are not ready to write this one yet.

Notice what is absent: a difficulty number. Scores compress all of this into a digit based largely on backlinks, and they regularly rate a query "easy" while the results page is full of strong pages, or "hard" while the top result is a forum thread from 2016. Your eyes, on the actual page, are the better instrument. It takes five minutes per query, which is exactly why it works — most people will not spend them.

## What search volume numbers can and can't tell you

![Comparison of what search volume numbers are good for, such as rough comparisons, against what they can't tell you, such as exact traffic.](/images/guides/low-competition-keyword-research/2-what-search-volume-tells-you.webp "Use volume to compare queries roughly, more versus less, and don't plan around the exact figure.")

Volume numbers from any tool — free or paid — are estimates, usually bucketed and rounded, sometimes wildly off for small phrases. Treat them accordingly.

They are good for **rough comparisons**: this phrase is clearly searched more than that one, so write it first. They are good for **spotting seasonality**: a phrase that spikes every January should be published in November. They are useless for **predicting your traffic**: your clicks depend on your position, your title and the results page's ads and features, none of which the volume number knows. And they are actively misleading at the bottom of the scale, where "zero volume" often means "the tool has no data" rather than "nobody searches this." Plenty of zero-volume phrases send real readers every week, because people phrase problems in ways no database has counted.

Rule of thumb: use volume to order your list, never to veto it. If the results page is weak and the question is real, write the article.

## A worked example

Example, not a promise: watch how a broad, hopeless topic narrows into a winnable query. Start with "indoor herb garden" — millions of results, every gardening publisher on earth, a new site need not apply.

![Worked example narrowing indoor herb garden through autocomplete, People Also Ask and forums to the query why is my basil dying under a grow light.](/images/guides/low-competition-keyword-research/3-from-broad-topic-to-one-query.webp "The result answers one question for one type of reader, which a new site can realistically compete for.")

Autocomplete on that phrase surfaces "indoor herb garden kit," "indoor herb garden with light," "indoor herb garden diy" — still broad, still contested. People Also Ask offers better material: "Why are my herbs dying indoors?" Follow that thread into a forum and the wording sharpens again: a real person, with a real dead plant, asking "why is my basil dying under a grow light." Search it. The results are a couple of forum threads, one general gardening article that mentions basil in a single paragraph, and a video. Nobody has written the exact answer: basil-specific causes under artificial light — light distance, watering in a soilless pod, temperature, the plant's short natural life.

That is a low-competition keyword: not because a tool scored it, but because the results page has a visible gap and you can write the page that fills it. Multiply this narrowing process by every broad topic in your niche and you have a content plan a new site can actually execute.

## Pick one primary query per article

Each article gets one primary query — the phrase it is built to answer — chosen before writing, not discovered afterward. Supporting phrases from your research go in as sections and questions inside the article, where they help the reader, rather than each getting its own thin page competing with its siblings.

This discipline prevents the most common self-inflicted wound in keyword research: five articles targeting near-identical phrases, splitting your own relevance five ways. One strong page per question; questions grouped into topics; topics built into clusters. That is the architecture, and it starts with this list.

## Where paid tools fit

Honestly: later, if at all. Paid keyword tools earn their money on speed and scale — pulling thousands of phrases with metrics attached, tracking positions across a large site, spying on competitors' full keyword lists. A new site doing the four steps above, a few dozen phrases at a time, gets most of the value free from Google itself.

If you do buy one eventually, buy it for the time it saves on a process you already know how to do by hand. A tool subscription purchased instead of learning the process produces expensive lists nobody reads. I would rather see a beginner spend that money on hosting and a year of patience.

## Common mistakes that waste good research

**Chasing volume first.** Sorting by biggest number guarantees you compete with everyone else who sorted by biggest number. Sort by winnability; use volume only to order the winnable ones.

**Trusting a difficulty score over the results page.** Covered above, but it bears repeating because the scores are so much easier to read than ten actual articles. Easy is a property of the page you are looking at, not a number in a sidebar.

**Writing for the phrase instead of the question.** The query is a compressed question. Articles that repeat the phrase in every heading while answering nothing read exactly like what they are. Answer the question; the phrase will appear as often as it naturally should.

**Researching forever.** A list of 200 phrases and no articles loses to ten phrases and ten articles, every month of the year. Research in batches, then write in batches.

## Frequently asked questions

### How do I find keywords a new website can rank for?

Look for specific, long-tail questions where the current results page is weak: small sites, forum threads, or big-site pages that only touch the question in passing. Source the phrases from Google autocomplete, People Also Ask, related searches, forums and your own Search Console data — all free.

### What are the best free tools for keyword research?

Google itself: autocomplete, People Also Ask and related searches for finding phrases, and Search Console for queries you already appear for. That combination covers the whole process in this article. Paid tools add speed and scale, not a different method.

### How many keywords should a new blog target?

One primary query per article, with supporting phrases as sections inside it. In practice that means your research list might hold 30–50 candidate queries, worked through a few at a time — a plan for months of publishing, not a weekend.

### What are long-tail keywords, with an example?

Longer, more specific phrases that fewer people search but that convert attention better because the intent is clear. "Basil" is a head term; "why is my basil dying under a grow light" is a long-tail query — and the second one is the article a new site can win.

### How do I judge keyword difficulty without paid tools?

Read the results page. Check who ranks (giants or small sites), how completely the top pages answer the exact question, and whether you can name one concrete way your page would be better. That five-minute read is more reliable than a difficulty score.

## Turn the list into a plan

You now have a filtered list of phrases: real wording, checked against your own data, intent understood, difficulty judged by eye. Order it by winnability, group it by topic, and write the articles one at a time — best opportunity first.

Three guides pick up from here:

- [Blog content calendar guide](/guide/annual-blog-content-calendar-guide) — turning the ordered list into a schedule one person can keep.
- [How to build topical authority with clusters](/guide/topical-authority-topic-clusters) — grouping your chosen queries into pillar-and-supporting-article clusters.
- [SEO checklist for beginners](/guide/seo-checklist) — the on-page and technical checks each finished article should pass.
- [Internal linking strategy](/guide/internal-linking-strategy-guide) — how to link finished articles to each other so the cluster supports itself.

Keyword research is not a talent and it is not a subscription. It is a half hour of reading Google carefully, repeated weekly. New sites that do it plainly, and then actually write the articles, are the ones that stop being new.

The full system I use for this — research, clusters, and the publishing routine around them — is written up in my SEO playbooks in [The Guide Vault](https://the-guide-vault.vercel.app), including the SEO & Digital Empire Blueprint.

`
  },
  {
    id: 'post-seo-5',
    title: 'Programmatic SEO: How to Do It Without Creating Spam',
    slug: 'programmatic-seo-guide-for-beginners',
    excerpt: 'Programmatic SEO multiplies whatever you feed it — real data or filler. Here is where Google\'s spam policies draw the line, the name-swap test that separates a real page from a doorway page, and a step-by-step build that starts with ten rows.',
    category: 'SEO',
    tags: ['Programmatic SEO', 'Scalable Growth', 'Automation', 'Advanced SEO'],
    coverImage: '/images/covers/programmatic-seo-guide-for-beginners.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-05',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Intermediate',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['programmatic SEO for beginners', 'what is programmatic SEO with examples', 'is programmatic SEO against Google\'s rules', 'how to build template pages that rank', 'how many pages is too many for programmatic SEO', 'programmatic SEO vs scaled content abuse', 'programmatic SEO', 'template pages', 'Google spam policies'],
    metaDescription: 'Where Google\'s spam policies draw the line, and how to build template pages on real data that deserve to be indexed. Plan your first set safely.',
    keyTakeaways: [
      'Google\'s spam policies describe the lazy version of programmatic SEO by name: scaled content abuse and doorway pages.',
      'Apply the name-swap test — if two generated pages are indistinguishable without their names, you built one page published many times.',
      'The dataset is the project: real, distinct, maintainable data first, template second, page count set by the data you actually have.',
      'Publish ten to twenty pages first, watch indexing in Search Console, and expand only when the batch earns impressions.',
      'Prune without sentiment: improve weak data, merge thin pages, noindex what should not rank, or delete.',
    ],
    content: `
Short answer: programmatic SEO means generating many pages from a template plus a dataset — one page per city, product, route or combination — instead of writing each page by hand. Done on real, distinct data, it is a legitimate way to answer thousands of specific searches. Done as one paragraph with the city name swapped, it is the exact pattern Google's spam policies describe as scaled content abuse and doorway pages. The difference is not the tooling. It is whether each page would still deserve to exist if you read it.

A disclosure, since tools come up below: some links on this site are affiliate links — if you buy through them I may earn a commission at no extra cost to you. The method here works with a spreadsheet and whatever site you already run.

## The risk: Google's spam policies describe the lazy version exactly

Start with the danger, because it is documented, not rumored. Google's spam policies include **scaled content abuse**: generating many pages primarily to manipulate rankings, without adding value for users. They also include **doorway abuse**: pages created to rank for specific queries and funnel visitors onward, rather than answer them. And the March 2024 core update reporting put numbers on the cleanup — Google said it aimed to reduce low-quality, unoriginal content in results by a large margin, and entire sites built on thin generated pages were removed from the index in the enforcement waves that followed.

Read those definitions against the typical programmatic pitch — "generate 10,000 location pages from one template this weekend" — and you can see the collision. The lazy version is not a gray area. It is the textbook example. Which means a beginner's programmatic project has to be designed, from the first row of data, to be visibly different from the pattern Google describes. The rest of this article is how.

## What separates a legitimate programmatic page from a doorway page

One test does most of the work.

![Decision test: delete the place or product name from two programmatic pages; if you can't tell them apart, it's one page published many times.](/images/guides/programmatic-seo-guide-for-beginners/1-the-name-swap-test.webp "Second test: would the page still be worth having if search engines didn't exist?")

**The name-swap test:** take two of your generated pages, delete the place or product name from both, and compare what is left. If you cannot tell the pages apart — same structure, same sentences, same advice, only the name and a few numbers changed — you have not built two pages. You have built one page published many times, which is the definition of the problem.

A legitimate programmatic page fails this test in the right way: the data is the content. A page about a specific trail shows that trail's distance, elevation, surface, parking and recent condition notes. A page about a specific tax form shows that form's deadline, threshold and filing method. Swap the names and the pages still differ completely, because the facts differ. That is the standard every page in your project has to meet: **unique, useful data first; template second.**

Supporting signs of the legitimate version: each page answers its query fully on the page itself (no "click through for details" funneling), the data comes from a source you can name and maintain, and the page count is set by the size of the real dataset — not by how many pages you felt like generating.

## How to build a programmatic SEO project step by step

### 1. Find a repeatable query pattern

Programmatic SEO starts where keyword research finds a pattern: the same question asked about many entities. "Cost of living in [city]," "[software] vs [software]," "calories in [food]," "best time to visit [place]." Verify the pattern is real by searching several instances and confirming people search them and Google shows entity-specific pages. No pattern, no project — write normal articles instead. My [keyword research guide](/guide/low-competition-keyword-research) covers how to check demand with free tools.

### 2. Get a real dataset

The dataset is the project; everything else is plumbing. Sources, in rough order of trust: data you create yourself from first-hand work, official or public data you are licensed to use, and data you compile and verify by hand. What you cannot do is scrape a competitor's pages and re-skin them — that is unoriginal by construction, and usually a terms and copyright problem as well as an SEO one. Budget real time here. Ten accurate rows beat a thousand dubious ones, and accuracy is the moat competitors cannot copy overnight.

### 3. Design a template where the data does the talking

![Checklist for a programmatic page template: unique data first, short boilerplate, conditional sections, a notes field, unique titles and internal links.](/images/guides/programmatic-seo-guide-for-beginners/2-a-template-that-adapts-to-its-data.webp "A page that adapts to its data reads like it was made for that entry.")

Build the page template around the data fields: the unique facts lead, presented in tables, cards or short sections generated from the fields themselves. Keep boilerplate — the shared explanatory text — genuinely short, and make it earn its place by helping a reader interpret the data. Add conditional sections that only appear when the data supports them, and a notes field for the entries where you have something specific to say. Every page gets a unique title and meta description built from its own data, and internal links to its siblings and its category hub, so the set reads as one organized resource rather than a pile of pages.

### 4. Pick tooling that matches your skills

The tooling is the least important decision, which is why it gets one short paragraph. If your site runs on a database-driven platform, the platform plus a spreadsheet import can generate the pages. If you are technical, a static site generator reading a CSV or JSON file does the same job and produces fast pages. No-code database-and-page tools exist for the middle ground. Pick the option you can maintain for two years, because a programmatic set you cannot update becomes a stale set, and stale data is the first step back toward thin.

### 5. Publish a small batch first

Release ten to twenty pages, not ten thousand. This is the step the hype version skips, and it is the step that protects your whole site. A small batch lets you watch indexing, impressions and page quality signals before the pattern multiplies. If the batch earns indexing and impressions, expand in stages. If it does not, you have a twenty-page problem to fix instead of a ten-thousand-page problem to delete.

### 6. Check indexing in Search Console

After publishing, watch the Page indexing report in Search Console. A healthy set gets indexed progressively and starts collecting impressions. A set that piles up under "Crawled — currently not indexed" is Google telling you the pages do not yet clear its quality bar — believe it, and improve the data or the template before publishing more. Also confirm the pages are being found through your sitemap and internal links, not orphaned in a folder nothing references.

### 7. Prune what doesn't earn its place

![Four options for programmatic pages that stay unindexed or get no visits: improve the data, merge into a stronger page, add noindex, or delete.](/images/guides/programmatic-seo-guide-for-beginners/3-four-fixes-for-pages-that-dont-earn.webp "A smaller set of useful pages is safer than a large set of marginal ones.")

After a fair window — a few months of data, not a few days — review the set page by page or segment by segment. Pages that earn visits and engagement stay. Pages with no impressions and weak data get one of four treatments: improve the underlying data, merge several weak entries into one stronger page, add a noindex if the page serves users but should not be a search landing page, or delete it outright. Pruning is not failure; it is the maintenance that keeps the set's average quality — the thing Google actually sees — high.

## A small worked example

Example, not a promise: suppose you run a site about houseplants and build a care-guide set from your own growing notes — one page per plant species, with fields for light, water frequency, humidity, soil mix, common problems and a notes line from your own experience. Forty species is forty pages, each genuinely different because your notes differ, and each answering the exact query "how do I care for [plant]." That is a dataset with first-hand value, a template where data leads, and a page count set by reality. Compare the same project built by swapping plant names into one generic paragraph about light and water: forty pages, zero information difference between them. Same technique, opposite sides of Google's line. The data is the whole difference.

## When programmatic SEO is the wrong tool

Skip it when you have no real dataset and no way to build one — the project will be thin by necessity. Skip it when the queries are not really a pattern, just a list of unrelated topics wearing matching titles. Skip it when your site is brand new and has no hand-written foundation yet: a young site whose first hundred pages are generated is presenting itself to Google as a content generator, not a publisher. And skip it when each page needs genuine judgment — advice, opinion, testing — because judgment does not template. Write those by hand and enjoy it.

The healthiest setups I have seen mix both: hand-written guides that establish the site's expertise, and one or two programmatic sets that answer patterned queries with real data. The hand-written work also gives the generated pages somewhere credible to live. And if the business behind the site is local, skip the generated location pages altogether — the prize there is the map results, and [ranking in the Google Map Pack](/guide/local-seo-map-pack-mastery-guide) is hand-done work: profile, reviews and local signals.

## Frequently asked questions

### What is programmatic SEO, with an example?

Building many pages from one template plus a structured dataset, where each page targets a variation of a repeated query. Example: a travel site generating one page per city from its own cost database — "cost of living in Lisbon," "cost of living in Porto" — each page showing that city's actual figures.

### Is programmatic SEO against Google's rules?

The technique is not banned; the abuse is. Google's spam policies prohibit scaled content abuse and doorway pages — many low-value pages made to manipulate rankings. Programmatic pages built on real, distinct data that fully answer their queries are a different thing, and large legitimate sites run on them.

### How many pages is too many for programmatic SEO?

There is no published number, and page count is not the test — value per page is. The practical limit is your dataset: publish exactly as many pages as you have genuinely distinct, useful data for, and no more. Ten real pages beat a thousand padded ones.

### What is the difference between programmatic SEO and scaled content abuse?

Intent and evidence. Scaled content abuse generates pages primarily to manipulate rankings, with little or no added value per page. Programmatic SEO done properly generates pages because a real dataset can answer many specific queries well. The name-swap test in this article separates them: if removing the entity name makes two pages identical, it is abuse-shaped.

### Can programmatic pages and hand-written articles live on the same site?

Yes — that mix is usually the strongest setup. Hand-written articles carry expertise, opinion and testing; programmatic sets cover patterned, data-led queries. Keep both to the same quality bar and link them together as one resource.

## Start with ten rows

If this approach fits your site, the first step is deliberately small: find one real query pattern, build a dataset of ten rows you would defend line by line, and generate ten pages. Watch them in Search Console for a month. The results will tell you whether you have a project worth scaling — with your site intact either way.

When you are ready to widen the lens:

- [SEO checklist for beginners](/guide/seo-checklist) — the quality checks every generated page still has to pass.
- [How to build topical authority with clusters](/guide/topical-authority-topic-clusters) — how a programmatic set can sit inside a topic cluster.
- [Schema markup for blogs](/guide/schema-markup-rich-snippets-guide) — structured data for data-led pages, added and tested properly.

Programmatic SEO is leverage: a template multiplies whatever you put into it. Put in real data and it multiplies value. Put in filler and it multiplies filler, at exactly the scale Google's policies were written to catch.

`
  },
  {
    id: 'post-seo-6',
    title: 'Schema Markup for Blogs: What to Add and How to Test It',
    slug: 'schema-markup-rich-snippets-guide',
    excerpt: 'Schema markup labels your pages for Google and makes them eligible for rich results — it does not rank them. Here is the small set a blog actually needs, the star-rating rules, a JSON-LD example, and how to test it all free.',
    category: 'SEO',
    tags: ['Schema Markup', 'JSON-LD', 'Rich Snippets', 'Technical SEO'],
    coverImage: '/images/covers/schema-markup-rich-snippets-guide.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-07-01',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Intermediate',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['schema markup for blogs', 'what schema markup does a blog need', 'how to add schema markup without a plugin', 'how to get rich snippets on Google', 'can you add star ratings to your own schema', 'how to test schema markup for errors', 'JSON-LD examples', 'rich snippets', 'structured data'],
    metaDescription: 'Which schema types a small site actually needs, a JSON-LD example to copy, and Google\'s rules on star ratings. Add and test yours in under an hour.',
    keyTakeaways: [
      'Schema labels a page so Google understands it and can show rich results — it does not raise rankings and never guarantees the enhancement.',
      'A small blog needs three types: Article on posts, BreadcrumbList for the trail, and Organization or Person for the site\'s identity.',
      'FAQ rich results are now limited to authoritative government and health sites, and HowTo enhancements were retired — do not add either expecting a display boost.',
      'Star ratings require an eligible content type, genuine user ratings visible on the page, and never an organization reviewing itself.',
      'Test everything free with the Rich Results Test and Search Console, and re-test after any theme or plugin change.',
    ],
    content: `
Short answer: schema markup is a block of machine-readable labels you add to a page so Google can understand what things on the page are — this is an article, this is the author, these are the breadcrumbs, this product has these genuine user ratings. Done right, it makes your pages eligible for richer search results like breadcrumbs and review stars. It does not raise your rankings by itself, it does not guarantee a rich result, and adding types your page does not qualify for can get the enhancement removed. For a small blog, the useful set is small: Article, BreadcrumbList, and your site identity — plus FAQ only in narrow cases I will explain.

I keep the markup on JaysMoneyGuides deliberately boring, and boring is the correct aesthetic for schema. This is plumbing, not decoration.

## What schema markup can and can't do

Schema (structured data, usually written in a format called JSON-LD) is a labeling system from schema.org that Google, Bing and others read. It is worth being exact about the two columns, because most disappointment with schema comes from expecting the wrong column.

![Comparison of what schema markup can do, such as label page content and make it eligible for rich results, and what it can't, such as raise rankings.](/images/guides/schema-markup-rich-snippets-guide/1-what-schema-markup-does.webp "Valid markup makes a page a candidate. Google still decides what to show.")

Schema **can** tell Google explicitly what your page contains instead of leaving it to guess from prose: the headline, author, publish date, breadcrumb trail, and — where rules allow — genuine ratings or product details. It can make a page **eligible** for rich results: enhanced listings with breadcrumbs, stars, or other elements that can earn more clicks from the same ranking position.

Schema **can't** make a page rank higher on its own — Google has said repeatedly that structured data is not a ranking factor in the usual sense. It can't guarantee a rich result even when your markup is perfect; Google decides, per query, whether to show the enhancement. And it can't describe things that are not really on the page — markup for invisible or invented content violates Google's structured data policies and can earn a manual action that strips rich results sitewide. That last point is the one rule to internalize: schema must describe the page the reader actually sees.

## Which types are worth adding on a small site

For a typical blog or content site, three types cover nearly all the real value.

**Article (or BlogPosting).** Labels your post as an article with its headline, author, dates and image. It helps Google understand the page and can support article-style presentation. Most platforms and SEO plugins generate this automatically; check that yours does before adding it by hand and duplicating it.

**BreadcrumbList.** Labels your page's position in the site — Home, Category, This Article — so Google can show that trail in the result instead of a raw URL. Small, honest, useful. This is the enhancement readers actually see most often from a small site.

**Organization and Person.** On your homepage and About page, these label the site itself and the human behind it: name, logo, same-as links to your profiles. It is quiet infrastructure that supports everything else you publish about who you are.

Beyond those, add types only when a page genuinely contains the thing: a product page with real offers can use Product, a page with a real event can use Event. If the page does not contain it, the type does not belong on the page, whatever a plugin offers to add.

## What about FAQ and HowTo markup?

This is where recent history matters, because advice from a few years ago is now wrong. Google restricted FAQ rich results in 2023: they now appear only for well-known, authoritative government and health websites. A small blog can still add FAQPage markup and it will be parsed, but the rich result — the expandable questions under your listing — will essentially never show. Adding the visible FAQ section to your article is still good for readers; just do not add the markup expecting a search enhancement, and do not let a plugin sell you that expectation.

HowTo rich results were deprecated around the same period — Google retired the enhancement on desktop and then wound it down generally, so HowTo markup is likewise not worth adding for search display today.

The lesson generalizes: rich result types open and close over time. Before adding any type, check Google's current list of supported rich results rather than a tutorial, because tutorials have a much longer shelf life than the features they describe.

## The rules on star ratings

Stars are the enhancement everyone wants, which is exactly why Google fences them with rules. Break the fences and you do not just lose the stars — you risk a manual action against your structured data.

![Checklist of Google's star rating rules: eligible content types only, no self-serving reviews, real visible user ratings, and no fake reviews.](/images/guides/schema-markup-rich-snippets-guide/2-before-you-add-rating-markup.webp "If your site has no working review system, leave rating markup alone.")

- **Eligible types only.** Review snippets are supported for a defined list of content types — products, recipes, local businesses, courses, events and similar. A plain blog article is not on the list, so a blog post cannot legitimately display review stars.
- **No self-serving reviews.** An organization cannot mark up reviews of itself that it controls. Your own five-star assessment of your own product, placed in your own schema, is the canonical violation.
- **Ratings must be real and visible.** The aggregate rating in your markup must come from actual users, and the ratings and reviews must be visible on the page itself. Markup describing reviews the reader cannot see is treated as misleading, because it is.
- **No fake or purchased reviews.** Invented ratings, bought ratings, ratings averaged from nowhere — all prohibited, and all detectable in aggregate patterns.

If your site does not collect genuine user ratings for an eligible type, the correct amount of review markup is none. I know that is not the fun answer. It is the one that keeps the rest of your rich results safe.

## How to add JSON-LD to a page

JSON-LD is the format Google recommends: a script block, separate from your visible content, placed in the page head or body. Here is a minimal Article example for a blog post, written out so you can see the whole shape of the thing:

    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": "Your article title, matching the page",
      "author": {
        "@type": "Person",
        "name": "Your name"
      },
      "datePublished": "2026-01-15",
      "image": "https://yourblog.com/images/your-cover.webp"
    }

Read it as a form: the context line names the vocabulary, the type says what the page is, and the fields state facts that must match the visible page — same headline, same author, same date. On most platforms you never write this by hand: your theme or SEO plugin generates it from the post's own fields, which is safer because it cannot drift from the page. Hand-write JSON-LD only for pages your platform does not cover, and paste the facts from the page, never from memory.

One warning that saves real pain: do not stack multiple plugins or snippets that each add Article markup. Duplicate or conflicting structured data confuses the parser and can produce errors that are tedious to trace. One source of schema per page is the rule.

## How to test your markup

Testing is free, takes minutes, and separates working markup from hopeful markup.

![Four steps to test schema: run the Rich Results Test, fix errors before warnings, use URL Inspection after publishing, then watch rich result reports.](/images/guides/schema-markup-rich-snippets-guide/3-testing-your-markup.webp "A passing test means the markup is valid, not that a rich result will appear.")

1. **Run the Rich Results Test.** Google's free tool accepts a URL or a pasted snippet and reports which rich results the page is eligible for, with errors and warnings itemized. Test before you publish when you can, and after any template change.
2. **Fix errors before warnings.** Errors mean the enhancement will not happen; warnings mean a recommended field is missing. A missing optional field is a shrug; an invalid value is a wall.
3. **Use URL Inspection after publishing.** In Search Console, the URL Inspection tool confirms Google can read the live page, and the Enhancements reports (under Experience and Enhancements in the menu) show which structured data Google has actually detected across the site, with any invalid items listed.
4. **Recheck after site changes.** Theme updates and plugin changes are the classic way valid markup quietly breaks. A two-minute test after any site change is cheap insurance.

## Common mistakes that undo the benefit

**Marking up what is not on the page.** FAQ schema for questions that appear nowhere in the article, ratings for products the page does not sell, dates that disagree with the visible byline. Every one of these is a policy problem, not a technicality.

**Copying a competitor's schema wholesale.** Their types, their ratings, their facts. Beyond being wrong for your page, their numbers in your markup are simply false statements to Google.

**Chasing every type.** A page wearing Article, FAQ, HowTo, Product, Recipe and Event markup is not thorough; it is incoherent, and incoherent markup gets ignored or flagged. Describe what the page is. Stop.

**Setting and forgetting.** Schema describes facts, and facts change — prices, dates, availability. Stale structured data that contradicts the page is worse than none, so anything time-sensitive in your markup needs the same update discipline as the visible text.

## Frequently asked questions

### What schema markup does a blog need?

Article (or BlogPosting) on posts, BreadcrumbList for the page trail, and Organization or Person on the homepage and About page. That small set covers what a typical blog can legitimately claim. Add other types only when a page genuinely contains that kind of content.

### How do I add schema markup without a plugin?

Paste a JSON-LD script block into the page, using the format shown in this article, with facts copied exactly from the visible page. Many themes let you add it per page or per template. Then validate it with Google's Rich Results Test before and after publishing.

### How do I get rich snippets on Google?

Make the page eligible with accurate markup for a supported type, keep the content genuinely on the page, and pass the Rich Results Test without errors. After that, Google decides per search whether to show the enhancement — eligibility is what you control, display is not guaranteed.

### Can I add star ratings to my own schema?

Only for eligible content types, only from genuine user ratings that are visible on the page, and never as an organization reviewing itself. If you do not collect real user ratings for an eligible type, the correct amount of review markup is none.

### How do I test schema markup for errors?

Use Google's Rich Results Test on the URL or snippet for errors and eligibility, then confirm in Search Console's URL Inspection and Enhancements reports that Google has detected the markup on the live site. Fix errors first; warnings are optional fields.

## Where to start

If your site has no deliberate schema at all, do this in order: confirm your platform emits Article markup on posts and check one post in the Rich Results Test. Add BreadcrumbList if it is missing. Put Organization or Person markup on the homepage with your real name and profile links. Then stop, and spend the next hour writing — schema beyond this point has diminishing returns for a small site, and articles do not.

The neighboring checks live in these guides:

- [SEO checklist for beginners](/guide/seo-checklist) — where structured data fits in the full list of checks.
- [How to do an SEO audit in about an hour](/guide/diy-seo-audit-1-hour-guide) — the site-wide pass that catches broken markup after site changes.
- [How to improve Core Web Vitals on a small blog](/guide/core-web-vitals-optimization-guide) — the other technical foundation worth an hour of your time.

Schema is a label-maker, not a megaphone. Label your pages accurately, test that the labels stuck, and let the content do the persuading.

`
  },
  {
    id: 'post-seo-7',
    title: 'How to Improve Core Web Vitals on a Small Blog',
    slug: 'core-web-vitals-optimization-guide',
    excerpt: 'What LCP, INP and CLS actually measure, the targets to hit, and the fixes that matter on a small blog — images, fonts, scripts, ads and layout shift — checked free with PageSpeed Insights and Search Console.',
    category: 'SEO',
    tags: ['Page Speed', 'Core Web Vitals', 'Technical SEO', 'Performance'],
    coverImage: '/images/covers/core-web-vitals-optimization-guide.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-06-26',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to improve Core Web Vitals', 'how to fix a poor LCP score on a blog', 'what is a good INP score for SEO', 'how to reduce CLS from ads and images', 'how to check Core Web Vitals for free', 'do Core Web Vitals affect Google rankings', 'LCP INP CLS fixes', 'page speed for blogs', 'Web Vitals tools'],
    metaDescription: 'What LCP, INP and CLS measure, how to check them with free Google tools, and the image, font and ad fixes that matter most. Test your site today.',
    keyTakeaways: [
      'Aim for LCP within 2.5 seconds, INP under 200 milliseconds and CLS under 0.1, measured at the 75th percentile of real visits.',
      'Field data from real users is what counts; lab data from PageSpeed Insights is for diagnosis, not verdicts.',
      'Images are the first fix on most blogs: resize before upload, use WebP or AVIF, set dimensions, and never lazy-load the main image.',
      'Reserve fixed space for ads and embeds and set image dimensions — layout shift ends when late content stops pushing the page.',
      'Passing field data is the goal, not a lab score of 100; relevance still outranks speed, and readers leaving is the real cost.',
    ],
    content: `
Short answer: Core Web Vitals are three measurements of how a page feels to a real visitor — how fast the main content appears (LCP, aim for 2.5 seconds or less), how quickly the page responds to a tap or click (INP, under 200 milliseconds), and how much the layout jumps around while loading (CLS, under 0.1). On a small blog, the fixes that move them are almost never exotic: properly sized images, fewer fonts, fewer third-party scripts, and reserved space for anything that loads late. You can check everything free with PageSpeed Insights and Search Console.

A quick disclosure, because hosting comes up later: some links on this site are affiliate links — if you buy through them I may earn a commission at no extra cost to you. Nothing below requires buying anything; most slow blogs are slow for reasons that cost zero dollars to fix.

## The three metrics and the numbers to aim for

Google assesses each metric at the 75th percentile of real visits — meaning at least three quarters of your visitors should get the good experience, not just the average one. Here are the targets, which Google publishes and has kept stable.

| Metric | What it measures | Good target |
|---|---|---|
| Largest Contentful Paint (LCP) | Time until the main content (usually the hero image or headline block) renders | 2.5 seconds or less |
| Interaction to Next Paint (INP) | How long the page takes to respond visually after a tap, click or key press | Under 200 milliseconds |
| Cumulative Layout Shift (CLS) | How much visible content unexpectedly moves while the page loads | Under 0.1 |

INP is the newest of the three — it replaced First Input Delay as a Core Web Vital in March 2024, and it is stricter, because it measures responsiveness across the visit rather than only the first interaction. If you read older speed advice that talks about FID, translate it mentally: the fix list is similar, the bar is higher.

## How much do Core Web Vitals affect rankings?

Honestly and precisely: they are a real but modest ranking input, part of Google's page experience signals. Google has said page experience matters, and has also said relevance matters more — a highly relevant page with mediocre vitals will usually outrank a fast page that answers the question worse. Think of vitals as a tiebreaker and a quality floor, not a ladder.

The stronger reason to fix them is not Google at all. Slow, jumpy pages lose readers directly: the person who tapped your link from a phone on a train does not file a complaint, they just leave, and they do not come back. I treat the ranking effect as a bonus on top of not annoying visitors, and I suggest you do the same — it produces the same fix list with less superstition attached.

## How to check your Core Web Vitals

Two free Google tools, and you need to understand the difference between them or the numbers will confuse you. Where speed sits in the bigger picture is covered in [the full SEO checklist](/guide/seo-checklist).

![Comparison of PageSpeed Insights field data from real Chrome users over 28 days with lab data from one simulated page load.](/images/guides/core-web-vitals-optimization-guide/1-field-data-vs-lab-data.webp "When the two disagree, trust the field data. Use the lab test to find causes.")

**Field data** is what real Chrome users experienced on your site over the last 28 days. It is the data that counts for the assessment, and PageSpeed Insights shows it at the top when your site has enough traffic; Search Console's Core Web Vitals report shows it grouped across your pages, which is the view that tells you whether a problem is one page or a template. **Lab data** is a single simulated load from a test device, shown lower in PageSpeed Insights. Lab data cannot tell you whether you pass, but it is excellent for diagnosis, because it reproduces the load and names the slow pieces.

Small sites often have too little traffic for page-level field data. In that case Search Console may show group-level data, or none — do not panic, and do not chase lab scores as a substitute. Fix the obvious causes from the lab diagnostics, then let field data accumulate.

## Symptom, likely cause, fix

Most blog vitals problems reduce to a short list. Find your symptom, start with its usual cause.

| Symptom | Likely cause on a blog | First fix |
|---|---|---|
| Poor LCP on mobile | Oversized hero or cover image; slow server response | Resize and compress the main image; check hosting and caching |
| Poor LCP only on article pages | The cover image is lazy-loaded | Never lazy-load the main content image; load it eagerly |
| Poor INP | Heavy scripts, long tasks from plugins, ad and embed code | Remove or defer scripts; cut plugins; audit third parties |
| Poor CLS | Images without dimensions; ads and embeds loading into unreserved space | Set width and height on images; reserve fixed space for ads and embeds |
| Everything slightly poor | Too many fonts, no caching, cheap overloaded hosting | Cut font weights; enable caching; then consider hosting |

## Fix images first

On most blogs the largest contentful paint is an image, and the images are far bigger than the space they occupy. A cover photographed at 4,000 pixels wide and displayed at 800 is a tax every visitor pays on every load.

![Checklist of image habits: resize before upload, use WebP or AVIF, set width and height, lazy-load lower images, never lazy-load the main one.](/images/guides/core-web-vitals-optimization-guide/2-five-image-habits-for-faster-pages.webp "The LCP element is often the featured image at the top of the post.")

Five habits fix most of it. **Resize before upload** to the largest size the design actually displays. **Use a modern format** — WebP, or AVIF where supported — instead of uncompressed PNGs and JPEGs for photographic content. **Set width and height attributes** on every image so the browser can reserve the right space before the file arrives; this is a CLS fix as much as an LCP one. **Lazy-load below-the-fold images** so the browser prioritizes what is visible. And **never lazy-load the main image** — the hero or cover is the LCP element on most article pages, and lazy-loading it instructs the browser to fetch your most important asset last. That single toggle, set wrong by a well-meaning optimization plugin, is behind a remarkable share of poor blog LCP scores.

## Cut back on fonts

Web fonts are a quiet tax: each weight and style is another file, and text often waits on them or visibly swaps when they arrive, which can hurt both LCP and CLS. Audit honestly. Most blogs load four to six font files and use two. Keep one family, two weights at most for body text, and let the browser use a good system font stack if your design survives it — many do, and the speed difference is immediate. If you keep web fonts, loading them from your own domain with the font-display setting that shows fallback text immediately (the swap behavior) avoids invisible text while the file travels.

## Audit third-party scripts and ads

Everything you embed — analytics, comment systems, social widgets, video players, ad code — runs on your visitor's phone and bills your INP and LCP for its time. Once a quarter, list every third-party script your pages load and ask of each one: what do I get, and is it worth what it costs? You will find at least one fossil: a widget from a strategy you abandoned, a plugin whose script loads site-wide for a feature used on one page. This kind of sweep is one step in [a one-hour SEO audit](/guide/diy-seo-audit-1-hour-guide), the timed pass I use for the whole site.

Ads deserve a specific word, because this site runs them. Ad code is third-party weight by definition. The mitigations are structural: reserve fixed space for each slot so late-loading ads do not shove content (a CLS fix), avoid stacking more units than the page earns, and use your ad network's lazy or delayed loading options if it offers them. An ad layout that makes the page jump is costing you the readers the ads were supposed to monetize.

## Stop the page jumping around

CLS is the metric readers hate most viscerally — everyone has tapped a link and had the page shift so the tap landed on an ad instead. The causes are always the same: something arrives late and pushes content down because no space was saved for it.

![Four ways to prevent layout shift: set image dimensions, reserve ad slots, size embed containers, and make banners overlay the page.](/images/guides/core-web-vitals-optimization-guide/3-save-space-for-what-arrives-late.webp "Layout shift almost always comes from something arriving into a space nobody saved for it.")

The fixes are mechanical. Set dimensions on images and video embeds, as above. Reserve a fixed-height container for each ad slot, sized to the unit that will fill it. Give embed containers (videos, social posts) an aspect-ratio box so the space exists before the embed loads. And where a banner or notice must appear, overlay it on the page rather than inserting it into the flow and pushing the article down. Do those four and most blog CLS problems simply end.

## Hosting and caching

Underneath everything sits response time: before any asset loads, the server has to answer. Two basics cover most small-site gains. **Caching** — page caching so the server is not rebuilding every article from a database on every visit — is the single biggest server-side improvement for a typical blog, and most hosts and platforms offer it as a setting or a reputable plugin. **Hosting quality** matters after that: the cheapest overloaded shared hosting can add a second before anything else happens, and no image diet fully compensates. If your time-to-first-byte is consistently slow after caching is on, hosting is the honest next fix — and the only one in this article that costs money.

## Don't chase a perfect 100

A PageSpeed score of 100 is a lab artifact, not a goal. The assessment that matters is field data passing the three thresholds, and a page can pass all three at the 75th percentile while its lab score sits at 85 — lab conditions are deliberately harsh. Chasing the last lab points usually means removing things readers actually use, in exchange for a number no visitor ever sees. Get into the green on field data, keep the page pleasant, and spend the remaining hours on content. I say this as someone who has absolutely chased the 100. The readers did not notice. The readers never notice.

## Frequently asked questions

### How do I fix a poor LCP score on a blog?

Start with the main image: resize it to the displayed size, compress it into WebP or AVIF, and make sure it is not lazy-loaded. Then check server response — enable page caching, and if the first byte is still slow, look at hosting. Those three cover most blog LCP failures.

### What is a good INP score for SEO?

Under 200 milliseconds at the 75th percentile of visits is Google's good threshold. Between 200 and 500 milliseconds needs improvement; above that is poor. On blogs, INP problems usually trace to heavy scripts and plugin code, so an audit of third parties is the first move.

### How do I reduce CLS from ads and images?

Set width and height on every image, reserve fixed-height space for every ad slot, and give embeds an aspect-ratio container. Layout shift happens when late content pushes the page; reserving the space before it loads removes the push.

### How can I check Core Web Vitals for free?

PageSpeed Insights gives you field and lab data for any URL, and Search Console's Core Web Vitals report shows field data grouped across your whole site. Both are free Google tools; field data is the one that counts for the assessment.

### Do Core Web Vitals affect Google rankings?

Yes, modestly — they are part of Google's page experience signals. Relevance still dominates: a fast page that answers poorly will not outrank a slower page that answers well. Treat vitals as a quality floor and a tiebreaker, and fix them mainly because readers leave slow, jumpy pages.

## Change one thing, then re-test

Work in this order: check Search Console's Core Web Vitals report to see whether you have a problem and which template it lives on. Fix images first — they are the most common cause and the cheapest win. Then scripts, then reserved space, then hosting. Change one category at a time and re-test in PageSpeed Insights, remembering that field data takes up to 28 days to fully reflect a fix.

These guides cover the neighboring ground:

- [SEO checklist for beginners](/guide/seo-checklist) — where speed sits in the full order of checks.
- [Blog layout best practices](/guide/blog-layout-ux-reader-retention) — the readability side of page experience.
- [How to do an SEO audit in about an hour](/guide/diy-seo-audit-1-hour-guide) — the timed audit that includes a vitals check.

Your readers will never thank you for a 2.4-second LCP. They will simply stay — which, on reflection, is the thank-you.

`
  },
  {
    id: 'post-seo-8',
    title: 'How to Do an SEO Audit Yourself in About an Hour (Free)',
    slug: 'diy-seo-audit-1-hour-guide',
    excerpt: 'A one-hour, first-pass SEO audit for a small site using only free Google tools: indexing, performance, speed, links, five pages read by hand, and a fix list sorted into fix this week, schedule, and ignore.',
    category: 'SEO',
    tags: ['SEO Audit', 'Technical SEO', 'Optimization', 'Site Maintenance'],
    coverImage: '/images/covers/diy-seo-audit-1-hour-guide.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-06-22',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to do an SEO audit', 'how to do a free SEO audit yourself', 'what to check in Google Search Console first', 'how long does an SEO audit take', 'how to find SEO problems on a small site', 'SEO audit vs SEO checklist difference', 'free SEO audit', 'Search Console checks', 'site audit steps'],
    metaDescription: 'A timed, free audit for a small site: where to click in Search Console and PageSpeed, what a problem looks like, what to fix first. Start the clock.',
    keyTakeaways: [
      'One hour, six blocks: site search, indexing, performance, speed, links, and five pages read by hand — then the findings become a sorted fix list.',
      'The Page indexing report is the highest-value stop: a page Google will not index gets no traffic whatever else you fix.',
      'Near-miss queries in positions 8–20 are the closest thing to low-hanging fruit in SEO — check whether the ranking page truly answers them.',
      'Sort findings into fix this week, schedule, and ignore — and cap the first pile at about five items so the list actually gets finished.',
      'Write everything down with dates; next audit, the comparison with this baseline is the most valuable page you own.',
    ],
    content: `
Short answer: yes, you can run a useful SEO audit on a small site in about an hour, free, with Google Search Console and PageSpeed Insights — as long as you accept what the hour is for. It will not find everything. It will find the problems that are actually costing you: pages Google cannot index, pages quietly losing clicks, near-miss queries one edit away from traffic, and speed problems on your templates. You work in timed blocks, you write down what you find, and you leave with a short fix list sorted by impact — not a 200-row spreadsheet that dies of neglect.

I run this audit on JaysMoneyGuides a few times a year. The structure below is the one I actually use, with the minutes attached, because an audit without a clock expands to fill a weekend.

## The hour at a glance

| Minutes | Block | What you are hunting |
|---|---|---|
| 0–5 | Search Google for your own site | Missing pages, junk pages, hacked or duplicate content |
| 5–20 | Page indexing report | Pages Google will not index, and why |
| 20–30 | Performance report | Pages losing clicks, near-miss queries, cannibalization |
| 30–40 | Core Web Vitals and PageSpeed | Template-wide speed problems |
| 40–45 | Links report | Orphan pages and your most-linked content |
| 45–50 | Check five pages by hand | Title, headings, intent, freshness on key pages |
| 50–60 | Build the fix list | Sort findings: fix this week, schedule, ignore |

Keep a notes document open from minute zero. A finding that is not written down with its URL is a finding you will rediscover next audit, which is a poor use of two hours.

## Minutes 0–5: search Google for your own site

Open a private browser window and search site:yourblog.com, with your real domain. Scroll the results with three questions in mind.

![Checklist of things to look for in a site: search, from tag pages and staging copies to foreign-language spam and duplicate or truncated titles.](/images/guides/diy-seo-audit-1-hour-guide/1-what-to-spot-in-a-site-search.webp "Note each kind of problem once. The Page indexing report gives you the real numbers next.")

Does your homepage appear, and do your important articles show up? Is anything there that should not be — tag and archive pages crowding out articles, staging or duplicate copies of the site, pages in languages you do not publish (a classic sign of a hacked site), or old pages you thought were deleted? And do the titles and descriptions shown look like yours, complete and readable, or truncated and duplicated?

This takes five minutes because you are pattern-spotting, not auditing every result. Anything wrong here is important out of proportion to its size: junk in the index and missing key pages are exactly the problems the next blocks will help you locate precisely.

## Minutes 5–20: the Page indexing report

In Search Console, open the Page indexing report (under Indexing in the menu). This is the highest-value fifteen minutes of the hour, because indexing problems are binary: a page Google will not index gets no search traffic at all, whatever else you fix.

Work the "Not indexed" reasons in this order. **Noindex excluded** — check whether any page you care about is in there; an accidental noindex from a redesign or plugin is the single most expensive quiet bug on small sites. **Crawled — currently not indexed** — Google visited and chose not to include the page; a few of these are normal (thin tag pages, duplicates), but an important article in this bucket is Google telling you the page did not clear its bar, and the fix is usually making it substantially better or merging it. **Not found (404)** — pages Google expects that no longer exist; redirect the ones that had value or links, and let true dead ends go. **Duplicate and canonical issues** — Google chose a different canonical than you did; check whether it is right (it often is) before fighting it.

Do not try to fix anything yet. Note each affected important URL, the reason, and move on. The fix list comes at minute 50.

## Minutes 20–30: the Performance report

Open the Performance report, set the range to the last three months, and compare with the previous period. Three checks, each quick.

![Three Performance report checks: compare periods to find pages losing clicks, find near-miss queries, and spot two URLs competing for one search.](/images/guides/diy-seo-audit-1-hour-guide/2-three-checks-in-the-performance-report.webp "Near misses already have Google's attention, so improving them usually pays back faster than new posts.")

**Pages losing clicks.** Sort pages by clicks and look for meaningful drops on important articles. A drop with stable impressions usually means lost positions or a changed results page; a drop in impressions suggests a demand or indexing change. Note the page and the size of the drop.

**Near-miss queries.** In the Queries view, filter to average positions roughly 8 to 20 — page two and the bottom of page one. These are queries where Google already half-believes in you. Check whether the ranking page actually answers that query well; a targeted edit or a dedicated article here is the closest thing SEO has to low-hanging fruit, and it is genuinely low.

**Two URLs competing for one query.** Filter by a query that matters and look at the Pages breakdown: if two of your pages split the impressions for it, they are diluting each other. Usually the fix is to merge them into the stronger page or differentiate their targets sharply. Note the pair; decide at minute 50.

## Minutes 30–40: Core Web Vitals and PageSpeed Insights

Open Search Console's Core Web Vitals report. You are not fixing individual pages in this block — you are identifying whether a template or page type is failing as a group, because group failures get fixed once, in the template, not forty times by hand.

Then take your homepage and your most important article template into PageSpeed Insights and read the diagnostics with your notebook open. On blogs the same culprits recur: oversized main images, a lazy-loaded hero image, too many font files, script weight from plugins, and layout shift from images and ads without reserved space. Note which of the three metrics fails and the top two diagnostics per metric. If your site is too small for field data, work from the lab diagnostics and do not lose sleep over it — my [Core Web Vitals guide](/guide/core-web-vitals-optimization-guide) covers the fix list in full.

## Minutes 40–45: the Links report

Five quick minutes in Search Console's Links report. Look at the internal links list from the bottom up: pages you care about with zero or one internal links pointing at them are effectively orphaned, and orphaned pages underperform for reasons that have nothing to do with their quality. Note them. Then glance at the top externally linked pages — those are your proven assets, and they should be linking onward to the pages you most want to lift. If your most-linked article links to nothing important, that is a finding too.

## Minutes 45–50: check five pages by hand

Pick your five most important pages — highest traffic, highest value, or the five you most want to rank — and open each one as a reader. Five minutes, five pages, one minute each, checking four things: does the title and H1 state plainly what the page answers; does the first screenful actually start answering it; do the headings let a skimmer follow the argument; and is anything visibly stale — dead recommendations, old dates presented as current, claims you would not defend today?

Automated reports cannot make these judgments, which is why this block exists. A page can pass every technical check and still be the wrong page. Note one concrete improvement per page, not ten.

## Minutes 50–60: turn the findings into a fix list

Now sort everything in your notes into three piles, and be ruthless, because the value of the audit is the sorting, not the finding.

![Decision for each audit finding: if it stops a page being indexed, found or used, fix it this week; if it only helps, schedule it; otherwise ignore it.](/images/guides/diy-seo-audit-1-hour-guide/3-sorting-every-finding.webp "Keep the fix-this-week list to five items. Anything beyond that goes under Schedule.")

**Fix this week:** anything that stops a page being indexed, found or used — the accidental noindex, the orphaned money page, the broken template. These are few by definition; if you have twenty, your audit found a fire, and the fire is the list. **Schedule:** improvements with real but slower payoff — near-miss query edits, merges of competing pages, speed fixes beyond the urgent one. Give each a rough date or it is a wish, not a schedule. **Ignore:** everything else, written down as ignored on purpose, so it stops nagging you and stays out of the next audit's way.

Cap the fix-this-week pile at what you will genuinely do — five items is a good ceiling. An audit that produces a list you abandon teaches you to stop auditing. An audit that produces five fixes you finish teaches you the opposite.

## Mistakes first-timers make with audits

**Auditing everything.** A full crawl with a paid tool produces thousands of rows, 95 percent of which are noise for a small site. This hour deliberately checks the few reports where signal lives. Depth in the right places beats breadth everywhere.

**Fixing as you go.** The moment you stop to repair a title at minute 12, the audit becomes a repair session and the remaining blocks never happen. Note it, keep moving, fix at the end with the full picture in front of you.

**Treating every Search Console label as an emergency.** Several indexing statuses are normal housekeeping — alternate pages with proper canonicals, redirects doing their job. The report describes; you decide. Panic is not a sorting category.

**No baseline.** Save the notes with dates and the key numbers. Next audit, the comparison — what changed since last time — is the most valuable page you own, and it only exists if this audit writes it down.

## What to do after the first audit

Finish the fix-this-week pile before the next audit, obviously. Then set the rhythm: this one-hour pass a few times a year suits most small sites, plus a quick indexing check after any redesign, migration or plugin change, because those are the moments the expensive bugs sneak in. Between audits, the ten minutes after publishing — index check, internal links in and out — prevents most findings from ever existing. My [SEO checklist](/guide/seo-checklist) is that per-article version, if you want it written down.

## Frequently asked questions

### How do I do a free SEO audit myself?

Use Google Search Console (indexing, performance and links reports) and PageSpeed Insights, in timed blocks, exactly as laid out above. Everything in this audit is free; paid crawlers add breadth a small site rarely needs before it has handled the basics.

### What should I check in Google Search Console first?

The Page indexing report. Pages Google will not index get no traffic regardless of anything else, and the report names the reason for each one. After indexing, the Performance report is next — it shows where clicks are being lost and which queries you nearly rank for.

### How long does an SEO audit take?

This first-pass audit takes about an hour on a small site, by design. A deep audit of a large site takes days, but a small site's costly problems live in a handful of reports that take minutes each to read. The hour is a feature: it forces prioritization.

### How do I find SEO problems on a small site?

Look where the signal concentrates: indexing exclusions for important pages, click drops and near-miss queries in Performance, template-wide failures in the Core Web Vitals report, and orphaned pages at the bottom of the Links report. Then read your five most important pages by hand.

### What is the difference between an SEO audit and an SEO checklist?

A checklist is a per-article routine — the same checks applied to each page as you publish it. An audit is a periodic site-wide review that hunts for problems across pages: indexing, trends, competing URLs, template issues. You need both; the checklist prevents, the audit catches what prevention missed.

## The point of the hour

An audit is not a verdict on your site; it is a triage. One hour, six reports, five pages read by hand, and a fix list short enough to actually finish. Do that a few times a year and the expensive problems — the invisible page, the quietly dying article, the orphaned guide — stop accumulating in the dark.

When a finding needs a deeper method, these guides have it:

- [Internal linking strategy for SEO](/guide/internal-linking-strategy-guide) — the full routine behind the Links report block.
- [How to improve Core Web Vitals on a small blog](/guide/core-web-vitals-optimization-guide) — the complete speed fix list.
- [How to find low-competition keywords](/guide/low-competition-keyword-research) — what to do with the near-miss queries you surface.

Start the clock.

`
  },
  {
    id: 'post-seo-9',
    title: 'How to Rank in the Google Map Pack: Local SEO',
    slug: 'local-seo-map-pack-mastery-guide',
    excerpt: 'Google ranks the map pack on relevance, distance and prominence. Here is the part you control: a complete Business Profile, consistent business details everywhere, reviews earned within the rules, and a website that backs it up.',
    category: 'SEO',
    tags: ['Local SEO', 'Google Business Profile', 'Map Pack', 'Small Business'],
    coverImage: '/images/covers/local-seo-map-pack-mastery-guide.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-06-18',
    updatedAt: '2026-12-01',
    readTimeMinutes: 11,
    difficulty: 'Beginner',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['how to rank in the Google Map Pack', 'how to show up in Google Maps search results', 'how to set up a Google Business Profile correctly', 'how to get more Google reviews legally', 'what is the Google Map Pack in local SEO', 'how to fix wrong business info on Google', 'local SEO basics', 'Google Business Profile', 'map pack ranking'],
    metaDescription: 'Google ranks local results on relevance, distance and prominence. Set up your Business Profile, earn reviews by the rules, and fix your site. Start today.',
    keyTakeaways: [
      'Google ranks the map pack on relevance, distance and prominence — you control the first and third, so that is where the work goes.',
      'A complete, accurate Business Profile is the foundation: real name with no keywords added, the most specific primary category, correct hours, real photos.',
      'Service-area businesses should hide their address and set service areas; shops customers visit should show it.',
      'Reviews must be earned within the rules: ask every customer, offer no incentives, never gate or buy — and respond to the negative ones too.',
      'Keep name, address and phone identical on your site, profile and every directory; agreement across sources is how Google trusts your details.',
    ],
    content: `
Short answer: the Google Map Pack — the map and three business listings that appear above the regular results for local searches — is ranked by Google on three things it names itself: relevance (how well a listing matches the search), distance (how close the business is to the searcher), and prominence (how well-known and well-reviewed the business is). You cannot do anything about distance. You can do a great deal about the other two, and nearly all of it is unglamorous profile hygiene: a completely and accurately filled Google Business Profile, a consistent name, address and phone across the web, reviews earned within Google's rules, and a website that backs the profile up. No ranking guarantees — anyone who offers you one for the map pack is selling something Google does not.

I write JaysMoneyGuides for online businesses, so let me be upfront: local SEO is the one topic here where the reader is usually a plumber, dentist, café or salon rather than a blogger. If that is you, welcome — this is the most directly money-connected hour of SEO work a local business can do.

## How Google decides which businesses show up

Google's own help documentation names the three factors, and it is worth taking them at face value rather than treating them as a riddle.

**Relevance** is how well your Business Profile matches what was searched. A profile with the right primary category, complete services and accurate details can match searches a sparse profile cannot. This is the factor your profile fields control.

**Distance** is how far each potential result is from the location used in the search — or, when the searcher does not specify a location, from where Google understands them to be. You cannot optimize your way closer to a searcher across town. Accept it and win the factors you control.

**Prominence** is how well-known the business is: its review count and rating, links to its website, citations in directories, and general presence on the web. Prominence is the slow factor — it is a reputation, measured. It is also the one that compounds, because the work that builds it (reviews, links, consistent listings) does not evaporate next month.

Notice what is absent from Google's list: paying for ads, stuffing keywords into your business name, and every trick sold in a forum. The map pack is refreshingly literal. Be a real, well-documented, well-reviewed business near the searcher, and the system is built to find you.

## Claim and verify your Business Profile

Everything starts with the Google Business Profile — the free listing that feeds the map pack. Search for your business on Google or Maps. If a listing exists, claim it; if none exists, create it at Google's business page. Verification proves to Google that you are the legitimate owner; depending on the business type it may happen by video recording, phone, email or postcard. Do not pay a third party for this — Google does not charge for profiles, and "Google listing services" that cold-call small businesses are a long-running scam genre.

One profile per real business location. A business with two genuine shops has two profiles; a business with one shop and a dream has one. Fake additional locations are the fastest route to suspension, and a suspended profile earns nothing while it is sorted out.

## Fill in every field, accurately

A complete profile is not busywork — completeness is relevance. Every field you leave empty is a set of searches you cannot match.

![Checklist of Google Business Profile fields: real business name, specific primary category, direct phone, regular and holiday hours, details and real photos.](/images/guides/local-seo-map-pack-mastery-guide/1-business-profile-fields-to-get-right.webp "Complete, accurate information is what lets Google match your profile to the right searches.")

- **Business name:** your real name, exactly as it appears on your signage and documents. Adding keywords ("Joe's Plumbing — Best Emergency Plumber in Town") violates Google's guidelines and risks suspension; it is also the most common violation I see.
- **Primary category:** the most specific category that describes the business itself — "Emergency plumber" territory rather than a service you offer. Categories are one of the strongest relevance signals you control; choose like it matters, because it does. Additional categories cover your other genuine lines of work.
- **Phone:** a direct local number that a human answers during open hours.
- **Hours:** regular hours kept accurate, plus holiday and special hours — a listing that says open when you are closed generates the angriest reviews in existence.
- **Services, attributes and details:** fill the service list, the attributes that apply (accessibility, payment options, who owns the business where Google offers those labels), and a plain description of what the business does.
- **Photos:** real photos of the premises, the team, the work. Profiles with genuine photos get measurably more engagement in Google's own reporting, and they do the human job too — a searcher choosing between three listings picks the one that looks like a real place.

## Service-area businesses hide their address

Not every business serves customers at its own address. Plumbers, cleaners, electricians and tutors travel to the customer — and Google has a specific setup for them that many get wrong.

![Decision chart: businesses serving customers at their address show it, those that travel hide it and list service areas, hybrids show both.](/images/guides/local-seo-map-pack-mastery-guide/2-should-your-profile-show-an-address.webp "P.O. boxes and virtual offices you don't actually work from aren't acceptable addresses either way.")

If customers come to your location — a shop, salon, office with signage — show the address. If you travel to customers, hide the address and define your **service areas** instead: the towns or region you actually cover. Hybrid businesses (a workshop you also visit clients from) can show the address and list service areas. Why it matters: displaying a home address you do not serve customers at can confuse distance calculations, worry customers who look you up, and put a residential address on the public map. Setting this correctly takes five minutes and is one of the most common fixes in local SEO.

## Keep your name, address and phone identical everywhere

Your business name, address and phone number — NAP, in the jargon — should read identically on your website, your Business Profile, and the directories and platforms that list you: Yelp, Facebook, Apple Maps, industry directories, your chamber of commerce. Identical means identical: same abbreviations, same suite number format, same phone number (not a call-tracking number in one place and the real one in another, unless you know exactly what you are doing).

The reasoning is simple corroboration. Google builds confidence in a business's details from agreement across sources; a business that appears under three name spellings and two phone numbers looks like three fuzzy businesses instead of one clear one. Auditing this is tedious — search your business name, open the top listings, fix the disagreements at the source. Tedious is fine. Tedious and done beats clever and pending.

## Ask for reviews, within Google's rules

Reviews feed prominence directly — count and rating both matter — and they are also the part of local SEO with actual rules that businesses break constantly, usually by accident.

Google's rules, plainly: you may ask customers to leave reviews, and you should make it easy — Google gives you a short review link or QR code from your profile, which is the clean way to do it. You may not offer incentives for reviews (no discounts, gifts or entries for five stars — for any review). You may not gate reviews: pre-screening customers and only inviting the happy ones, while steering unhappy ones elsewhere, is prohibited. You may not post fake reviews, have staff or family pose as customers, or buy reviews from a service — this is the violation Google hunts hardest, and it can also be an FTC problem, since endorsements law applies to reviews too.

What works within the rules is boring and effective: ask every customer, at the moment the work is done and they are happiest, with the link in hand. Respond to reviews — briefly, politely, including the negative ones, especially the negative ones, because your response is read by every future customer deciding whether you are reasonable. A steady trickle of genuine reviews beats a suspicious burst, in the algorithm and in the reader's eye alike.

## What to fix on your own website

Your website supports the profile; it does not replace it. Four pieces of work matter most.

![Four cards: a real location or service page, LocalBusiness structured data, page speed and basic SEO, and an optional embedded map.](/images/guides/local-seo-map-pack-mastery-guide/3-website-work-that-backs-up-the-profile.webp "Your site confirms the same details as your profile. It plays a supporting role, not the main one.")

**A real location or service page.** A page that says, in plain text, who you are, what you do, and the area you serve — written for a customer, not stuffed with every town name in a fifty-mile radius. Businesses with several genuine locations get a page per location, each with its own details.

**LocalBusiness structured data.** Schema markup on your site that states your name, address, phone, hours and type in machine-readable form, matching the profile exactly. It corroborates the profile the same way consistent citations do. My [schema markup guide](/guide/schema-markup-rich-snippets-guide) covers how to add and test it without breaking the rules.

**Basic speed and on-page health.** A local customer on a phone with one thumb is your harshest usability critic. The page should load fast, show the phone number where a thumb can hit it, and state the services plainly. The [SEO checklist](/guide/seo-checklist) covers these checks in order.

**An embedded map** is optional — it helps a customer confirm you are where you say you are, and it does no harm. It is garnish, not a ranking lever; do the first three first.

## Common mistakes that quietly cost you

**Keyword-stuffed business names.** Covered above, repeated because it is mistake number one: it risks suspension and it looks desperate to customers. Your real name, full stop.

**A profile created and abandoned.** Hours wrong at holidays, questions unanswered, photos from two renovations ago. Prominence decays; a profile is maintained or it is a liability.

**Review bursts from a service.** Ten five-star reviews in a weekend, from accounts with no history, in prose that sounds like one writer. Google's filters see this pattern professionally. Earn them one customer at a time.

**Inconsistent phone numbers.** A call-tracking number on the website, the real number on the profile, a third number on Yelp. Pick the real number as canonical and align everything to it.

**Ignoring the Q&A and messages.** Searchers ask questions on listings. Unanswered, they get answered by strangers. Check the profile monthly at minimum — put it in the calendar, because nobody remembers voluntarily.

## How to tell whether it's working

Use the Business Profile's own performance view (in Google Search or Maps, under Business Profile performance) and watch the numbers that correspond to money: calls, direction requests, and website clicks, plus the searches your profile appeared for. Compare month to month, not day to day — local demand has weather in it: seasons, weekends, local events. A rising trend in calls and directions over a quarter, alongside a growing review count, is the honest signature of this working. A ranking tracker screenshot for one keyword on one Tuesday is not.

## Who local SEO isn't for

If your business serves customers nationally or online — a pure e-commerce store, a blog, a SaaS product — the map pack is not your game, and your hours belong in ordinary SEO instead. Some hybrid cases exist (a local shop that also ships), and there the answer is both, local first, because the local customer is usually worth more per visit. But do not let anyone sell map pack work to a business with no map to be on.

## Frequently asked questions

### How do I show up in Google Maps search results?

Claim and verify your Google Business Profile, fill in every field accurately (real name, specific primary category, hours, services, photos), keep your name, address and phone consistent across the web, and earn genuine reviews steadily. Google then ranks you on relevance, distance and prominence for each search.

### How do I set up a Google Business Profile correctly?

Create or claim the profile, verify ownership by Google's method for your business type, and complete every field with accurate information — no keywords added to the name, no fake locations. Service-area businesses should hide their address and set their service areas instead.

### How do I get more Google reviews legally?

Ask every customer directly, at the point of a finished job, using the review link or QR code from your profile. Never pay or incentivize, never filter who gets asked, and never buy reviews. Respond to the reviews you get, including negative ones.

### What is the Google Map Pack in local SEO?

It is the block of three local business listings shown with a map at the top of many local searches — "near me" searches and service-plus-place searches. It sits above the regular organic results, which is why local businesses prize it.

### How do I fix wrong business info on Google?

Edit it in your Business Profile for Google's own surfaces, then fix the source everywhere else it appears — your website, directories, social profiles — because Google corroborates details across sources. For wrong info on an unclaimed listing, claim it first; for errors in Maps data itself, use the "Suggest an edit" route and expect it to be slower.

## Where to start this week

Four actions, in order, none requiring a consultant. Claim and verify the profile if you have not. Complete every field and upload real photos today. Fix the name, address and phone disagreements you can find in twenty minutes of searching your own business. And set up the review habit: the link from your profile, printed or saved where your team can reach it at the moment a job finishes.

Then let it compound, and check the performance numbers monthly. Local SEO is the rare marketing channel where the honest version and the effective version are the same version. Be findable, be accurate, be reviewed — and let distance do whatever it is going to do.

`
  },
  {
    id: 'post-seo-10',
    title: 'International SEO: When You Need Hreflang and How to Add It',
    slug: 'international-seo-hreflang-guide',
    excerpt: 'Most single-language blogs do not need hreflang at all. Here is the honest test for whether you do, how to choose a URL structure, the rules that make hreflang work, and the mistakes that quietly break it.',
    category: 'SEO',
    tags: ['International SEO', 'Hreflang', 'Global Growth', 'Technical SEO'],
    coverImage: '/images/covers/international-seo-hreflang-guide.webp',
    author: {
      name: 'Jay Lopez',
      role: 'Founder & Lead Strategist',
      avatar: '',
    },
    publishedAt: '2026-06-12',
    updatedAt: '2026-12-01',
    readTimeMinutes: 10,
    difficulty: 'Advanced',
    featured: false,
    views: 0,
    likes: 0,
    rating: 0,
    ratingCount: 0,
    seoKeywords: ['hreflang tags for international SEO', 'when do you need hreflang tags', 'how to add hreflang tags correctly', 'hreflang mistakes that break international SEO', 'should a blog use subdirectories or ccTLDs', 'does a single-language site need hreflang', 'international SEO', 'hreflang setup', 'multilingual sites'],
    metaDescription: 'Most single-language blogs don\'t need hreflang. Learn when you do, which URL structure to pick, and the mistakes that break it — check your setup here.',
    keyTakeaways: [
      'A single-language, single-country site does not need hreflang — with only one version of each page there is nothing to annotate.',
      'Every version must declare every version including itself, with valid codes, absolute URLs and return links running both ways.',
      'The code is en-GB, not en-UK — invalid region codes are one of the most common reasons hreflang gets ignored.',
      'Each version canonicals to itself; a canonical pointing across languages tells Google to drop the very page hreflang is trying to surface.',
      'Check demand by country in Search Console before translating, then stage the rollout: best articles first, one quarter of data before expanding.',
    ],
    content: `
Short answer: if your site publishes in one language for one country, you do not need hreflang, and adding it anyway can only break things. Hreflang is a set of tags that tell Google which language and regional version of a page to show each searcher — it matters only when you genuinely publish translated or region-specific versions of the same content. When that day comes, the rules are strict but learnable: every version must list every version including itself, the links must run both ways, the codes must be valid, and the URLs must be complete. Get one rule wrong and Google may ignore the whole set, which is why this article starts with the question most sites should answer "not yet" to.

I run JaysMoneyGuides in English for one audience, so my own hreflang setup is an empty file and a clear conscience. What follows is for the moment your site outgrows that — a real translation, a second country with its own prices and spelling, a genuine second audience.

## Do you need hreflang at all? The honest test

Hreflang solves exactly one problem: you have equivalent pages in different languages or for different regions, and you want Google to serve the right one to each searcher instead of showing a German reader your English page (or ranking the wrong one and burying the right one). If you do not have equivalent pages, there is nothing for hreflang to point at, and no benefit to simulate.

Two situations that look like hreflang problems are not. A single-language site that gets some foreign visitors does not need it — Google will show your page to anyone it suits, in the language it is written. And a site with a handful of translated posts among hundreds has a content decision to make first (is that language a real commitment?) before it has a tagging task. Hreflang is the last step of an international strategy, not the first.

When you do have the versions — a real Spanish edition, a UK version with pounds and local terms alongside the US original — then hreflang is not optional decoration. Without it, Google treats near-identical regional pages as duplicates and picks one; with it, you are telling Google the relationship explicitly, and it can serve each audience its own version.

## Choosing a URL structure for other languages or countries

Before tags, structure. Google supports three main ways to organize international versions, and the choice is hard to reverse, so make it deliberately.

| Structure | Example | Strengths | Costs |
|---|---|---|---|
| Country domain (ccTLD) | yourblog.de | Strongest country signal; clear separation | Expensive; separate authority per domain; more maintenance |
| Subdomain | de.yourblog.com | Easy to set up; can host separately | Weaker geographic signal; treated somewhat separately |
| Subdirectory | yourblog.com/de/ | One domain, shared authority, simplest to maintain | Weakest country signal per section; one site to break |

For most small sites adding a language, the subdirectory wins on practicality: one domain to maintain, one Search Console property, all authority pooled. Choose ccTLDs when a country operation is genuinely its own business with its own team and budget. Choose subdomains when technical constraints force your hand. What you should not do is mix structures per language on a whim — consistency makes the tagging, the analytics and your own sanity all simpler.

A related decision: target by **language** (one Spanish version for all Spanish speakers) or by **language and country** (Spanish for Mexico, Spanish for Spain, with local currency, terms and examples). Country versions multiply your maintenance by exactly the number of countries. Start with language-only unless a version's content genuinely differs by country — prices in local currency, country-specific law, shipping — because every regional version is a page you must keep updated forever.

## How hreflang works

The mechanism is a set of annotations: on every version of a page, you declare the full set of versions and their language (and optionally region) codes. Google reads the set, checks that the versions point at each other consistently, and uses it to swap the right URL into results for each searcher.

![Checklist of hreflang rules: language code first, every version lists all versions, links go both ways, full URLs and an x-default fallback.](/images/guides/international-seo-hreflang-guide/1-the-hreflang-rules-in-one-place.webp "Hreflang helps Google pick between your versions. It doesn't rank any of them higher.")

The rules that make it work, all documented by Google:

- **Language code first, region second.** Codes use ISO formats: "en" for English, "en-GB" for English as used in Great Britain, "es" for Spanish generally, "es-MX" for Spanish in Mexico. The region code is a country code — which is why "en-UK" is wrong (the country code for the United Kingdom is GB, not UK; UK is specially reserved and not the valid code here).
- **Every version lists all versions, including itself.** A set of three versions means three annotations on each of the three pages, one of which points at the page itself. A page that lists the others but not itself breaks the set.
- **The links run both ways.** If page A declares page B as its Spanish version, page B must declare page A as its English version. One-way declarations are treated as errors and the annotations can be ignored entirely — this return-link rule is the single most common cause of hreflang doing nothing.
- **Use full, absolute URLs.** Complete https URLs, identical to the canonical URLs of the versions — no relative paths, no mismatched protocol.
- **Add an x-default.** One annotation with the value x-default points at the fallback version — the page to show searchers whose language matches none of your versions, often a language selector or your main English page.

### The three ways to add it

You can place the annotations in the HTML head of each page, in your XML sitemap, or in HTTP headers for non-HTML files. For a small site, the sitemap method is usually kindest: the tags live in one file instead of in every page template, so adding a version means editing one place. HTML head tags are fine for a handful of pages. Whichever you choose, choose one method and keep it consistent, and remember the set must be updated on every version every time a version is added or removed — the sitemap method makes that a single edit, which is precisely why I recommend it.

## What Google ignores, and what it tells you not to do

![Four cards: the lang attribute doesn't set language for Google, avoid automatic redirects, add visible language links, and the hreflang report is gone.](/images/guides/international-seo-hreflang-guide/2-what-google-ignores-or-advises-against.webp "Google reads the visible content to decide a page's language.")

A few persistent myths to clear. The HTML lang attribute on your page does not set the language for Google — Google has said it largely ignores it and works out language from the content itself; keep it correct for accessibility and other tools, but it is not your international SEO. Do not auto-redirect visitors by IP or browser language to a different version: Googlebot generally crawls from the US without a language header, so redirects can hide your other versions from the crawler, and they infuriate travelers who wanted the original. Instead, show a visible, dismissible suggestion and let people choose — and always provide visible links between versions so humans and crawlers can walk between them.

Also know that Search Console's old dedicated hreflang report is gone; validation now happens through external tools and by checking the annotations yourself. That raises the premium on getting the set right at setup and re-checking it after any site change, because nobody at Google is going to flag the error for you.

## Is machine translation a problem?

Nuance needed, because the slogans outrun the facts. Google's spam policies target scaled, low-value generated content — and its guidance on translated content has long warned about purely automatic translations published without human review, which can read as low-quality or spammy when they are bad. But machine translation itself is not banned, and modern translation tools produce drafts that a fluent human can edit into genuinely good pages quickly.

The workable standard: a native or fluent speaker reviews and edits every translated page before it publishes, fixing not just errors but idioms, examples, currency and references that do not travel. A page you would be embarrassed to read aloud in that language is not ready, whatever produced the draft. And translate your best content first — a small, excellent Spanish section beats a large, robotic one, for readers and for every quality system Google runs.

## Common hreflang mistakes

The same handful of errors account for nearly every broken setup.

![Table of four hreflang mistakes and their fixes: missing return links, invalid codes like en-UK, cross-language canonicals and relative URLs.](/images/guides/international-seo-hreflang-guide/3-common-hreflang-mistakes-and-fixes.webp "A template change can drop the tags without warning, so recheck them in regular audits.")

| Mistake | Why it breaks | Fix |
|---|---|---|
| Missing return links | Google requires bidirectional confirmation; one-way sets get ignored | Every version declares every version, including itself |
| Invalid codes like en-UK | UK is not the valid country code | Use en-GB for the United Kingdom; check codes against the ISO lists |
| Cross-language canonicals | A canonical from the Spanish page to the English page tells Google the Spanish page should not be indexed, fighting the hreflang | Each version canonicals to itself |
| Relative URLs | Hreflang requires absolute URLs; relative ones are invalid | Use full https URLs matching the canonicals |

Two more worth naming in prose. **Annotating pages that are not equivalents** — pointing hreflang between pages on different topics because they sit in matching folders — confuses the swap logic and dilutes the signal; versions must be genuine equivalents. And **letting the set rot**: a version is deleted or its URL changes, the annotations on the surviving pages still point at it, and the set degrades quietly. Any time a version changes, the set changes — another argument for keeping the tags in one sitemap file.

## Check for demand before you translate anything

Translation is the most expensive content decision a small site makes, so demand evidence comes first. Search Console's Performance report, filtered by country, shows whether readers in a country already find you and what they search for. Your analytics show the same by language. If a country already sends you meaningful traffic in English, a proper version for it has a proven audience. If the numbers are a rounding error, the translation is a hope, not a plan — write more for the audience you have.

Then stage it: translate your proven top articles, tag them correctly, and watch that country's impressions and clicks for a quarter before expanding. International SEO compounds like everything else in search — slowly, then noticeably — and a staged rollout lets you stop cheaply if the audience does not materialize.

## Frequently asked questions

### When do you need hreflang tags?

When you publish equivalent pages in more than one language, or regional versions of the same page for different countries, and you want Google to serve the right version to each searcher. One language and one country means no hreflang — there is nothing for it to connect.

### How do I add hreflang tags correctly?

Declare the full set of versions on every version (or in your sitemap): valid language and region codes, absolute URLs matching the canonicals, an entry for the page itself, an x-default fallback, and return links in both directions. Then validate the set with a checker after any change.

### What are the most common hreflang mistakes?

Missing return links, invalid codes (en-UK instead of en-GB), canonical tags pointing across languages, and relative URLs. Each is covered with its fix in the table above. A fifth, slower mistake is never updating the set when a version is added, moved or deleted.

### Should a blog use subdirectories or ccTLDs?

Subdirectories (yourblog.com/de/) for most small sites: one domain, shared authority, simplest maintenance and tagging. ccTLDs suit country operations that are genuinely separate businesses with their own budgets. Subdomains sit between, usually chosen for technical reasons.

### Does a single-language site need hreflang?

No. With one version of each page there is nothing to annotate, and adding hreflang pointing at itself adds risk without benefit. Revisit the question when you publish your first real translated or regional version.

## The short version

Hreflang is precise plumbing for a specific situation. If you do not have versions, skip it with confidence and spend the hour on content. If you do have versions, the discipline is total: complete sets, valid codes, absolute URLs, self-canonicals, bidirectional links, one x-default — maintained every time a version changes.

When the neighboring technical work calls, these guides cover it:

- [SEO checklist for beginners](/guide/seo-checklist) — the full order of checks this fits into.
- [How to build topical authority with clusters](/guide/topical-authority-topic-clusters) — structuring a new language section as its own cluster.
- [How to find low-competition keywords](/guide/low-competition-keyword-research) — checking demand in the new language before you commit to it.

International audiences are won the same way home audiences are: real content, correctly labeled, maintained like you mean it. The tags are just the labels.

`
  }
];
