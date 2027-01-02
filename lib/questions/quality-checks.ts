// lib/questions/quality-checks.ts
//
// Automatic checks for problems a student would hit in a question: wrong or
// missing answer keys, images that give the answer away, and references to
// content the student can't see. Based on the 2027-01-01 review of released
// test questions (docs/audits/2027-01-01-released-questions-review/).
//
// `error` = the question is broken for a student and should not be served.
// `warning` = likely broken; needs a person to look.

export type IssueSeverity = 'error' | 'warning'

export interface QuestionIssue {
  code: string
  severity: IssueSeverity
  message: string
}

export interface CheckableQuestion {
  question_text: string
  answer_type: string
  choices: unknown
  image_svg?: string | null
  reading_passage?: string | null
}

type Choice = { id?: string; text?: string; is_correct?: boolean; correct_position?: number }

const issue = (code: string, severity: IssueSeverity, message: string): QuestionIssue => ({ code, severity, message })

// ── Answer-key structure ─────────────────────────────────────────────────────

function checkChoices(q: CheckableQuestion): QuestionIssue[] {
  const out: QuestionIssue[] = []
  const t = q.answer_type

  if (t === 'fill_in_blank') {
    const c = q.choices as { template?: unknown; blanks?: { accepted?: unknown }[] } | null
    if (!c || typeof c !== 'object' || typeof c.template !== 'string' || !Array.isArray(c.blanks)) {
      return [issue('fib-shape', 'error', 'fill_in_blank choices must be {template, blanks}')]
    }
    const slots = (c.template.match(/___/g) ?? []).length
    if (slots !== c.blanks.length) {
      out.push(issue('fib-count', 'error', `template has ${slots} blank(s) but ${c.blanks.length} answer list(s)`))
    }
    c.blanks.forEach((b, i) => {
      const acc = Array.isArray(b?.accepted) ? b.accepted.filter((a) => typeof a === 'string' && a.trim()) : []
      if (acc.length === 0) out.push(issue('fib-empty', 'error', `blank ${i + 1} has no accepted answers`))
    })
    return out
  }

  if (t === 'short_answer' || t === 'matching') return out

  if (!Array.isArray(q.choices) || q.choices.length === 0) {
    return [issue('choices-missing', 'error', `${t} question has no choices`)]
  }
  const choices = q.choices as Choice[]

  const texts = choices.map((c) => (typeof c.text === 'string' ? c.text.trim() : ''))
  if (texts.some((x) => !x)) out.push(issue('choice-empty', 'error', 'a choice has no text'))
  const seen = new Set<string>()
  for (const x of texts) {
    const k = x.toLowerCase().replace(/\s+/g, ' ')
    if (x && seen.has(k)) out.push(issue('choice-duplicate', 'error', `duplicate choice "${x}"`))
    seen.add(k)
  }

  if (t === 'ordering') {
    const pos = choices.map((c) => c.correct_position).sort((a, b) => (a ?? 0) - (b ?? 0))
    const ok = pos.every((p, i) => p === i + 1)
    if (!ok) out.push(issue('ordering-positions', 'error', `correct_position values must be 1..${choices.length} with no gaps or repeats`))
    return out
  }

  const correct = choices.filter((c) => c.is_correct === true).length
  if (t === 'multiple_select') {
    if (correct < 2) out.push(issue('key-count', 'error', `multiple_select needs at least 2 correct choices — has ${correct}`))
  } else if (correct !== 1) {
    out.push(issue('key-count', 'error', `exactly 1 choice must be correct — has ${correct}`))
  }
  return out
}

// ── Images that give the answer away ─────────────────────────────────────────

/** Text a student can actually see in the SVG (<text> content, not comments or <title>). */
export function visibleSvgText(svg: string): string {
  const noComments = svg.replace(/<!--[\s\S]*?-->/g, '')
  const parts: string[] = []
  const re = /<(text|tspan)\b[^>]*>([\s\S]*?)<\/\1>/gi
  let m: RegExpExecArray | null
  while ((m = re.exec(noComments))) parts.push(m[2].replace(/<[^>]+>/g, ''))
  return parts.join(' ')
}

