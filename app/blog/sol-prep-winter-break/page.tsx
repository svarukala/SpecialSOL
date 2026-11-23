import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingNav } from '@/components/marketing/landing-nav'
import { LandingFooter } from '@/components/marketing/landing-footer'

export const metadata: Metadata = {
  title: 'Make Winter Break Count: 5 Low-Key SOL Prep Ideas for the Holidays',
  description:
    'Winter break is a rare 2-week window with no homework and no rushed mornings. Here are 5 ways to use it for Virginia SOL prep that don\'t feel like school.',
  keywords: [
    'Virginia SOL prep winter break',
    'SOL practice holiday break',
    'SOL prep December January',
    'Virginia SOL parent tips',
    'winter break academic learning',
    'SOL review at home',
    'SOL practice grades 3-8',
    'free Virginia SOL practice',
  ],
  alternates: { canonical: 'https://solprep.app/blog/sol-prep-winter-break' },
  openGraph: {
    type: 'article',
    publishedTime: '2026-11-23',
    authors: ['SolPrep'],
  },
}

const JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://solprep.app' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://solprep.app/blog' },
      { '@type': 'ListItem', position: 3, name: 'Make Winter Break Count: 5 Low-Key SOL Prep Ideas for the Holidays', item: 'https://solprep.app/blog/sol-prep-winter-break' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Make Winter Break Count: 5 Low-Key SOL Prep Ideas for the Holidays',
    datePublished: '2026-11-23',
    author: { '@type': 'Organization', name: 'SolPrep' },
    publisher: { '@type': 'Organization', name: 'SolPrep', url: 'https://solprep.app' },
    url: 'https://solprep.app/blog/sol-prep-winter-break',
  },
]

