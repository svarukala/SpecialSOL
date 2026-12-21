import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingNav } from '@/components/marketing/landing-nav'
import { LandingFooter } from '@/components/marketing/landing-footer'

export const metadata: Metadata = {
  title: 'A Month-by-Month SOL Prep Plan: From January to Test Day — SolPrep',
  description:
    'A calm, realistic month-by-month plan for Virginia SOL prep: build a baseline over winter break, practice in short sessions from January, target weak topics, and arrive at spring testing prepared.',
  keywords: [
    'SOL prep plan',
    'Virginia SOL study schedule',
    'how to prepare for SOL tests',
    'SOL practice schedule parents',
    'spring SOL testing window',
    'SOL prep IEP 504',
  ],
  alternates: { canonical: 'https://solprep.app/blog/sol-prep-timeline-january-to-spring' },
  openGraph: {
    type: 'article',
    publishedTime: '2026-12-21',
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
      { '@type': 'ListItem', position: 3, name: 'A Month-by-Month SOL Prep Plan: From January to Test Day', item: 'https://solprep.app/blog/sol-prep-timeline-january-to-spring' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'A Month-by-Month SOL Prep Plan: From January to Test Day',
    datePublished: '2026-12-21',
    author: { '@type': 'Organization', name: 'SolPrep' },
    publisher: { '@type': 'Organization', name: 'SolPrep', url: 'https://solprep.app' },
    url: 'https://solprep.app/blog/sol-prep-timeline-january-to-spring',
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
          A Month-by-Month SOL Prep Plan: From January to Test Day
        </h1>
        <p className="text-sm text-muted-foreground mb-12">December 21, 2026 · 5 min read</p>

        <div className="space-y-8 text-muted-foreground leading-relaxed text-sm">

          <section className="space-y-3">
            <p>
              If your child has a Virginia SOL test this spring, the best time to start preparing is not April. It is right now, while the pressure is low and there is still plenty of runway. The spring testing window opens in late April and runs into June, which means a family starting in January has roughly 15 to 20 weeks to work with.
            </p>
            <p>
              That is a lot of time, and it is also easy to waste. Parents tend to either do nothing until a few weeks out, or panic and cram. Neither works well. This post lays out a calm, month-by-month plan you can adjust to your own family&apos;s schedule.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Why a timeline beats cramming</h2>
            <p>
              Memory research has been consistent for decades: short sessions spread over many weeks stick better than long sessions packed into a few days. For a child who learns differently, the gap is even bigger. Cramming raises stress, and stress makes it harder to read carefully, which is exactly the skill a multiple-choice test rewards.
            </p>
            <p>
              A timeline also keeps practice small. Ten to fifteen minutes a few times a week feels manageable to a nine-year-old. A two-hour Sunday session before the test does not.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Before January: set a baseline</h2>
            <p>
              Over winter break, have your child do one relaxed practice session in each tested subject. The goal is not a score to worry about. It is information. Which topics feel easy? Which ones lead to guessing? If you have last spring&apos;s score report, pull it out. The reporting category table shows correct and total questions by topic, so a result like 3 of 9 in one category points to a specific place to start.
            </p>
            <p>
              Remember the basics of scoring: SOL scaled scores run from 0 to 600, and 400 is passing. A score of 400 to 499 is Pass/Proficient, and 500 or above is Pass/Advanced. Knowing where your child landed last time helps you set a realistic goal this time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">January: build the habit</h2>
            <p>
              The only job in January is making practice a normal part of the week. Pick a time that is easy to protect, such as after a snack or before screen time, and keep it to 10 to 15 minutes, four or five days a week. Short and consistent beats long and occasional.
            </p>
            <p>
              If your child has an IEP or 504 plan, turn on the same accommodations they use at school from the very first session. Text-to-speech, extended time, a dyslexia-friendly font, or high contrast should feel familiar by test day, not new.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">February: target the weak spots</h2>
            <p>
              By now you have a few weeks of data. Look at which reporting categories keep producing wrong answers and spend most of your practice time there. For a child who is working below grade level on a concept, start with the easiest tier of questions and move up as confidence grows. A child who gets an easy question right and feels good is more likely to keep going than one who is stuck on a hard one.
            </p>
            <p>
              Math deserves a note here. Most SOL math questions are word problems, so a child who &quot;struggles in math&quot; is sometimes really struggling with reading the question. If that sounds familiar, try having the question read aloud and see whether the math itself is fine.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">March: practice the real format</h2>
            <p>
              Now is the time to get comfortable with how the test actually looks. Use real released VDOE questions so your child sees the wording and the answer choices they will meet in the spring. Talk through strategies: read the whole question, cross out answers you know are wrong, and skip and return if something is stuck.
            </p>
            <p>
              This is also a good month for one or two longer sessions that mimic a full test. Keep the tone light. You are practicing stamina, not grading your child.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">April: ease into test season</h2>
            <p>
              As the window approaches, slow the pace down rather than speeding it up. Review the topics that improved, revisit a few that are still shaky, and make sure your child is sleeping well. Confirm with your child&apos;s school that accommodations in the IEP or 504 plan are scheduled for test day, and ask your child what they remember using in practice.
            </p>
            <p>
              If your child tends to feel nervous, familiarity is the best remedy. The more normal the format feels, the less room anxiety has to grow.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Test week and after</h2>
            <p>
              In the last few days, stop new material. A short, easy session is plenty, and for many kids a day off is better. Make sure breakfast happens, bedtime is protected, and your child hears one simple message: do your best, and we are proud of you either way.
            </p>
            <p>
              Once scores arrive, read the report together. If your child did not pass, remember that Virginia offers additional opportunities and remediation, and the reporting category breakdown tells you exactly where to focus. One score is a snapshot, not a verdict.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Make it fit your family</h2>
            <p>
              No plan survives a week of flu, soccer tournaments, and a broken car. If you miss a few days, just pick up where you left off. A slightly imperfect plan that you actually follow is better than a perfect one you abandon in February.
            </p>
            <p>
              The point of a timeline is not rigidity. It is to remove the dread of an approaching test by turning it into small, repeatable steps.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Start now, start small</h2>
            <p>
              SolPrep is free, built by a Virginia parent, and includes real VDOE released questions, three
              adaptive tiers, and built-in IEP/504 accommodations. No paywall, no ads.{' '}
              <a href="https://solprep.app/signup" className="text-primary underline">Start practicing free at SolPrep</a>.
            </p>
          </section>

        </div>
      </main>

      <LandingFooter isLoggedIn={isLoggedIn} />
    </div>
  )
}
