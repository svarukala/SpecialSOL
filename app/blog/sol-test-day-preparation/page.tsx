import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingNav } from '@/components/marketing/landing-nav'
import { LandingFooter } from '@/components/marketing/landing-footer'

export const metadata: Metadata = {
  title: 'SOL Test Day: What to Expect and How to Prepare Your Child the Night Before',
  description:
    'Virginia SOL tests run late April through early June. This guide walks parents through exactly what test day looks like — computers, timing, accommodations — and what to do the night before and morning of.',
  keywords: [
    'SOL test day preparation',
    'Virginia SOL test day tips',
    'what to expect SOL test',
    'night before SOL test',
    'SOL morning routine',
    'Virginia SOL accommodations test day',
    'SOL test format computer',
    'how to prepare child SOL test',
  ],
  alternates: { canonical: 'https://solprep.app/blog/sol-test-day-preparation' },
  openGraph: {
    type: 'article',
    publishedTime: '2026-11-16',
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
      { '@type': 'ListItem', position: 3, name: 'SOL Test Day: What to Expect and How to Prepare Your Child the Night Before', item: 'https://solprep.app/blog/sol-test-day-preparation' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'SOL Test Day: What to Expect and How to Prepare Your Child the Night Before',
    datePublished: '2026-11-16',
    author: { '@type': 'Organization', name: 'SolPrep' },
    publisher: { '@type': 'Organization', name: 'SolPrep', url: 'https://solprep.app' },
    url: 'https://solprep.app/blog/sol-test-day-preparation',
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
          SOL Test Day: What to Expect and How to Prepare Your Child the Night Before
        </h1>
        <p className="text-sm text-muted-foreground mb-12">November 16, 2026 · 6 min read</p>

        <div className="space-y-8 text-muted-foreground leading-relaxed text-sm">

          <section className="space-y-3">
            <p>
              Months of practice can feel like nothing if test day itself is a surprise. Kids who have done
              well in practice sessions sometimes underperform on the actual SOL — not because they forgot
              the content, but because the environment was unfamiliar: a different room, a strict proctor,
              a countdown clock, the quiet rustle of other students finishing early.
            </p>
            <p>
              The best thing parents can do is make test day feel predictable. This guide walks through
              exactly what your child will experience on Virginia SOL test day — and what you can do
              the night before and morning of to give them the best chance.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">When SOL tests happen</h2>
            <p>
              The primary Virginia SOL testing window runs from late April through early June each school
              year. Schools set their own specific dates within that window, and your child&apos;s teacher
              or school website will post the exact days. Math and Reading tests are typically scheduled
              on different days, often a week or more apart.
            </p>
            <p>
              Your child will know their test date at least a week in advance. If you haven&apos;t seen it
              yet, ask their teacher or check the school&apos;s testing calendar — knowing the date early
              gives you time to build in a few more practice sessions without last-minute panic.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What the test actually looks like</h2>
            <p>
              Virginia SOL tests are taken on computers — not paper. Students sit in a designated testing
              room (usually their regular classroom or a computer lab), and each student has their own
              workstation. The test is almost entirely multiple choice: four options, one correct answer.
              Most tests have 40–50 questions.
            </p>
            <p>
              Math tests are split into two sections: a calculator-inactive section (no calculator allowed)
              and a calculator-active section (calculator provided or permitted). Reading tests are
              passage-based — students read a text and then answer questions about it. Each passage is
              typically followed by 4–8 questions on comprehension, vocabulary, and literary craft.
            </p>
            <p>
              The test is timed. Time limits vary by grade and subject but are generally 60–80 minutes.
              Students who finish early can review answers before submitting. The countdown clock is visible
              on screen throughout — which is part of why practicing in a timed environment at home
              matters so much.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What your child can and can&apos;t bring</h2>
            <p>
              School testing rules are strict, and knowing them in advance prevents stress at the door.
              Students typically may not bring phones (which must stay in bags or lockers), food or drinks,
              notes or reference materials, or anything that could be used to look up answers.
            </p>
            <p>
              What is allowed varies by test. For math, scratch paper is usually provided — your child
              can write out work by hand even though the test is on a computer. Some schools allow a
              school-issued calculator during the calculator-active section. If your child normally uses
              a specific keyboard or mouse in class, ask the teacher whether they can use the same setup
              for the test, since unfamiliar equipment can slow them down.
            </p>
            <p>
              If your child has documented accommodations — extended time, text-to-speech, a separate
              testing room, reduced distractions — those should already be in the system before test day.
              We cover this in the section below.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">The night before</h2>
            <p>
              The single most important thing you can do the night before is not study. Cramming the night
              before a standardized test does not meaningfully increase scores and reliably increases
              anxiety. The content knowledge your child has at 8 p.m. the night before is essentially
              fixed — what you can still influence is how rested and calm they are.
            </p>
            <p>
              A light 10-minute practice session is fine if your child finds it calming and it&apos;s part
              of their normal routine — but stop there. The goal is to end the night feeling prepared and
              settled, not to squeeze in one more review of fractions. Make sure they know what time to
              wake up and what to expect in the morning. Familiar routines reduce cortisol before sleep.
            </p>
            <p>
              Lay out what they need the night before: school ID, any permitted materials, the right device
              charger if they use a laptop. Removing one morning variable means they don&apos;t start
              the day looking for things.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">The morning of the test</h2>
            <p>
              Breakfast matters more than it sounds. Research on academic performance consistently links
              eating breakfast to better working memory, attention, and test scores — especially for
              children. Protein (eggs, peanut butter, Greek yogurt) sustains energy longer than sugar.
              Avoid caffeinated drinks for kids who don&apos;t normally have them; they can increase
              anxiety in children who are already nervous.
            </p>
            <p>
              Leave enough time to arrive without rushing. Getting to school flustered and late is one of
              the worst ways to start a timed test. Leave a few minutes early and let the extra time be
              buffer — your child can sit quietly, talk to friends, or just take a breath before the
              session starts.
            </p>
            <p>
              Keep test talk minimal in the morning. A simple &quot;you know this stuff — just do your
              best&quot; is better than a long pep talk that reminds them of the stakes. Kids already
              know the test matters. What they need in the morning is calm, not motivation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">If your child has accommodations</h2>
            <p>
              If your child has an IEP or 504 plan with testing accommodations — extended time,
              text-to-speech, a separate testing room, reduced distractions — confirm those accommodations
              are set up in the school&apos;s testing system before the week of the test. This is easy to
              overlook, especially with 504 plans, which have less formal tracking than IEPs.
            </p>
            <p>
              Contact the testing coordinator or your child&apos;s special education teacher about two weeks
              before the test date and ask: &quot;Can you confirm my child&apos;s testing accommodations
              are in the system for the spring window?&quot; This one question catches most setup errors
              before they become day-of problems.
            </p>
            <p>
              Equally important: make sure your child has practiced with their accommodations at home.
              A child who has never used text-to-speech during practice shouldn&apos;t encounter it for
              the first time on the actual SOL. The accommodation should feel automatic — not new.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">After the test</h2>
            <p>
              Resist the urge to debrief immediately after school. &quot;How did it go? Do you think you
              passed? What questions did you miss?&quot; — that conversation is well-intentioned but
              keeps the anxiety running. Kids usually can&apos;t accurately assess how they did right
              afterward, and the post-test debrief often creates more worry than it resolves.
            </p>
            <p>
              Celebrate the effort, not the outcome. Your child showed up, sat through a full testing
              session, and did their best — that&apos;s what you asked of them. Scores arrive weeks later.
              Between now and then, there is nothing useful to analyze, so let it go until the report
              arrives.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">If they don&apos;t pass</h2>
            <p>
              Not passing the SOL is not the end of the world, and it is not uncommon. For most grades,
              not passing triggers required remediation but does not automatically mean retention.
              Grade 3 Reading is the exception — the Virginia Literacy Act creates a retention risk for
              students who don&apos;t pass, though families have input and schools must consider all
              available evidence before making a final decision.
            </p>
            <p>
              Students who don&apos;t pass in spring typically have retake opportunities in summer or
              early fall. The score report that arrives several weeks after the test is the most valuable
              tool for a retake: it shows a reporting category breakdown by topic, so you can see exactly
              where points were lost and target practice there rather than reviewing everything.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">The best preparation is familiarity</h2>
            <p>
              The families who feel most calm on test day are the ones who built a consistent practice
              habit months earlier — not the ones who crammed in the final week. Short, regular sessions
              with real VDOE questions make the test format and question style feel routine rather than
              foreign. That familiarity is the most effective anxiety reducer available.
            </p>
            <p>
              SolPrep provides free practice with 3,700+ questions pulled directly from official VDOE
              released tests, organized by grade and subject, with all standard IEP and 504 accommodations
              built in. Use test mode to simulate timed conditions; use practice mode to build confidence
              without pressure. Start the habit now, so test day feels like just another session.
            </p>
            <p>
              <a href="https://solprep.app/signup" className="text-primary underline">
                Start practicing free at SolPrep
              </a>{' '}
              — no credit card, no paywall, no ads.
            </p>
          </section>

        </div>
      </main>

      <LandingFooter isLoggedIn={isLoggedIn} />
    </div>
  )
}