function checkImage(q: CheckableQuestion): QuestionIssue[] {
  if (!q.image_svg) return []
  const out: QuestionIssue[] = []
  const vis = visibleSvgText(q.image_svg)
  if (/[✓✔✅]/.test(vis)) out.push(issue('svg-checkmark', 'error', 'image shows a check mark, which can give away the answer'))
  if (/\b(correct(\s+answer)?|answer\s*:|right answer)\b/i.test(vis)) {
    out.push(issue('svg-answer-label', 'error', `image text labels an answer: "${vis.match(/\b(correct(\s+answer)?|answer\s*:|right answer)\b/i)![0]}"`))
  }
  // The answer printed verbatim in the image (only for choices long enough to be meaningful).
  if (Array.isArray(q.choices) && q.answer_type === 'multiple_choice') {
    const right = (q.choices as Choice[]).find((c) => c.is_correct)?.text?.trim()
    const wrong = (q.choices as Choice[]).filter((c) => !c.is_correct).map((c) => c.text?.trim() ?? '')
    const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ')
    if (right && right.length >= 12 && norm(vis).includes(norm(right)) && !wrong.some((w) => w && norm(vis).includes(norm(w)))) {
      out.push(issue('svg-shows-answer', 'warning', `image contains the correct answer text "${right}" but none of the wrong answers`))
    }
  }
  return out
}

// ── References to content the student can't see ──────────────────────────────

// A picture-type noun the student is told to look at ("the graph below", "look at the
// picture", "this polygon"). Bare "below" is handled separately in danglingPointer(),
// because released tests often say "the pattern shown below: 21, 29, 37" with the data
// right there in the text.
const VISUAL_NOUN = String.raw`(?:picture|drawing|diagram|graph|bar graph|line graph|line plot|chart|flow chart|pictograph|number line|grid|dot paper|model|figure|polygon|shape|table|plot|spinner|clock|thermometer|ruler|map|web)`
const VISUAL_REF = new RegExp(
  String.raw`\b(?:${VISUAL_NOUN}s?\s+(?:shown\s+)?(?:below|above|shown|pictured|here)\b` +
    String.raw`|(?:look at|use|using|according to|based on|read|complete) (?:the|this|these) ${VISUAL_NOUN}s?\b(?!\s+of\b)` +
    String.raw`|(?<!\b(?:which|each|all|any|one|none|both) of\s)(?:this|these) ${VISUAL_NOUN}s?\b(?!\s+of\b)` +
    String.raw`|in the (?:picture|figure|diagram|model|drawing)s?\b|pictured\b)`,
  'i',
)

/** A "[Flow chart showing …]"-style placeholder left where a picture used to be. */
const PLACEHOLDER = /\[[^\]]*\b(showing|shows|shown|diagram|chart|picture|image|graph|illustration|photo)\b[^\]]*\]/i

/**
 * "the jar below", "the 12 tacks shown": a pointer at something, with nothing between the
 * pointer and the final question for it to point at. Returns the pointer phrase.
 */
function danglingPointer(text: string): string | null {
  const m = text.match(/\b(?:the|a|an|this|these|those|\d[\d,]*)[ \t]+(\w+)[ \t]+(?:shown[ \t]+)?(below|shown|above)\b/i)
  if (!m || m.index === undefined) return null
  // Words that point at text, which the question can carry itself.
  if (/^(statements?|sentences?|phrases?|words?|numbers?|equations?|expressions?|problems?|questions?|choices?|answers?|options?|following|list|steps?|work|rule|pattern|text|data|values?|set)$/i.test(m[1])) return null
  const after = text.slice(m.index + m[0].length)
  const sentences = after.trim().split(/(?<=[.!?:])\s+/)
  // Drop the final question; a trailing piece that is not a question ("… below? x/50 = 5.5/1")
  // is the content itself, so keep it.
  const last = sentences[sentences.length - 1] ?? ''
  const content = /[?—]\s*$/.test(last) ? sentences.slice(0, -1) : sentences
  const between = content.join(' ').replace(/^[.:,;?]\s*/, '')
  return between.replace(/[^\p{L}\p{N}]/gu, '').length < 6 ? m[0] : null
}