export default async function ArticlePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const isLoggedIn = !!user

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <LandingNav isLoggedIn={isLoggedIn} />

      <main className="max-w-2xl mx-auto px-4 py-16 sm:py-24">
        <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          ← All posts
        </Link>

        <div className="mt-6 mb-2 text-sm font-semibold text-primary uppercase tracking-wide">Education</div>
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-4">
          Make Winter Break Count: 5 Low-Key SOL Prep Ideas for the Holidays
        </h1>
        <p className="text-sm text-muted-foreground mb-12">November 23, 2026 · 5 min read</p>

        <div className="space-y-8 text-muted-foreground leading-relaxed text-sm">

          <section className="space-y-3">
            <p>
              Winter break is a rare gift for SOL prep that most families don&apos;t use — not because they
              don&apos;t want to, but because the last thing anyone wants to do over the holidays is sit down
              with a worksheet. The good news: effective SOL prep doesn&apos;t look like worksheets. It looks
              like 10 minutes in the morning before cartoons, a quick question on the way to grandma&apos;s
              house, and a reading routine that the whole family does together.
            </p>
            <p>
              Virginia SOL tests run in late April through early June. If your child is in grades 3–8,
              that&apos;s about 20 weeks from now — a comfortable runway, but only if practice has started
              before January. The families who arrive at spring testing calm and prepared are almost always
              the ones who built short, consistent habits in the fall and winter. Here are five ways to use
              the break wisely, without ruining it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">1. Keep sessions to 10 minutes — seriously</h2>
            <p>
              The research on spaced practice is unambiguous: short sessions distributed over time beat long
              sessions concentrated close to the test. Ten minutes every day for two weeks is more effective
              than a two-hour session on the last Sunday before school starts. It also generates far less
              resistance from kids, which matters enormously when you&apos;re asking them to do school work
              during a break.
            </p>
            <p>
              Pick a consistent time — right after breakfast, right after lunch — and keep it short enough
              that it ends before anyone gets frustrated. The goal over break isn&apos;t to cover everything.
              The goal is to keep the material from going cold so that the spring review period doesn&apos;t
              start from scratch. Two weeks of 10-minute daily sessions is 14 practice sessions — roughly
              equal to one full month of three-times-per-week practice at school.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">2. Use real VDOE questions, not generic review packets</h2>
            <p>
              Virginia SOL questions have a specific style — particular vocabulary, particular formats,
              particular levels of multi-step reasoning. A child can know the material cold and still lose
              points on the actual test if the question format is unfamiliar. Test format familiarity is a
              real, measurable factor in test performance, and it only comes from practicing with questions
              that match what the SOL actually looks like.
            </p>
            <p>
              Generic review packets and workbooks are built for broad markets. The questions they contain
              may cover the same topics as SOL standards, but they don&apos;t match the actual test experience.
              The Virginia Department of Education publishes released tests — real questions from real past
              SOL exams — as public domain documents. SolPrep extracts and organizes all of them into
              interactive practice sessions by grade, subject, and topic. When your child practices on
              SolPrep, every question is authentic VDOE material.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">3. Find one weak category and work there</h2>
            <p>
              If your child took a spring SOL test and you have the score report, pull it out now. Look
              past the overall scaled score at the reporting category table — the breakdown by topic area
              that appears on every Virginia SOL score report. Each row shows a correct/total ratio for
              that category.
            </p>
            <p>
              Find the weakest row and make it the focus of winter break practice. This is not about drilling
              the same content endlessly — it&apos;s about spending limited practice time where it will
              produce the most growth. A child who scored 3/8 in &quot;Measurement and Geometry&quot; has
              a specific, identifiable gap that targeted practice can close. A child who scored 7/8 in
              &quot;Number and Number Sense&quot; doesn&apos;t need to spend break time there.
            </p>
            <p>
              If you don&apos;t have last spring&apos;s score report, start with the hardest topic for
              your child&apos;s grade instead: fractions and elapsed time in grades 3–4, decimal operations
              in grade 5, ratios and proportional reasoning in grades 6–7, linear functions in grade 8.
              These are the reporting categories where Virginia students most consistently lose points.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">4. Make reading part of the daily routine</h2>
            <p>
              Reading SOL performance correlates with how much a child reads outside of school — not because
              reading volume teaches test strategies, but because it builds the fluency, vocabulary, and
              comprehension stamina that SOL reading questions require. A child who reads regularly encounters
              unfamiliar words in context and develops intuition for how authors organize ideas. Those are the
              exact skills the reading SOL tests.
            </p>
            <p>
              Winter break is a natural time to build a family reading habit — a chapter before bed, a
              magazine at breakfast, a library trip between activities. For grades 3–5, include nonfiction:
              the SOL reading test at every grade has a nonfiction passage, but many kids read almost entirely
              fiction at home. For grades 6–8, paired passages (two related texts on the same topic) are a
              consistent challenge on the SOL. Reading two articles on the same subject and comparing them
              is a low-effort prep activity that builds exactly that skill.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">5. Practice with the same accommodations your child uses at school</h2>
            <p>
              If your child has an IEP or 504 plan with test accommodations — text-to-speech, dyslexia font,
              extended time, high contrast — they should practice at home with those same accommodations
              active. This is one of the most important and most overlooked aspects of SOL prep for families
              with special needs students.
            </p>
            <p>
              An accommodation that feels unfamiliar on test day adds cognitive load instead of removing it.
              A child who has practiced with text-to-speech at home knows exactly what it sounds like, when
              to pause it, and how to use it efficiently. A child who encounters it for the first time during
              the actual assessment spends mental energy managing a new tool instead of answering questions.
              Practice is what makes accommodations effective — not just having them listed in the plan.
            </p>
            <p>
              SolPrep includes all standard VDOE accommodations built into every practice session:
              text-to-speech, OpenDyslexic font, bionic reading, extended time (no-timer mode), high
              contrast, and reduced distractions. Parents set them once per child from the dashboard and
              they apply automatically every session. No configuration needed each time you sit down to practice.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What to skip over break</h2>
            <p>
              A few things that feel like preparation but aren&apos;t: watching educational videos about SOL
              topics is passive — it doesn&apos;t build the retrieval fluency that test-taking requires.
              Redoing work from school notebooks revisits already-mastered content rather than addressing
              real gaps. And loading up a full tutoring schedule over break often backfires, because it
              makes the break feel like extended school and increases the anxiety and resistance that makes
              spring prep harder.
            </p>
            <p>
              The goal over break is specifically to keep material accessible and to close one meaningful
              gap — not to simulate test conditions or intensify pressure. That comes in March and April
              when the testing window is close. Right now, easy and consistent beats hard and exhausting.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">The 20-week window</h2>
            <p>
              Kids who arrive at March feeling prepared for the SOL approach the actual test differently
              than kids who arrive feeling behind. The difference is usually not what happened in March —
              it&apos;s what happened in November and December. The families who start consistent practice
              now have enough time to work through weak areas gradually, without the last-minute pressure
              that makes testing stressful.
            </p>
            <p>
              Ten minutes a morning over winter break is a low bar with a meaningful payoff. It keeps
              the material from going cold, gives your child two weeks of quiet practice before school
              resumes, and sets up the kind of spring review that feels like reinforcing something familiar
              rather than relearning something forgotten.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Start free at SolPrep</h2>
            <p>
              SolPrep is free Virginia SOL practice for grades 3–8 — real VDOE released questions, three
              adaptive learning tiers, and all standard IEP/504 accommodations built in. Set up a child
              profile in a few minutes and have a practice session ready before the break begins.
            </p>
            <p>
              <a href="https://solprep.app/signup" className="text-primary underline">
                Start practicing free at SolPrep
              </a>
              {' '}— no credit card, no subscription, no catch.
            </p>
          </section>

        </div>
      </main>

      <LandingFooter isLoggedIn={isLoggedIn} />
    </div>
  )
}
