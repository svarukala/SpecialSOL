import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingNav } from '@/components/marketing/landing-nav'
import { LandingFooter } from '@/components/marketing/landing-footer'

export const metadata: Metadata = {
  title: 'Virginia Science SOL: What Parents Need to Know for Grades 3, 5, and 8 — SolPrep',
  description:
    'Which Virginia grades take the Science SOL, what each one covers, how scoring works, and how to help your child prepare — a complete guide for parents of students in grades 3, 5, and 8.',
  keywords: [
    'Virginia Science SOL',
    'Grade 3 Science SOL',
    'Grade 5 Science SOL',
    'Grade 8 Science SOL',
    'Virginia SOL Science test',
    'SOL Science prep',
    'Virginia SOL grades 3 5 8',
    'Science SOL passing score',
    'EOC verified credit Science Virginia',
    'Virginia Science Standards of Learning',
  ],
  alternates: { canonical: 'https://solprep.app/blog/virginia-science-sol-guide' },
  openGraph: {
    type: 'article',
    publishedTime: '2026-11-30',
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
      { '@type': 'ListItem', position: 3, name: 'Virginia Science SOL: What Parents Need to Know for Grades 3, 5, and 8', item: 'https://solprep.app/blog/virginia-science-sol-guide' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Virginia Science SOL: What Parents Need to Know for Grades 3, 5, and 8',
    datePublished: '2026-11-30',
    author: { '@type': 'Organization', name: 'SolPrep' },
    publisher: { '@type': 'Organization', name: 'SolPrep', url: 'https://solprep.app' },
    url: 'https://solprep.app/blog/virginia-science-sol-guide',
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
          Virginia Science SOL: What Parents Need to Know for Grades 3, 5, and 8
        </h1>
        <p className="text-sm text-muted-foreground mb-12">November 30, 2026 · 6 min read</p>

        <div className="space-y-8 text-muted-foreground leading-relaxed text-sm">

          <section className="space-y-3">
            <p>
              The Science SOL is one of the most underestimated tests in Virginia&apos;s K–8 testing calendar.
              While parents rightly focus on Math and Reading — tested every year from grades 3 through 8 — Science
              gets less attention because it appears at only three grade levels: 3, 5, and 8. When it does appear,
              it counts. For 8th graders, a strong score can earn a verified credit toward the high school diploma.
              And for all three grades, Science results appear on the school&apos;s accreditation scorecard
              alongside Math and Reading.
            </p>
            <p>
              If your child is in grade 3, 5, or 8 this school year, here is everything you need to know
              about the Science SOL — what it covers, how it is scored, and how to help your child prepare.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Which grades take the Science SOL?</h2>
            <p>
              Virginia administers Science SOL tests at grades 3, 5, and 8 only — not every year from grades 3 through 8
              the way Math and Reading are. The spring testing window is the same as other SOL tests: late April through
              early June. Science is scheduled on a separate day from Math and Reading, typically within the same window.
            </p>
            <p>
              The Grade 8 Science SOL is an End-of-Course (EOC) test. Students who score Pass/Advanced (500 or above)
              can earn one verified credit toward the high school diploma — the same credit mechanism that applies to
              Algebra I and other 8th-grade EOC tests. This makes the Grade 8 Science SOL meaningfully different from
              the earlier tests, and families thinking ahead to high school should know that a strong score in 8th grade
              has real long-term value.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">How the Science SOL is scored</h2>
            <p>
              Like every Virginia SOL, Science uses a scaled score from 0 to 600. The passing threshold is 400 —
              consistent across all subjects and grades. Performance levels are the same as Math and Reading:
            </p>
            <p>
              <strong className="text-foreground">Did Not Pass</strong> — scaled score below 400.{' '}
              <strong className="text-foreground">Pass/Proficient</strong> — 400–499 (the passing threshold for all
              purposes).{' '}
              <strong className="text-foreground">Pass/Advanced</strong> — 500 or above (8th grade: earns a verified
              credit).
            </p>
            <p>
              Not passing the Science SOL does not trigger automatic retention the way a Grade 3 Reading failure can
              under the Virginia Literacy Act. But it does appear on the school&apos;s accreditation scorecard and
              typically leads to a remediation review — especially in 8th grade, where the test has credit implications
              and sets the foundation for high school science coursework.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What the test looks like</h2>
            <p>
              Virginia Science SOL tests are computer-based and multiple choice — four answer options, one correct answer.
              Grade 3 and Grade 5 tests have approximately 40–45 questions. The Grade 8 test has approximately 50 questions.
              Unlike Math tests, there is no calculator-inactive section in Science. Time limits are typically 60–75 minutes.
            </p>
            <p>
              One feature of Science tests worth knowing: many questions include a diagram, table, or simple data display.
              Students need to read and interpret visual information — a skill that is distinct from knowing science
              vocabulary. A child who has practiced only memorizing definitions may struggle with questions that ask
              &quot;Based on the data in the table, which conclusion is best supported?&quot; even when they know
              the underlying content. Data interpretation practice is a worthwhile part of Science prep at every grade.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What Grade 3 Science covers</h2>
            <p>
              The Grade 3 Science SOL draws on the full K–3 science sequence. The Virginia Science Standards of Learning
              organize content into four broad areas:
            </p>
            <p>
              <strong className="text-foreground">Life science:</strong> animal and plant life cycles, basic food chains,
              habitats, and how organisms depend on their environment.{' '}
              <strong className="text-foreground">Physical science:</strong> properties of matter (solids, liquids, gases),
              temperature and measurement, simple machines, force and motion.{' '}
              <strong className="text-foreground">Earth science:</strong> weather patterns and the water cycle, soil
              and rocks, Virginia&apos;s natural resources.{' '}
              <strong className="text-foreground">Scientific investigation:</strong> making observations, recording data,
              using tools such as rulers, thermometers, and hand lenses, and drawing basic conclusions.
            </p>
            <p>
              Third-grade questions emphasize vocabulary and observation — not abstract reasoning. Knowing the names and
              characteristics of things (the stages of a butterfly&apos;s life cycle, the difference between a solid and
              a liquid, what a food chain shows) is what most Grade 3 Science questions test. Building a solid science
              vocabulary vocabulary base in fall and winter goes a long way toward spring readiness.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What Grade 5 Science covers</h2>
            <p>
              The Grade 5 Science SOL significantly increases in complexity compared to Grade 3. It draws on the full
              K–5 science sequence and introduces more data interpretation and application questions.
            </p>
            <p>
              <strong className="text-foreground">Life science:</strong> ecosystems, food webs, animal adaptations,
              plant structures and functions, and an introductory look at cells.{' '}
              <strong className="text-foreground">Physical science:</strong> properties and changes of matter,
              sound and light, electricity and magnetism, force and motion with more precise measurement.{' '}
              <strong className="text-foreground">Earth science:</strong> plate tectonics at an introductory level,
              Virginia&apos;s rock cycle, watersheds and water quality, the solar system.{' '}
              <strong className="text-foreground">Scientific investigation:</strong> experimental design concepts,
              interpreting simple graphs and tables, understanding variables.
            </p>
            <p>
              By Grade 5, questions expect students to apply knowledge to new scenarios — not just recall definitions.
              A question might describe an unfamiliar ecosystem and ask which organism would be most affected by a change
              in conditions. This kind of reasoning is a frequent source of difficulty for students who have practiced
              only memorizing content. If your child is in Grade 5, mixing recall practice with &quot;apply what you
              know to a new situation&quot; questions is worth the extra step.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What Grade 8 Science covers</h2>
            <p>
              The Grade 8 Science SOL covers Physical Science standards — the foundation of the high school biology,
              chemistry, physics, and earth science sequence. This is the most comprehensive of the three Science tests
              and the one with direct implications for high school readiness and credit.
            </p>
            <p>
              Topics include:{' '}
              <strong className="text-foreground">Matter:</strong> atoms, elements, compounds, mixtures, physical and
              chemical changes, solutions, acids and bases.{' '}
              <strong className="text-foreground">Force, motion, and energy:</strong> speed, velocity, acceleration,
              Newton&apos;s three laws, kinetic and potential energy, work and power.{' '}
              <strong className="text-foreground">Waves:</strong> wave properties, the electromagnetic spectrum,
              reflection and refraction of light.{' '}
              <strong className="text-foreground">Earth science:</strong> weather systems, the atmosphere, geologic time.{' '}
              <strong className="text-foreground">Scientific investigation:</strong> experimental design, data analysis,
              understanding precision and error.
            </p>
            <p>
              Students who have kept up with physical science content throughout the year are generally well-positioned.
              Those who have been struggling in class may need more targeted practice before the spring window —
              and Grade 8 is the grade where the extra effort most directly pays off, given the verified credit opportunity.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">How reading skills affect Science scores</h2>
            <p>
              Science SOL questions are almost always scenario-based: students read a brief experimental setup, a data
              table, or a short passage and then answer questions about it. This means that reading comprehension —
              specifically the ability to extract relevant information quickly and understand scientific vocabulary in
              context — directly affects Science SOL performance.
            </p>
            <p>
              A student who reads slowly may not finish all 45 questions in the time allowed, even when they know the
              content. Students with a text-to-speech (read-aloud) accommodation in their IEP or 504 plan should use
              it on Science practice just as they would on Reading practice — the same support that helps on Reading
              tests also helps on scenario-based Science questions. If your child practices for Science without their
              accommodations active, they are preparing for a test experience that won&apos;t match what they encounter
              on the actual day.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">How to prepare for the Science SOL at home</h2>
            <p>
              The fundamentals of Science prep are the same as for any SOL test: short, consistent practice sessions
              starting well before the spring window, with questions in the actual multiple-choice format. Here is
              what works best at each grade:
            </p>
            <p>
              <strong className="text-foreground">Grade 3:</strong> Focus on vocabulary and observation skills.
              Science flashcards for terms like &quot;life cycle,&quot; &quot;habitat,&quot; &quot;food chain,&quot;
              and &quot;water cycle&quot; build the foundation the test assumes. Talking through real-world examples
              — looking at a diagram of the water cycle together, visiting a nature center, asking &quot;what does
              this organism eat?&quot; — helps vocabulary stick in ways that rote memorization doesn&apos;t.
            </p>
            <p>
              <strong className="text-foreground">Grade 5:</strong> Data interpretation is worth extra practice.
              Look for simple graphs or tables in nonfiction books and ask &quot;what does this data show?&quot;
              Practice applying science concepts to new situations rather than just reciting definitions —
              the Grade 5 test rewards flexible thinking.
            </p>
            <p>
              <strong className="text-foreground">Grade 8:</strong> Connect concepts to real-world applications.
              Newton&apos;s laws, energy conversions, chemical vs. physical changes — the Grade 8 test emphasizes
              application over recall. Students who can explain why something happens, not just name it, are
              better prepared for the scenario-based question format.
            </p>
            <p>
              For all grades: if your child has test-day accommodations (text-to-speech, extended time, dyslexia font,
              reduced distractions), they should practice with those accommodations active. Familiarity with the
              accommodation is part of being prepared for the actual test — an accommodation that feels new on test
              day adds cognitive load instead of removing it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Start practicing free at SolPrep</h2>
            <p>
              SolPrep provides free SOL practice for Virginia students in grades 3–8. Every session includes
              built-in IEP and 504 accommodations — text-to-speech, dyslexia-friendly font, bionic reading,
              high contrast, extended time, step-by-step hints — set once per child from the parent dashboard
              and applied automatically to every session.
            </p>
            <p>
              Create a free account for your child at{' '}
              <a href="https://solprep.app/signup" className="text-primary underline">solprep.app/signup</a>.
              No credit card required, no paywall, no ads. Just real VDOE-aligned practice, starting where
              your child actually is.
            </p>
          </section>

        </div>
      </main>

      <LandingFooter isLoggedIn={isLoggedIn} />
    </div>
  )
}
