import { describe, it, expect } from 'vitest'
import {
  findQuestionIssues,
  hasBlockingIssue,
  parseNumber,
  simpleArithmetic,
  visibleSvgText,
  type CheckableQuestion,
} from './quality-checks'

const mc = (text: string, choices: [string, boolean][], extra: Partial<CheckableQuestion> = {}): CheckableQuestion => ({
  question_text: text,
  answer_type: 'multiple_choice',
  choices: choices.map(([t, ok], i) => ({ id: 'ABCD'[i], text: t, is_correct: ok })),
  ...extra,
})

const codes = (q: CheckableQuestion) => findQuestionIssues(q).map((i) => i.code)

const good = mc('What is the capital of Virginia?', [
  ['Richmond', true], ['Norfolk', false], ['Roanoke', false], ['Arlington', false],
])

describe('clean questions', () => {
  it('reports nothing for a normal question', () => {
    expect(findQuestionIssues(good)).toEqual([])
    expect(hasBlockingIssue(good)).toBe(false)
  })
})

describe('answer key', () => {
  it('flags no correct answer and two correct answers', () => {
    expect(codes(mc('Pick one.', [['a', false], ['b', false], ['c', false], ['d', false]]))).toContain('key-count')
    expect(codes(mc('Pick one.', [['a', true], ['b', true], ['c', false], ['d', false]]))).toContain('key-count')
  })

  it('flags duplicate choices', () => {
    const q = mc('Rosa placed 20 pencils in groups of 4. Which shows how?', [
      ['3 groups of 4 pencils', false], ['5 groups of 4 pencils', false], ['5 groups of 4 pencils', true], ['6 groups', false],
    ])
    expect(codes(q)).toContain('choice-duplicate')
    expect(hasBlockingIssue(q)).toBe(true)
  })

  it('checks ordering positions form 1..n', () => {
    const ord = (pos: number[]): CheckableQuestion => ({
      question_text: 'Put in order.', answer_type: 'ordering',
      choices: pos.map((p, i) => ({ id: String(i), text: `w${i}`, correct_position: p })),
    })
    expect(codes(ord([2, 1, 3]))).toEqual([])
    expect(codes(ord([1, 1, 3]))).toContain('ordering-positions')
    expect(codes(ord([1, 2, 4]))).toContain('ordering-positions')
  })

  it('checks fill-in-blank slots match answer lists', () => {
    const fib = (template: string, blanks: string[][]): CheckableQuestion => ({
      question_text: 'Fill in the blank.', answer_type: 'fill_in_blank',
      choices: { template, blanks: blanks.map((accepted, i) => ({ id: `b${i}`, accepted })) },
    })
    expect(codes(fib('It is called ___ and ___.', [['problem'], ['solution']]))).toEqual([])
    expect(codes(fib('It is called ___ and ___.', [['problem']]))).toContain('fib-count')
    expect(codes(fib('It is called ___.', [[]]))).toContain('fib-empty')
  })
})

describe('arithmetic', () => {
  it('parses numbers in common forms', () => {
    expect(parseNumber('1,250')).toBe(1250)
    expect(parseNumber('−3')).toBe(-3)
    expect(parseNumber('3/4')).toBe(0.75)
    expect(parseNumber('2 1/2')).toBe(2.5)
    expect(parseNumber('$2.20')).toBe(2.2)
    expect(parseNumber('twelve')).toBeNull()
  })

  it('recognizes simple expressions only', () => {
    expect(simpleArithmetic('48 ÷ 6 =')).toBe(8)
    expect(simpleArithmetic('What is 7 × 8?')).toBe(56)
    expect(simpleArithmetic('1/2 + 1/4 = ?')).toBe(0.75)
    expect(simpleArithmetic('Sam had 5 apples and ate 2. How many are left?')).toBeNull()
  })

  it('flags a key that does not match the computed value', () => {
    const wrong = mc('56 ÷ 7 =', [['6', true], ['7', false], ['8', false], ['9', false]])
    expect(codes(wrong)).toContain('wrong-key')
    const right = mc('56 ÷ 7 =', [['6', false], ['7', false], ['8', true], ['9', false]])
    expect(codes(right)).toEqual([])
  })

  it('stays quiet when no choice matches (e.g. remainders)', () => {
    expect(codes(mc('47 ÷ 5 =', [['9 R2', true], ['9 R1', false], ['8 R7', false], ['10', false]]))).toEqual([])
  })
})

