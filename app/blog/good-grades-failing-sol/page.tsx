import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingNav } from '@/components/marketing/landing-nav'
import { LandingFooter } from '@/components/marketing/landing-footer'

export const metadata: Metadata = {
  title: "My Child Has Good Grades but Failed the SOL: What's Going On?",
  description:
    "A Virginia parent's guide to understanding why strong classroom grades don't always predict SOL scores — what causes the gap, how to find it in the score report, and how to close it.",
  keywords: [
    'good grades failed SOL Virginia',
    'child fails SOL test but has good grades',
    'why did my child fail the SOL',
    'Virginia SOL score lower than expected',
    'classroom grades vs SOL test scores',
    'SOL test preparation Virginia',
    'Virginia SOL grade gap',
    'SOL reporting categories Virginia',
  ],
  alternates: { canonical: 'https://solprep.app/blog/good-grades-failing-sol' },
  openGraph: {
    type: 'article',
    publishedTime: '2026-12-14',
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
      { '@type': 'ListItem', position: 3, name: 'My Child Has Good Grades but Failed the SOL', item: 'https://solprep.app/blog/good-grades-failing-sol' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: "My Child Has Good Grades but Failed the SOL: What's Going On?",
    datePublished: '2026-12-14',
    author: { '@type': 'Organization', name: 'SolPrep' },
    publisher: { '@type': 'Organization', name: 'SolPrep', url: 'https://solprep.app' },
    url: 'https://solprep.app/blog/good-grades-failing-sol',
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
          My Child Has Good Grades but Failed the SOL: What&apos;s Going On?
        </h1>
        <p className="text-sm text-muted-foreground mb-12">December 14, 2026 · 5 min read</p>

        <div className="space-y-8 text-muted-foreground leading-relaxed text-sm">

          <section className="space-y-3">
            <p>
              Your child brings home As and Bs. Their teacher says they&apos;re doing well. And then the SOL score
              report arrives showing a 370 — a score that didn&apos;t pass.
            </p>
            <p>
              This is one of the most disorienting things a Virginia parent can experience. It feels like a
              contradiction. How can a child who is passing their classes fail a standardized test on the same
              material? The short answer is that classroom grades and SOL scores measure overlapping but meaningfully
              different things — and understanding that difference is the first step toward closing the gap.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Grades and SOL tests measure different things</h2>
            <p>
              Classroom grades combine many factors: homework completion, participation, project quality, effort,
              and performance on in-class assessments spread across the whole year. A child who works hard, turns in
              assignments, and shows improvement over time will often earn a solid grade even if their mastery of
              specific standards is uneven. That&apos;s not a flaw in classroom grading — it reflects a richer picture
              of learning than a single test can capture.
            </p>
            <p>
              The SOL, by contrast, is a snapshot. It tests only standards mastery, in one sitting, under time pressure,
              using a specific multiple-choice format. There is no credit for effort, no partial points, no averaging
              across the year. The question is simply: at this moment, can this child demonstrate mastery of these
              specific Virginia standards?
            </p>
            <p>
              A child can earn a B in fourth-grade math while still having meaningful gaps in fractions or elapsed
              time — because the class covered those topics for two weeks in November, the child did reasonably well
              on the unit test, and that grade averaged into the whole year. The SOL, administered in May, will test
              fractions again from scratch. If those gaps never got fully closed, they show up in the spring.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">The format gap: multiple choice is a skill</h2>
            <p>
              Virginia SOL tests are almost entirely multiple choice — four options, one correct answer, 40–50
              questions, a countdown timer visible on screen. For many students, that format is simply less familiar
              than what they encounter in class — written responses, fill-in-the-blank, worksheets, oral answers.
            </p>
            <p>
              Multiple choice is harder than it looks. Good test writers construct distractors — wrong answers that
              reflect common mistakes or partial understanding. A student who half-understands a concept will often
              pick a plausible-but-wrong answer, while a student who knows the material cold might still second-guess
              themselves under time pressure. Test format familiarity — having practiced the same question style under
              similar conditions — meaningfully reduces this risk. A child who has never encountered the specific
              wording and structure of real VDOE questions is at a real disadvantage even if they know the content.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Reading comprehension affects every subject</h2>
            <p>
              Virginia SOL math tests are almost entirely word problems. By grades 5 through 8, many questions involve
              multi-sentence scenarios, embedded data tables, or multi-step setups that require careful reading before
              any math happens. A student who reads slowly, or who struggles to hold complex text in working memory,
              may know the math and still miss questions because the reading load overwhelmed them before they got to
              the numbers.
            </p>
            <p>
              This is one of the most common causes of the grades-vs-SOL gap in math: the child can do the
              computation on a worksheet where numbers are presented directly, but struggles on the SOL when the
              same concept arrives wrapped in a paragraph. If a child has an IEP or 504 plan that includes
              text-to-speech, it&apos;s worth making sure they practice with that accommodation active — because
              that support exists precisely to remove this barrier, and it should be in place for practice as well
              as for the real test.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Common weak spots by grade</h2>
            <p>
              Certain topics are where Virginia students lose the most points even when they&apos;ve covered them
              in class. In grades 3–4: fractions, elapsed time, and measurement conversions. In grade 5: decimal
              operations, order of operations, and comparing fractions with unlike denominators. In grades 6–7:
              ratios, proportional reasoning, and algebraic expressions. In grade 8: linear functions, slope, and
              interpreting graphs.
            </p>
            <p>
              In reading, inference is the most consistently difficult skill across every grade — not summarizing
              what happened, but explaining why a character made a choice, identifying an implied main idea, or
              determining an author&apos;s purpose from indirect evidence. Literary craft questions — figurative
              language, point of view, how word choice shapes tone — are also consistently challenging because
              they are taught in class but rarely practiced with unfamiliar passages under time pressure. A child
              can answer these questions confidently when they&apos;ve read the text before class and discussed it
              as a group, but struggle when it&apos;s a passage they&apos;ve never seen and the clock is running.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What the score report actually tells you</h2>
            <p>
              The overall scaled score — the number between 0 and 600 — tells you whether your child passed
              (400 or above) but not much else. The most useful part of the score report is the reporting category
              breakdown: a table showing correct/total ratios for each topic area tested.
            </p>
            <p>
              A child who scored a 370 overall and got 3/9 in &quot;Number and Number Sense&quot; has a specific gap,
              not a general one. That category tells you exactly where practice time should go. A child who scored
              a 420 — just barely passing — but got 4/10 in &quot;Measurement and Geometry&quot; also has a specific
              gap: one that targeted practice can close before the next test. The reporting category breakdown is the
              most diagnostic tool Virginia gives parents, and most parents never look past the overall score number.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Closing the gap: what actually works</h2>
            <p>
              The most effective way to close the grades-vs-SOL gap is consistent, targeted practice using real
              VDOE questions — not generic review sheets. Virginia SOL questions have a specific style, vocabulary,
              and structure that workbooks and apps built around national standards don&apos;t replicate. Test format
              familiarity is a real, measurable factor in performance, and children who have practiced with actual
              VDOE question style are noticeably more comfortable when they encounter it on test day.
            </p>
            <p>
              Short, daily practice sessions — 10 to 15 minutes, four or five times per week — outperform long
              weekend sessions. Research on spaced practice is clear on this: memory consolidation happens between
              sessions, not during them. Starting in December or January gives families 20–25 weeks before the
              spring testing window, enough time for consistent practice to compound without last-minute pressure.
            </p>
            <p>
              Focus practice on the reporting categories where points were lost, not on a full review of everything.
              A child who scored 8/9 in one category doesn&apos;t need more practice there. The 3/9 category does.
              Targeted practice in the actual weak area produces more score improvement per hour than general review.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">If your child has an IEP or 504 plan</h2>
            <p>
              Classroom grades can mask an accommodation gap. A child who receives text-to-speech in class has
              that support built into their daily work — their grade reflects their learning with that support
              in place. The SOL should provide the same support, but only if it is correctly documented in the
              student&apos;s plan specifically for state testing and confirmed with the testing coordinator before
              the spring window opens.
            </p>
            <p>
              Equally important: the accommodation needs to feel automatic. A child who uses text-to-speech at
              school but practices for the SOL at home without it isn&apos;t building familiarity with their actual
              test experience. If your child has accommodations, practice should use those accommodations every time.
              An unfamiliar tool on test day adds cognitive load instead of removing it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">The gap is specific and closeable</h2>
            <p>
              Good classroom grades and a non-passing SOL score are not a contradiction — they are a signal. They
              tell you that something in the gap between daily classroom performance and standardized test conditions
              needs attention. Usually it is one or two specific topic areas, plus some combination of test format
              unfamiliarity, time pressure, and reading load.
            </p>
            <p>
              SolPrep gives every Virginia family free access to 3,700+ questions pulled directly from VDOE released
              SOL tests, organized by grade, subject, and reporting category. The parent dashboard shows accuracy by
              topic after every session, so you can track exactly where the gap is and watch it close over time.
              Every IEP and 504 accommodation is built in: text-to-speech, dyslexia-friendly font, bionic reading,
              high contrast, extended time (no-timer mode), step-by-step hints, and reduced distractions.
            </p>
            <p>
              If your child has good grades and a score report that doesn&apos;t match, the score report tells you
              where the gap is.{' '}
              <a href="https://solprep.app/signup" className="text-primary underline">Start practicing free at SolPrep</a>{' '}
              and give them the targeted, format-familiar practice that closes it.
            </p>
          </section>

        </div>
      </main>

      <LandingFooter isLoggedIn={isLoggedIn} />
    </div>
  )
}
