import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingNav } from '@/components/marketing/landing-nav'
import { LandingFooter } from '@/components/marketing/landing-footer'

export const metadata: Metadata = {
  title: 'Beyond Multiple Choice: What Technology-Enhanced SOL Questions Look Like',
  description:
    'Virginia SOL tests are taken on a computer, and not every question is a simple A-B-C-D choice. Here is what technology-enhanced items look like, why they trip kids up, and how to practice them at home.',
  keywords: [
    'technology-enhanced items Virginia SOL',
    'SOL test question types',
    'SOL drag and drop questions',
    'SOL multiple select questions',
    'Virginia SOL computer-based test',
    'SOL test format parents',
    'SOL practice real VDOE questions',
    'SOL test prep grades 3-8',
  ],
  alternates: { canonical: 'https://solprep.app/blog/sol-technology-enhanced-questions' },
  openGraph: {
    type: 'article',
    publishedTime: '2026-12-28',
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
      { '@type': 'ListItem', position: 3, name: 'Beyond Multiple Choice: What Technology-Enhanced SOL Questions Look Like', item: 'https://solprep.app/blog/sol-technology-enhanced-questions' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Beyond Multiple Choice: What Technology-Enhanced SOL Questions Look Like',
    datePublished: '2026-12-28',
    author: { '@type': 'Organization', name: 'SolPrep' },
    publisher: { '@type': 'Organization', name: 'SolPrep', url: 'https://solprep.app' },
    url: 'https://solprep.app/blog/sol-technology-enhanced-questions',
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
          Beyond Multiple Choice: What Technology-Enhanced SOL Questions Look Like
        </h1>
        <p className="text-sm text-muted-foreground mb-12">December 28, 2026 · 5 min read</p>

        <div className="space-y-8 text-muted-foreground leading-relaxed text-sm">

          <section className="space-y-3">
            <p className="">
              If your child&apos;s only experience with tests is a paper bubble sheet, the SOL can feel like a
              surprise. Virginia SOL tests are taken on a computer, and not every question is a simple
              pick-one-of-four. Some ask a child to click more than one answer, drag something into place,
              or type a number directly into a box.
            </p>
            <p className="">
              VDOE calls these technology-enhanced items. They are a normal part of the test, and they are
              very learnable. Most of the stress comes from meeting a new format for the first time on test
              day, which is something a parent can fix in an afternoon.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">What &quot;technology-enhanced&quot; actually means</h2>
            <p className="">
              A technology-enhanced item still tests the same Virginia standards as a regular multiple-choice
              question. It just lets the student show their thinking in a different way. Instead of choosing
              the one best answer from a list, a student might be asked to select all the correct answers,
              place items in order, sort things into groups, or enter their own answer.
            </p>
            <p className="">
              The content is not harder. A fraction question is still a fraction question. What changes is the
              response, and that is where some kids lose points they should have earned.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">The formats your child may see</h2>
            <p className="">
              <strong className="text-foreground">Multiple select.</strong> The question says something like
              &quot;Select the two statements that are true.&quot; A child who clicks one answer and moves on
              has only half the job done.
            </p>
            <p className="">
              <strong className="text-foreground">Fill-in-the-blank or typed answers.</strong> Common in math,
              where a student types a number instead of choosing from options. There is no list of choices to
              work backward from, so guessing is harder and careful calculation matters more.
            </p>
            <p className="">
              <strong className="text-foreground">Drag and drop or ordering.</strong> A student moves items
              into a category, onto a number line, or into a sequence, such as the order of events in a passage.
            </p>
            <p className="">
              <strong className="text-foreground">Hot spot.</strong> The child clicks a spot on a graph, shape,
              or picture, or highlights a sentence in a reading passage that supports their answer.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Why these questions trip kids up</h2>
            <p className="">
              The most common problem is not knowledge. It is directions. A child who knows the material can
              still miss a multiple-select question by choosing only one answer, or a drag-and-drop question
              by not realizing every item needs a home.
            </p>
            <p className="">
              The interface can be a second hurdle. Dragging with a trackpad is awkward for many kids. Students
              who have motor-planning challenges or who are used to a touchscreen may find a mouse slower than
              they expect. None of this says anything about what they know, but it can eat time and confidence.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Teach the &quot;read the direction twice&quot; habit</h2>
            <p className="">
              The single most useful skill here is slowing down on the instruction line. Ask your child to
              read the directions once for meaning and once for the number. How many answers? Select, drag,
              or type? Many kids find it helps to say it out loud: &quot;I need two answers.&quot;
            </p>
            <p className="">
              It sounds almost too simple, but it works because it turns a vague worry into a concrete first
              step. For kids who feel anxious at the start of a question, a routine they control is calming.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Practice the computer, not just the content</h2>
            <p className="">
              Children who mostly do homework on paper benefit from a few sessions of simply using a
              computer with a mouse or trackpad: clicking precisely, scrolling a passage that sits beside its
              questions, and moving between questions. If your child uses a tablet at home, try a laptop for
              practice, since that is closer to what school testing usually looks like.
            </p>
            <p className="">
              Keep these sessions short and low-stakes. Ten or fifteen minutes is plenty, and there is no
              need to turn it into a drill.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Use real released questions</h2>
            <p className="">
              VDOE publishes released test items, and these are the best guide to what the real test is like,
              including the wording of directions. Practicing with real released questions means your child
              hears &quot;select all that apply&quot; in the same words they will see in the spring, and that
              familiarity is one of the most reliable ways to lower test-day nerves.
            </p>
            <p className="">
              Sample items are also a good way to see which question styles your child finds frustrating, so
              you can talk it through before it matters.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Accommodations and different formats</h2>
            <p className="">
              If your child has an IEP or 504 plan, ask how their accommodations apply to these question
              types. Read-aloud, extended time, and breaks are the common ones, and it is worth confirming
              with the school how they work in a computer-based test. Do not assume. Ask the case manager or
              test coordinator before the testing window opens.
            </p>
            <p className="">
              At home, practice with the same supports your child will use at school, so the combination of
              tool and question type is familiar. Our <Link href="/blog/sol-accommodations-iep-meeting" className="text-primary underline">guide to talking with your child&apos;s teacher</Link> covers
              what to ask for.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Keep it in perspective</h2>
            <p className="">
              Most SOL questions are still straightforward multiple choice, and a new question format does not
              change what your child knows. The goal is simply to remove surprises. A child who has seen a
              multiple-select question before treats it as one more question. A child who has not may
              treat it as a crisis.
            </p>
            <p className="">
              Spring testing begins in late April and runs into June, so there is plenty of time. A few
              relaxed sessions between now and then is all this takes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-semibold text-foreground">Start practicing free</h2>
            <p className="">
              SolPrep is a free Virginia SOL practice platform for grades 3–8, built by a parent for kids who
              learn differently. It includes real VDOE released questions, three adaptive tiers, and built-in
              accommodations such as text-to-speech, a dyslexia-friendly font, high contrast, and extended time.{' '}
              <a href="https://solprep.app/signup" className="text-primary underline">Start practicing free at SolPrep</a>.
            </p>
          </section>

        </div>
      </main>

      <LandingFooter isLoggedIn={isLoggedIn} />
    </div>
  )
}
