import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingNav } from '@/components/marketing/landing-nav'
import { LandingFooter } from '@/components/marketing/landing-footer'

export const metadata: Metadata = {
  title: "What Happens If Your Child Doesn't Pass the SOL? Virginia's Retest Policy Explained",
  description:
    "A plain-language guide for Virginia parents on SOL retake opportunities, what triggers remediation, the Grade 3 Reading retention gate, and how to use the time between attempts effectively.",
  keywords: [
    'Virginia SOL retest',
    'SOL retake Virginia',
    'failed SOL test Virginia',
    'SOL remediation Virginia',
    'Grade 3 Reading retention Virginia',
    'SOL not passing what happens',
    'Virginia SOL retake schedule',
    'SOL score below 400',
  ],
  alternates: { canonical: 'https://solprep.app/blog/sol-retest-what-happens' },
  openGraph: {
    type: 'article',
    publishedTime: '2026-12-07',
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
      { '@type': 'ListItem', position: 3, name: "What Happens If Your Child Doesn't Pass the SOL?", item: 'https://solprep.app/blog/sol-retest-what-happens' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: "What Happens If Your Child Doesn't Pass the SOL? Virginia's Retest Policy Explained",
    datePublished: '2026-12-07',
    author: { '@type': 'Organization', name: 'SolPrep' },
    publisher: { '@type': 'Organization', name: 'SolPrep', url: 'https://solprep.app' },
    url: 'https://solprep.app/blog/sol-retest-what-happens',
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
          What Happens If Your Child Doesn&apos;t Pass the SOL? Virginia&apos;s Retest Policy Explained
        </h1>
        <p className="text-sm text-muted-foreground mb-12">December 7, 2026 · 6 min read</p>

        <div className="space-y-8 text-muted-foreground leading-relaxed text-sm">

          <section className="space-y-3">
            <p>
              Every spring, thousands of Virginia students sit down for SOL tests in math and reading — and
              a meaningful number of them walk away with a score below 400. It happens more than parents
              expect, and it happens to kids who know their material, tried hard, and simply had a bad day
              or struggled with the specific test format. If your child came home with a &quot;Did Not Pass&quot;
              result, the first thing to know is that this is not the end of the road. Virginia has a structured
              retake system, and the gap between a first attempt and a retake is exactly when focused practice
              matters most.
            </p>
            <p>
              This guide walks through what Virginia&apos;s retest policy actually says, what a non-passing
              score triggers in terms of school requirements, what the stakes look like by grade level, and
              how to use the time before a retake effectively.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">The Virginia SOL retake schedule</h2>
            <p>
              Virginia SOL tests are given in a primary spring window that runs from late April through
              early June. Students who do not pass in the spring have two additional opportunities: a
              summer retake window (typically in July) and a fall retake window (typically in September
              or October, before the next school year&apos;s spring cycle begins).
            </p>
            <p>
              Not all divisions offer every window — summer and fall retake availability varies by school
              division. Parents should contact their child&apos;s school to confirm which retake opportunities
              are available and when registration deadlines fall. Missing a registration window can push
              a student to the next available test date, so it is worth asking about this early rather
              than assuming a retake will be automatically scheduled.
            </p>
            <p>
              Each attempt is a complete, full-length test. There is no &quot;partial credit&quot; from a
              previous attempt — the most recent qualifying score is what counts. That means a student
              who scores 395 in spring and 420 in summer has passed, using the summer score.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What a non-passing score triggers</h2>
            <p>
              Under Virginia law, a student who does not pass an SOL test is required to receive
              supplemental instruction — targeted academic support aimed at the specific standards
              not yet met. The form this takes varies: it may be small-group intervention during the
              school day, an after-school program, or a summer school placement. The school or division
              determines the specifics, and families are typically notified in writing.
            </p>
            <p>
              For students with IEPs or 504 plans, a non-passing SOL result may also prompt a review
              of whether accommodations are working as intended — whether test-day supports are aligned
              with what the student actually needs and regularly uses. If a child did not use their
              accommodations on the day of the test, or if the accommodations were not set up correctly,
              that is worth raising with the IEP or 504 team before the retake.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Grade 3 Reading: the exception with real stakes</h2>
            <p>
              Every grade has consequences for not passing, but Grade 3 Reading stands apart. The
              Virginia Literacy Act, passed in 2022 and fully in effect since the 2024–25 school year,
              requires students to demonstrate reading proficiency by the end of third grade. A student
              who does not pass the Grade 3 Reading SOL does not simply move on to fourth grade and try
              again next year — the school must formally review whether the student is ready for promotion.
            </p>
            <p>
              Retention is not automatic. Virginia law gives families input in the process, and schools
              must consider all available evidence — classroom performance, teacher observation, reading
              portfolio, and alternative assessments. Options include a second SOL administration,
              a reading portfolio review, or a written promotion agreement committing the family and
              school to a specific intervention plan. But the risk is real: a child who does not pass
              the Grade 3 Reading SOL and does not demonstrate proficiency through an alternative means
              may be retained in third grade.
            </p>
            <p>
              If your third grader did not pass in spring, the summer retake window is the most important
              opportunity. It falls before fall retention decisions are finalized, and a passing score
              there resolves the issue cleanly. Targeted practice on the specific reporting categories
              where the score report shows weakness — not general review — is the highest-value use of
              the weeks between spring and summer testing.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Grades 4–8: no automatic retention, but consequences still matter</h2>
            <p>
              For grades 4 through 8, not passing an SOL test does not automatically trigger retention.
              Promotion decisions involve the full picture of a student&apos;s performance — classroom
              grades, teacher recommendations, and overall academic standing, not just the SOL result.
              A student who earns passing grades in class and does not pass one SOL test is very unlikely
              to be held back based on the SOL alone.
            </p>
            <p>
              That said, the consequences still matter. Repeated non-passing SOL results affect a
              school&apos;s accreditation and are factored into division-level accountability. For the
              student, the SOL score report provides a clear picture of topic gaps that, left unaddressed,
              will compound in the next grade. A grade 6 student who struggles with ratios and proportional
              reasoning — a common weak spot — will face the same difficulty the following year when
              those concepts form the foundation of grade 7 algebra.
            </p>
            <p>
              For 8th-grade End-of-Course (EOC) tests in subjects like Algebra I, there is an additional
              incentive for the retake: a student who scores Pass/Advanced (500 or above) on a retake
              earns a verified credit toward the high school diploma — the same credit available on the
              first attempt. The passing bar is 400; the Pass/Advanced bar is 500. A student who scored
              in the 380–420 range on the first attempt is not far from both thresholds, and targeted
              practice often moves scores meaningfully in that range.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Reading the score report to target your practice</h2>
            <p>
              Every Virginia SOL score report includes a reporting category breakdown — a table showing
              how many questions in each topic area the student answered correctly. This is the most
              diagnostic piece of information on the report, and most parents overlook it in favor of
              the overall scaled score.
            </p>
            <p>
              A student who scored a 385 overall may have scored 7/8 in one category and 2/7 in another.
              General review for the retake would spread practice time across all topics. Targeted practice
              would spend almost all of it on the weak category. The reporting category breakdown tells you
              exactly where to focus — and that focus is what moves scores.
            </p>
            <p>
              The category names on the report map directly to topic areas: &quot;Number and Number Sense,&quot;
              &quot;Computation and Estimation,&quot; &quot;Measurement and Geometry,&quot; &quot;Probability,
              Statistics, Patterns, Functions, and Algebra&quot; for math; &quot;Fiction,&quot;
              &quot;Nonfiction,&quot; &quot;Vocabulary,&quot; &quot;Literary Elements&quot; for reading.
              A score of 3 out of 8 in &quot;Nonfiction&quot; is a specific target. A score of 2 out of 6
              in &quot;Measurement and Geometry&quot; is a specific target. Everything else can wait.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">How to use the time between attempts</h2>
            <p>
              The gap between a spring test and a summer retake is typically 6–10 weeks. That is enough
              time to close a meaningful gap if practice is consistent and targeted — and not enough time
              to cover everything if you try to review broadly.
            </p>
            <p>
              Research on spaced practice consistently shows that short, frequent sessions outperform
              longer, cramming-style sessions. For a summer retake, 15 minutes of daily practice on the
              one or two weak reporting categories is more effective than a two-hour session every weekend.
              The goal is repeated exposure to the specific question types that caused difficulty, not
              volume of review.
            </p>
            <p>
              Keeping practice low-stakes matters especially for students who are already carrying anxiety
              about the retake. No score reviews that feel punitive, no urgency framing, no comparisons
              to what peers scored. The most effective emotional message is: &quot;We found exactly where
              to work. That&apos;s actually useful. Let&apos;s spend a few minutes on it today.&quot;
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Make sure accommodations are in place for the retake</h2>
            <p>
              If your child has an IEP or 504 plan, verify before the retake that all test-day
              accommodations are set up in the testing system — extended time, text-to-speech, separate
              testing room, reduced distractions. These need to be formally entered by the school&apos;s
              testing coordinator; they do not carry over automatically from one administration to the next
              in every division.
            </p>
            <p>
              Equally important: your child should be practicing at home with those same accommodations
              active. An accommodation that feels unfamiliar on test day adds cognitive load instead of
              removing it. If your child uses text-to-speech at school but hasn&apos;t used it during
              home practice sessions, the retake is not the time to try it for the first time under pressure.
              Practice with accommodations on so they feel automatic — not new.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Start practicing free at SolPrep</h2>
            <p>
              SolPrep gives Virginia families free access to 3,700+ practice questions extracted directly
              from VDOE&apos;s released SOL tests — organized by grade, subject, and reporting category,
              so you can practice exactly the topics the score report flagged. All standard IEP and 504
              accommodations are built in: text-to-speech, dyslexia-friendly font, bionic reading,
              high-contrast mode, extended time, and step-by-step hints.
            </p>
            <p>
              A non-passing score is information, not a verdict. Use it to find the specific gap, build
              a short practice habit around it, and go into the retake with the right preparation.{' '}
              <a href="https://solprep.app/signup" className="text-primary underline">
                Start practicing free at SolPrep
              </a>{' '}
              — no credit card, no paywall, works with every accommodation your child already has.
            </p>
          </section>

        </div>
      </main>

      <LandingFooter isLoggedIn={isLoggedIn} />
    </div>
  )
}