/** True when the question text itself carries the table/list the reference points to. */
function textCarriesData(text: string): boolean {
  const lines = text.split('\n').filter((l) => l.trim())
  if (lines.length >= 4) return true
  if (/\||\{|→|^\s*[•\-*]\s/m.test(text)) return true
  return new Set(text.match(/\d(?:[\d,.]*\d)?/g) ?? []).size >= 4
}

/** Text before the final question sentence (an inline mini-passage, if any). */
function leadIn(text: string): string {
  const parts = text.trim().split(/(?<=[.!?])\s+/)
  return parts.slice(0, -1).join(' ')
}

function checkReferences(q: CheckableQuestion): QuestionIssue[] {
  const out: QuestionIssue[] = []
  const text = q.question_text ?? ''
  const passage = q.reading_passage ?? ''

  if (!q.image_svg && !textCarriesData(text)) {
    const ref = text.match(VISUAL_REF)?.[0] ?? danglingPointer(text)
    if (ref) out.push(issue('missing-visual', 'warning', `refers to "${ref}" but there is no image`))
  }

  for (const [where, body] of [['question', text], ['passage', passage]] as const) {
    const ph = body.match(PLACEHOLDER)
    if (ph) out.push(issue('placeholder', where === 'question' ? 'error' : 'warning', `${where} contains a placeholder instead of the content: "${ph[0].slice(0, 80)}"`))
  }

  // "paragraph N" must exist as a numbered block in the passage.
  const paraRefs = [...text.matchAll(/\bparagraphs?\s+(\d+)(?:\s*(?:and|through|to|-|–)\s*(\d+))?/gi)]
  if (paraRefs.length) {
    if (!passage) {
      out.push(issue('paragraph-no-passage', 'error', 'refers to a paragraph number but has no passage'))
    } else {
      const numbered = new Set(
        passage.split('\n').map((l) => l.match(/^\s*(\d{1,2})\s+\S/)?.[1]).filter(Boolean) as string[],
      )
      for (const m of paraRefs) {
        for (const n of [m[1], m[2]].filter(Boolean) as string[]) {
          if (!numbered.has(n)) out.push(issue('paragraph-missing', 'error', `refers to paragraph ${n}, which is not numbered in the passage`))
        }
      }
    }
  }

  // "line 7" / "lines 3-5" without quoting the line: passages are never line-numbered here.
  if (passage && !q.image_svg && /\blines?\s+\d+/i.test(text) && !/["“][^"”]{8,}["”]/.test(text)) {
    out.push(issue('line-number-ref', 'warning', 'refers to a line number; passages are not line-numbered, so quote the line instead'))
  }

  if (!passage && /\b(the|this) (passage|story|poem|article|selection)\b/i.test(text) && leadIn(text).length < 40) {
    out.push(issue('missing-passage', 'warning', 'refers to a passage but has no reading_passage'))
  }

  if (/\b(underlined|in bold|boldface|italicized|in italics|highlighted)\b/i.test(text)) {
    out.push(issue('formatting-ref', 'warning', 'refers to underlining, bold, italics or highlighting, which the app cannot show'))
  }

  return out
}

// ── Choices that describe pictures instead of answers ────────────────────────

function checkChoiceWording(q: CheckableQuestion): QuestionIssue[] {
  if (!Array.isArray(q.choices)) return []
  const out: QuestionIssue[] = []
  const pictureLike: string[] = []
  for (const c of q.choices as Choice[]) {
    const x = c.text ?? ''
    if (/\((correct|answer|right)\)|\b(all combinations|correct answer)\b/i.test(x)) {
      out.push(issue('choice-giveaway', 'error', `choice text gives away the answer: "${x}"`))
    } else if (/^(a |an |the )?(picture|image|drawing|illustration|photo|thermometer|clock|ruler|spinner|model|number line|angle)s? (of|showing|that shows|with|reading|measuring)\b/i.test(x)) {
      pictureLike.push(x)
    }
  }
  // One such choice can be a real answer ("images of cats appeared on jewelry"); several
  // mean the choices were pictures that got replaced by descriptions.
  if (pictureLike.length >= 2) {
    out.push(issue('choice-describes-picture', 'warning', `choices describe pictures instead of showing them: "${pictureLike[0]}"`))
  }
  return out
}

// ── Simple arithmetic: recompute the answer ──────────────────────────────────

/** Parse "12", "1,250", "0.75", "−3", "3/4", "2 1/2", "$2.20", "10¢" into a number. */
export function parseNumber(s: string): number | null {
  const t = s.trim().replace(/[−–]/g, '-').replace(/[$¢,]/g, '').replace(/\s*(cm|in\.?|ft|m|units?)$/i, '').trim()
  let m = t.match(/^(-?\d+)\s+(\d+)\/(\d+)$/)
  if (m) return Math.sign(+m[1] || 1) * (Math.abs(+m[1]) + +m[2] / +m[3])
  m = t.match(/^(-?\d+)\/(\d+)$/)
  if (m) return +m[2] === 0 ? null : +m[1] / +m[2]
  if (/^-?\d+(\.\d+)?$/.test(t)) return +t
  return null
}

const NUM = String.raw`-?\d[\d,]*(?:\.\d+)?(?:\/\d+)?`

/** Recognize "a op b" (optionally "What is … ?" or "… =") and return its value. */
export function simpleArithmetic(text: string): number | null {
  const t = text.trim().replace(/[−–]/g, '-')
  const re = new RegExp(String.raw`^(?:what is\s+)?(${NUM})\s*([+\-×x*÷])\s*(${NUM})\s*(?:=\s*\??|\?)?\s*$`, 'i')
  const m = t.match(re)
  if (!m) return null
  const a = parseNumber(m[1]); const b = parseNumber(m[3])
  if (a === null || b === null) return null
  switch (m[2]) {
    case '+': return a + b
    case '-': return a - b
    case '×': case 'x': case 'X': case '*': return a * b
    case '÷': return b === 0 ? null : a / b
  }
  return null
}

function checkArithmetic(q: CheckableQuestion): QuestionIssue[] {
  if (q.answer_type !== 'multiple_choice' || !Array.isArray(q.choices)) return []
  const value = simpleArithmetic(q.question_text)
  if (value === null) return []
  const choices = q.choices as Choice[]
  const close = (n: number | null) => n !== null && Math.abs(n - value) < 1e-6
  const matching = choices.filter((c) => close(parseNumber(c.text ?? '')))
  if (matching.length === 0) return [] // e.g. remainders like "23 R2": can't judge
  if (!matching.some((c) => c.is_correct)) {
    return [issue('wrong-key', 'error', `${q.question_text.trim()} is ${+value.toFixed(6)}, but choice "${matching[0].text}" is not marked correct`)]
  }
  return []
}

// ── Entry point ──────────────────────────────────────────────────────────────

export function findQuestionIssues(q: CheckableQuestion): QuestionIssue[] {
  return [
    ...checkChoices(q),
    ...checkImage(q),
    ...checkReferences(q),
    ...checkChoiceWording(q),
    ...checkArithmetic(q),
  ]
}

export function hasBlockingIssue(q: CheckableQuestion): boolean {
  return findQuestionIssues(q).some((i) => i.severity === 'error')
}
