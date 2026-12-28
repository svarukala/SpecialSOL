import type { Metadata } from 'next'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { LandingNav } from '@/components/marketing/landing-nav'
import { LandingFooter } from '@/components/marketing/landing-footer'

export const metadata: Metadata = {
  title: 'Blog — SolPrep',
  description: 'Engineering write-ups, product updates, and lessons learned building SolPrep — free Virginia SOL practice for every learner.',
  alternates: { canonical: 'https://solprep.app/blog' },
}

const POSTS = [
  {
    slug: 'sol-technology-enhanced-questions',
    category: 'Education',
    title: 'Beyond Multiple Choice: What Technology-Enhanced SOL Questions Look Like',
    excerpt: 'Virginia SOL tests are taken on a computer, and not every question is a simple pick-one answer. Here are the question formats your child may see, why they trip kids up, and how to practice them at home.',
    date: 'December 28, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'sol-prep-timeline-january-to-spring',
    category: 'Education',
    title: 'A Month-by-Month SOL Prep Plan: From January to Test Day',
    excerpt: 'A calm month-by-month plan for Virginia SOL prep: set a baseline over winter break, build a short daily habit in January, target weak topics in February, practice the real format in March, and ease into the spring testing window.',
    date: 'December 21, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'good-grades-failing-sol',
    category: 'Education',
    title: "My Child Has Good Grades but Failed the SOL: What's Going On?",
    excerpt: "A Virginia parent's guide to understanding why strong classroom grades don't always predict SOL scores — what causes the gap, how to find it in the reporting category breakdown, and what targeted practice actually closes it.",
    date: 'December 14, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'sol-retest-what-happens',
    category: 'Education',
    title: "What Happens If Your Child Doesn't Pass the SOL? Virginia's Retest Policy Explained",
    excerpt: "A plain-language guide to Virginia SOL retake opportunities — when retests happen, what triggers remediation, the Grade 3 Reading retention gate, how to read the score report to target weak topics, and how to make the most of the time between attempts.",
    date: 'December 7, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'virginia-science-sol-guide',
    category: 'Education',
    title: 'Virginia Science SOL: What Parents Need to Know for Grades 3, 5, and 8',
    excerpt: 'Science SOL tests only appear at grades 3, 5, and 8 — but when they do, they count. This guide covers what each test covers, how scoring works (including the Grade 8 verified credit), and how to help your child prepare.',
    date: 'November 30, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'sol-prep-winter-break',
    category: 'Education',
    title: 'Make Winter Break Count: 5 Low-Key SOL Prep Ideas for the Holidays',
    excerpt: 'Winter break is a rare 2-week window with no homework and no rushed mornings — and 20 weeks before spring SOL testing. Here are 5 low-key ways to use it for Virginia SOL prep that don\'t feel like school.',
    date: 'November 23, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'sol-test-day-preparation',
    category: 'Education',
    title: 'SOL Test Day: What to Expect and How to Prepare Your Child the Night Before',
    excerpt: 'A practical guide for Virginia parents on what SOL test day actually looks like — computers, timing, scratch paper, accommodations — and exactly what to do the night before and morning of.',
    date: 'November 16, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'sol-accommodations-iep-meeting',
    category: 'Education',
    title: 'How to Talk to Your Child\'s Teacher About SOL Accommodations',
    excerpt: 'A practical guide for Virginia parents navigating IEP and 504 meetings — what test-day accommodations are VDOE-approved, how they differ from classroom accommodations, and what to bring to the meeting.',
    date: 'November 9, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'why-solprep-is-free',
    category: 'Education',
    title: 'Why SolPrep Is Free — and Will Stay That Way',
    excerpt: 'The founder story behind SolPrep — a Virginia parent who built free SOL test prep for kids who learn differently, why there are no ads or subscriptions, and what sustainability looks like for a mission-driven tool.',
    date: 'November 2, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'math-vs-reading-sol',
    category: 'Education',
    title: 'Math vs Reading SOL — Where Virginia Students Struggle Most (and Why)',
    excerpt: 'A grade-by-grade look at the most common weak spots on Virginia Math and Reading SOL tests — fractions, algebraic reasoning, inference, author\'s purpose — and why improving reading comprehension has a direct payoff on math scores.',
    date: 'October 26, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'sol-prep-tips-for-parents',
    category: 'Education',
    title: '5 Things Parents Can Do Right Now to Help With SOL Prep',
    excerpt: 'A practical checklist for Virginia parents: short daily practice sessions, using real VDOE questions, reading the score report to target weak spots, using your child\'s accommodations at home, and keeping prep low-stakes so the test feels familiar.',
    date: 'October 19, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'what-is-a-504-plan',
    category: 'Education',
    title: 'What Is a 504 Plan and How Is It Different From an IEP?',
    excerpt: 'A plain-language guide for Virginia parents: what a 504 plan covers, how it differs from an IEP, how to request one, and which accommodations apply to SOL tests.',
    date: 'October 12, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'sol-test-anxiety-help',
    category: 'Education',
    title: 'SOL Test Anxiety: What It Is and How to Help Your Child',
    excerpt: 'Test anxiety affects 25–40% of students and is especially disruptive on high-stakes tests. Learn what it is, why familiarity is the best antidote, and how short daily practice sessions reduce it over time.',
    date: 'October 5, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'grade-3-reading-sol-guide',
    category: 'Education',
    title: 'Grade 3 Reading SOL: Why It Matters More Than Any Other Elementary Test',
    excerpt: 'The Virginia Literacy Act makes the Grade 3 Reading SOL the one elementary test with real retention stakes. Learn what it tests, what a passing score means, and how to help your child prepare.',
    date: 'September 28, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'welcome-back-2026-2027-school-year',
    category: 'Announcement',
    title: 'Welcome Back — Here\'s to a Great 2026–2027 School Year',
    excerpt: 'A new school year is here, and SolPrep is starting its second year right alongside it. Congratulations to every Virginia student heading into a new grade, and thank you to the parents making it happen.',
    date: 'August 11, 2026',
    readTime: '3 min read',
  },
  {
    slug: 'new-practice-tools',
    category: 'Product Update',
    title: 'New: Scratchpad, Text Highlighting, and a Croc Hint',
    excerpt: 'We shipped three new practice tools: a freehand scratchpad that floats over any question, text highlighting so kids can mark up what matters, and a "Show me the croc first!" hint button in Crocodile Numbers Learn mode. Try them and let us know what you think.',
    date: 'May 19, 2026',
    readTime: '3 min read',
  },
  {
    slug: 'summer-fun-learning-activities',
    category: 'Product Update',
    title: 'Summer Learning That Actually Feels Like Play',
    excerpt: "We're launching 8 summer learning activities on SolPrep — Spelling Bee, Times Tables, Summer Reading, Fraction Frenzy, Money Match, Learn Clock, Crocodile Numbers, and Question Quest. Each one targets a real academic skill while being genuinely fun. Here's what they are, how they help, and how to get early access.",
    date: 'May 13, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'how-to-read-sol-score-report',
    category: 'Education',
    title: "How to Read Your Child's SOL Score Report",
    excerpt: "A plain-language guide to Virginia SOL score reports — what the scaled score means, why 400 is a policy line, the difference between Pass/Proficient and Pass/Advanced (and the 8th-grade EOC credit distinction), how to read the reporting category table, and how to use it to target practice.",
    date: 'May 5, 2026',
    readTime: '5 min read',
  },
  {
    slug: 'your-childs-privacy-on-solprep',
    category: 'Privacy & Trust',
    title: "Your Child's Privacy on SolPrep — What We Collect, What We Don't, and Why",
    excerpt: "A plain-language explanation of how SolPrep handles your family's data — no ads, no data selling, COPPA-compliant child profiles, bcrypt-hashed passwords, and self-service account deletion.",
    date: 'April 27, 2026',
    readTime: '6 min read',
  },
  {
    slug: 'virginia-sol-test-parent-guide',
    category: 'Education',
    title: 'What Is the Virginia SOL Test? A Parent\'s Complete Guide (Grades 3–8)',
    excerpt: 'Everything Virginia parents need to know about SOL tests — which grades take them, what subjects are covered, how scoring works, what a passing score means, and what happens if your child doesn\'t pass.',
    date: 'April 11, 2026',
    readTime: '9 min read',
  },
  {
    slug: 'accommodations-for-special-needs-students',
    category: 'Education',
    title: 'Accommodations for Special Needs Students — What the Research Says, and What We Built',
    excerpt: 'What IEP and 504 accommodations look like in practice, the science behind dyslexia fonts, bionic reading, high contrast, and text-to-speech — and how SolPrep implements each one for Virginia SOL prep.',
    date: 'April 10, 2026',
    readTime: '10 min read',
  },
  {
    slug: 'how-we-built-solprep-with-ai',
    category: 'Engineering',
    title: 'How We Used AI to Build SolPrep — From PDF to Practice Questions',
    excerpt: 'A deep dive into extracting VDOE test questions from PDFs, generating adaptive content with Claude, using LLM-as-judge for quality filtering, and generating SVG math diagrams.',
    date: 'April 5, 2026',
    readTime: '8 min read',
  },
]

const BREADCRUMB_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://solprep.app' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://solprep.app/blog' },
  ],
}

export default async function BlogPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const isLoggedIn = !!user

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />
      <LandingNav isLoggedIn={isLoggedIn} />

      <main className="max-w-2xl mx-auto px-4 py-16 sm:py-24">
        <div className="text-sm font-semibold text-primary uppercase tracking-wide mb-4">Blog</div>
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-2">
          From the team
        </h1>
        <p className="text-sm text-muted-foreground mb-12">
          Engineering write-ups, product updates, and lessons learned.
        </p>

        <div className="space-y-8">
          {POSTS.map(post => (
            <article key={post.slug} className="group border-b pb-8 last:border-0 last:pb-0">
              <div className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">
                {post.category}
              </div>
              <h2 className="text-lg font-semibold leading-snug mb-2 group-hover:text-primary transition-colors">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </main>

      <LandingFooter isLoggedIn={isLoggedIn} />
    </div>
  )
}