describe('images', () => {
  it('reads only visible SVG text', () => {
    const svg = '<svg><!-- CORRECT answer --><title>x</title><text x="1">Graph <tspan>A</tspan></text></svg>'
    expect(visibleSvgText(svg).replace(/\s+/g, ' ').trim()).toBe('Graph A')
  })

  it('flags check marks and answer labels in the image', () => {
    expect(codes({ ...good, image_svg: '<svg><text>Graph J ✓</text></svg>' })).toContain('svg-checkmark')
    expect(codes({ ...good, image_svg: '<svg><text>Correct answer</text></svg>' })).toContain('svg-answer-label')
  })

  it('ignores answer notes hidden in comments', () => {
    expect(codes({ ...good, image_svg: '<svg><!-- D is CORRECT --><text>A B C D</text></svg>' })).toEqual([])
  })
})

describe('references the student cannot see', () => {
  it('flags a picture that is not there', () => {
    expect(codes(mc('Look at the graph below. Which month had the most rain?', [['Jan', true], ['Feb', false], ['Mar', false], ['Apr', false]]))).toContain('missing-visual')
    expect(codes(mc('The sides of this polygon are best described as —', [['equal', true], ['curved', false], ['open', false], ['long', false]]))).toContain('missing-visual')
    expect(codes(mc('Brooke guessed there are 605,788 buttons in the jar below. Which shows 605,788 in words?', [['a', true], ['b', false], ['c', false], ['d', false]]))).toContain('missing-visual')
  })

  it('does not flag when the content is in the text or the image exists', () => {
    expect(codes(mc('Look at the pattern shown below. 21 29 37 45 ? What comes next?', [['53', true], ['52', false], ['46', false], ['63', false]]))).toEqual([])
    expect(codes(mc('What number makes the sentence below true? 13 − □ = 7', [['6', true], ['4', false], ['14', false], ['20', false]]))).toEqual([])
    expect(codes(mc('Which of these figures is a rectangular solid?', [['Cylinder', false], ['Cube', true], ['Cone', false], ['Sphere', false]]))).toEqual([])
    expect(codes(mc('Look at the graph below. Which month had the most rain?', [['Jan', true], ['Feb', false], ['Mar', false], ['Apr', false]], { image_svg: '<svg/>' }))).toEqual([])
  })

  it('flags bracketed placeholders', () => {
    expect(codes(mc('Look at the web. [Web diagram with four circles] What goes in the center?', [['a', true], ['b', false], ['c', false], ['d', false]]))).toContain('placeholder')
  })

  it('checks paragraph numbers against the passage', () => {
    const passage = '1 First paragraph.\n\n2 Second paragraph.'
    expect(codes(mc('In paragraph 2, what happens?', [['a', true], ['b', false], ['c', false], ['d', false]], { reading_passage: passage }))).toEqual([])
    expect(codes(mc('In paragraph 5, what happens?', [['a', true], ['b', false], ['c', false], ['d', false]], { reading_passage: passage }))).toContain('paragraph-missing')
    expect(codes(mc('In paragraph 2, what happens?', [['a', true], ['b', false], ['c', false], ['d', false]], { reading_passage: 'Unnumbered text.' }))).toContain('paragraph-missing')
  })

  it('flags a passage question with no passage, unless the text is inline', () => {
    expect(codes(mc('What is the main idea of the passage?', [['a', true], ['b', false], ['c', false], ['d', false]]))).toContain('missing-passage')
    expect(codes(mc('Dogs like to play. They run and jump. They like to fetch. What is this passage about?', [['a', true], ['b', false], ['c', false], ['d', false]]))).toEqual([])
  })

  it('flags formatting the app cannot show', () => {
    expect(codes(mc('What does the underlined word mean?', [['a', true], ['b', false], ['c', false], ['d', false]]))).toContain('formatting-ref')
  })
})

describe('choice wording', () => {
  it('flags choices that describe pictures', () => {
    const q = mc('Which thermometer shows 78°F?', [
      ['Thermometer showing 78°F', true], ['Thermometer showing 68°F', false], ['Thermometer showing 88°F', false], ['Thermometer showing 87°F', false],
    ])
    expect(codes(q)).toContain('choice-describes-picture')
  })

  it('allows a single choice that happens to mention images', () => {
    expect(codes(mc('When did cats gain acceptance?', [
      ['they kept homes free from pests', true], ['images of cats appeared on jewelry', false], ['children got cat names', false], ['they aided armies', false],
    ]))).toEqual([])
  })

  it('flags choices that give the answer away', () => {
    expect(codes(mc('Pick one.', [['Graph F (correct)', true], ['Graph G', false], ['Graph H', false], ['Graph J', false]]))).toContain('choice-giveaway')
  })
})
