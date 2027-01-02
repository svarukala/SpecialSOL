# Released-Test Question Review — 2027-01-01

## Why

After the missing-figure audit (`2026-12-30-questions-missing-figures.md`), every question from released VDOE tests (`source = 'doe_released'`) still being served was reviewed as a student would see it: the question, the answers, the image and the reading passage. The goal was to find anything that would confuse a child or mark a right answer wrong.

## Scope

- 2,322 released-test questions (1,217 math, 1,105 reading) were snapshotted before any edit.
- Every question still served (`needs_image = false`) was read, along with every image (rendered and viewed) and every reading passage.
- Questions already hidden were not reviewed.

## Results

| | Math | Reading | Total |
|---|---|---|---|
| Fixed | 146 | 48 | 194 |
| Hidden (`needs_image = true`) | 78 | 18 | 96 |
| Passages changed (questions sharing them) | — | 105 (744) | 105 (744) |

After the review, 845 of 1,217 math and 1,069 of 1,105 reading released questions are served.

### What the fixes were

Fields changed across the 194 fixes: question text 86, answer choices 64, image 82 (58 removed, 24 replaced), answer type 1.

- **Wrong answer key:** the marked answer didn't match the figure or the math. The key was corrected.
- **Images that gave the answer away:** for example, a ✓ on the right figure, "CORRECT" labels, or the answer printed in the title. The image was redrawn without the giveaway, or removed if the text was enough.
- **Images that didn't match the question:** for example, wrong labels, the wrong numbers, or unrelated shapes. The image was replaced, or removed if the question stood on its own.
- **Text that referred to something not shown:** "below", "this picture", "the chart". The text was reworded, or the chart was written into the question as plain text.
- **Answers that described pictures:** for example, "Figure with 6 combinations shown (all combinations)". They were rewritten as plain answers.
- **Reading questions that quoted "line 7" or "paragraph 3" when the passage had no numbers:** the quoted line was put into the question, or the passage was numbered (see below).
- **Two-answer questions:** for example, guide words where two choices fit. They were reduced to one correct answer.
- **One `multiple_choice` question that was really ordering:** it became `ordering` with correct positions.

### Why questions were hidden

A question was hidden when it couldn't be fixed without the original test page. For example:

- Figure-choice questions (F/G/H/J) whose figures weren't imported.
- Images too wrong to redraw with confidence.
- Reading questions about a title, heading, bold text, italics, box or chart that wasn't imported.
- Reading questions that compare two passages when only one was stored.

### Passages

- 99 passages were given paragraph numbers, because their questions refer to "paragraph N". Numbers go at the start of each paragraph block. Standalone headings are skipped.
- 12 passages got their missing title as the first line.
- Each passage was updated for every question that shares it.
- After the change, every "paragraph N" reference in a served question was checked to exist in its passage.

## Files

- `question-changes.json`: all 290 question decisions. Each has `id`, `action` (fix/hide), `reason`, source test, `fields`, and the full `before` and `after` values of every changed field.
- `passage-changes.json`: the 105 passage changes. Each has the original text (`before`), its md5, the title added (if any), how many paragraphs were numbered, and the affected question ids.
- `followup-changes.json`: the 7 follow-up fixes from 2027-01-02 (see below), same `before`/`after` layout.

## How it was applied

All updates were guarded: a row was only changed if `md5(question_text)` still matched the snapshot and it was still served. Row counts matched exactly: 96 hidden, 194 fixed, 744 passage rows. Afterwards, a hash over all 290 changed rows (text, image, answer type, choices, hidden flag) matched the expected values exactly.

## Undo

- **Unhide a question:** `update questions set needs_image = false where id = '…';`
- **Revert a fix:** take the `before` values from `question-changes.json` and write them back to the listed `fields` (`question_text`, `choices`, `image_svg`, `answer_type`) for that `id`.
- **Revert a passage:** `update questions set reading_passage = <before> where id in (<question_ids>);`

## Limits

- This was a careful read by one reviewer, not a comparison against the original PDFs. Questions whose original figures or passages were never imported were hidden rather than reconstructed.
- Some redrawn images are simplified. They show what the question needs, not the original artwork.
- Passage numbering assumes each `\n\n` block is one paragraph, and for some passages only a chosen range of blocks was numbered. The original test's numbering may differ slightly in places.

## Follow-up (2027-01-02)

**Checked in the app.** 55 changed questions were rendered with the real `QuestionCard` and answer inputs and screenshotted: all 24 redrawn images, the ordering and fill-in-blank conversions, the text tables, and the titled and numbered passages. Findings:

- Images with a fixed `width` (25 released questions) spilled out of the 360px image box. `QuestionCard` now scales the SVG to fit (`[&_svg]:max-w-full [&_svg]:h-auto`).
- Five redrawn images needed touch-ups, and the new automatic checks (below) found two more problems. All 7 were fixed with the same guarded updates; before/after values are in `followup-changes.json`.

| ID | Fix |
|---|---|
| 7e19cd56 | Box covered the axis labels, hiding "60" (the answer). Moved the axis below the box. |
| 5b14d8ad | Red dots and A–D letters beside the graphs didn't match the F–J choices. Removed them. |
| 2774abc3 | "SPEED · TIME · PLACE" ran past its box. Smaller text. |
| aac3a5bb | Image repeated the question as a title. Removed it. |
| e7db5bb4 | Table had an empty third column. Removed it. |
| 04d0a502 | Two choices were both "5 groups of 4 pencils" (one right, one wrong). Replaced with "4 groups of 5 pencils" and "2 groups of 10 pencils". |
| 37f30851 | Asked why a title "is in italics" when the app shows no italics. Reworded to "In print, the title … is written in italics because it is —". |

**Automatic checks.** `lib/questions/quality-checks.ts` catches the kinds of problems found in this review: answer-key errors (0 or 2+ correct, duplicate choices, bad ordering positions, fill-in-blank blanks that don't match), wrong keys on simple arithmetic, images with check marks or "correct" labels, references to a picture, passage, paragraph number or formatting the student can't see, bracketed placeholders, and choices that describe pictures. AI-generated questions with an `error` are now dropped in `generateTopic`.

Against this data: on the original versions of the 290 questions changed here it flags 59, and on the 312 questions that were already hidden it flags 50. Most fixes in this review were judgment calls, such as a wrong answer to a reading question, that no rule can catch. On served released questions it now flags only real items: the two fixed above, plus three it is right to warn about:

- 1e2b2238 mentions a plane "shown below" that isn't shown (it can still be answered);
- 63bda8a6 and 9f46b988 share a passage with a bracketed park-duties chart (the questions don't depend on it);
- 37f30851 still mentions italics.

## All changes

Short IDs below; full IDs and before/after values are in `question-changes.json`.

### Math — hidden (78)

| ID | Gr | SOL | Source test | Reason |
|----|----|-----|-------------|--------|
| `1bfd55f3` | 3 | 3.12 | 2004 Grade 3 Math | Image marks the answer ('Figure J ✓'), and the arrow in Figure G is also drawn with a correct line of symmetry (two right answers) |
| `3b5a20b8` | 3 | 3.12 | 2009 Grade 3 Math | Choices name shapes L, M, N, P, Q but the image has no letter labels |
| `a3b46439` | 3 | 3.12 | 2008 Grade 3 Math | Choices name a beach ball, toy mouse, cup and puzzle piece, but the image shows unrelated black shapes |
| `bc3dad7d` | 3 | 3.12 | 2005 Grade 3 Math | Image boxed the correct completion in green, and choices were 'Mirror image creating symmetry' / 'Non-symmetric completion' (three identical) |
| `19595d37` | 3 | 3.14 | 2007 Grade 3 Math | Choices were 'Bar graph with incorrect counts' (three identical) and 'Bar graph with correct counts'; the bar graphs were never imported |
| `2d969ae1` | 3 | 3.14 | 2009 Grade 3 Math | Image marked the answer ('C ✓' with a green box), and the line plots are too small to read |
| `65d6aeee` | 3 | 3.14 | 2005 Grade 3 Math | Bars in the generated graph don't land on whole numbers (2.4, 3.2, 4.8) and add up to about 16, but the answer key is 26 |
| `9f6a1434` | 3 | 3.14 | 2004 Grade 3 Math | The generated graph shows about 5 peanut votes on a 0–8 scale, but the answer key is 15 |
| `bbba675a` | 3 | 3.14 | 2007 Grade 3 Math | The chart of packages sold was never imported, so the key can't be worked out; the pictograph is also drawn inconsistently |
| `d9a9cacc` | 3 | 3.14 | 2004 Grade 3 Math | The line plot has no numbers on its axis, so it can't be read |
| `f081ff5c` | 3 | 3.14 | 2007 Grade 3 Math | Image includes the four answer charts with chart C highlighted in green |
| `dddcad33` | 3 | 3.16 | 2003 Grade 3 Math | Image shows a circle/square/triangle pattern, but the choices are Bicycle, Star, Key and Flag |
| `ffc6bc36` | 3 | 3.16 | 2008 Grade 3 Math | Image shows circle, square, triangle, diamond, which doesn't match the keyed answer 'square, circle, circle' |
| `71df2770` | 3 | 3.2 | 2009 Grade 3 Math | Choices are Designs A–D, but the image shows only one design, and it doesn't have 3/10 striped |
| `882b1029` | 3 | 3.2 | 2005 Grade 3 Math | Choices describe the answer ('4 dogs with 3 spotted'), two are identical, and the image shows 2 of 4 dogs spotted |
| `95b62a2d` | 3 | 3.2 | 2003 Grade 3 Math | Wrong answer key (figure A shows 1/10, but C was marked correct) and figure D is missing from the image |
| `963d3bbc` | 3 | 3.2 | 2003 Grade 3 Math | Image shows three flames and no candles, so the 4/7 answer can't be worked out |
| `aa60ca2d` | 3 | 3.4 | 2004 Grade 3 Math | The stacks of pennies in the image can't be told apart or counted |
| `126a56ae` | 3 | 3.7 | 2010 Grade 3 Math | The scale in the image has no numbers, so the weight can't be read |
| `66b44004` | 3 | 3.7 | 2005 Grade 3 Math | Thermometer pictures were replaced with text that states the answer ('Thermometer showing 72°F') |
| `777edada` | 3 | 3.7 | 2010 Grade 3 Math | The watch hands show about 7:55, but the answer key is 8:20 |
| `7ab9f777` | 3 | 3.7 | 2007 Grade 3 Math | Choices are 'Clock showing 3:15' and so on, but the image shows a single clock reading 7:00 |
| `8389571d` | 3 | 3.7 | 2007 Grade 3 Math | The image has no paper clips or ruler to measure the scissors with |
| `9c3a9a32` | 3 | 3.7 | 2010 Grade 3 Math | The design has no grid squares, so the area can't be counted; the shape is about 7 units, not the keyed 13 |
| `a0467a94` | 3 | 3.7 | 2010 Grade 3 Math | Thermometer pictures were replaced with text that states the answer ('approximately 9°C') |
| `c99a126d` | 3 | 3.7 | 2005 Grade 3 Math | Calendar image marks the 21st with 'Birthday!' and lists 'Sundays: Aug 1, 8, 21 (3rd Sunday), 28'; the 15th is also missing from the calendar |
| `e617a687` | 3 | 3.7 | 2009 Grade 3 Math | No ruler in the image, so the spider's length can't be measured |
| `e989b7ce` | 3 | 3.7 | 2003 Grade 3 Math | The clock hands show about 2:30, but the answer key is 12:29 |
| `f6ce4b73` | 3 | 3.7 | 2003 Grade 3 Math | Thermometer pictures were replaced with text that states the answer ('Thermometer showing 78°F') |
| `9a83dc74` | 4 | 4.10 | 2007 Grade 4 Math | The keyed points G and E lie on line m itself, and no pair of points lies on a line parallel to m |
| `aba12b87` | 4 | 4.10 | 2003 Grade 8 Math | Choices are placeholders ('[Angle A shown]') and the image shows a single angle |
| `aee9d7c7` | 4 | 4.10 | 2010 Grade 5 Math | Choices use figure numbers 1–4 that aren't in the image, and the keyed pair (2 and 4) isn't similar |
| `b0a30274` | 4 | 4.10 | 2007 Grade 4 Math | Choices describe star-like and C-shaped figures, but the image shows two rectangles |
| `dc23ef91` | 4 | 4.10 | 2010 Grade 4 Math | Choices describe check marks and V shapes, but the image shows squares, circles and triangles |
| `21969c34` | 4 | 4.13 | 2007 Grade 4 Math | The line graph has no numbers on either axis, so it can't be read |
| `28f82589` | 4 | 4.13 | 2009 Grade 4 Math | Choices name months (August, November…) but the graph says Month 1–4, and no two bars add up to 20 |
| `e1c1a8f3` | 4 | 4.13 | 2010 Grade 4 Math | The question needs the fill rate (from a graph or table that wasn't imported); the image is only a picture of a pool |
| `1ac22eb0` | 4 | 4.15 | 2010 Grade 4 Math | The columns in the image show no blocks, so there's nothing to count |
| `5a9e2f2e` | 4 | 4.2 | 2009 Grade 4 Math | Choices describe cylinders, not leaves, and the image shows 3 of 8 leaves shaded, which doesn't match the key (4 of 8) |
| `79b824ab` | 4 | 4.6 | 2004 Grade 8 Math | Angle pictures were replaced with text that states each angle's size |
| `5d97dcaf` | 4 | 4.7 | 2010 Grade 4 Math | The beaker's marks have no numbers, so the volume can't be read |
| `725de1f6` | 4 | 4.7 | 2007 Grade 4 Math | The image doesn't show a balance or any way to compare the candy with the nickels, so the keyed 20 grams can't be worked out |
| `3e29a2b7` | 5 | 5.13 | 2009 Grade 6 Math | Image captioned the figures 'same size & shape', 'larger' and so on, and the choices repeat those descriptions |
| `19250104` | 5 | 5.14 | 2010 Grade 5 Math | Choices are placeholders ('[Tree diagram F]'); the tree diagrams were never imported |
| `2a5ce54a` | 5 | 5.14 | 2010 Grade 5 Math | Choices are placeholders ('[Stem-and-leaf plot A]'); the plots were never imported |
| `dc08b1b7` | 5 | 5.14 | 2004 Grade 3 Math | The spinner image is mostly red with no yellow, but Blue is keyed as most likely |
| `e45438f5` | 5 | 5.14 | 2010 Grade 5 Math | The bar graph has no numbers on its axis, so week 6 can't be predicted |
| `f90efb11` | 5 | 5.14 | 2004 Grade 3 Math | Choices are placeholders ('Combination set F'); the combination lists were never imported |
| `67af9dfd` | 5 | 5.16 | 2004 Grade 8 Math | Image marked the answer ('(Choice C) ✓'), and the line plots are too small to read |
| `a318f41b` | 5 | 5.17 | 2010 Grade 5 Math | Choices are placeholders ('[Grid A - 2x3]') that don't match the dot pattern shown |
| `ee700831` | 5 | 5.17 | 2009 Grade 5 Math | The table of inputs and outputs wasn't imported; the image is a decorative machine |
| `5639bd5d` | 5 | 5.5 | 2007 Grade 4 Math | The decimal models have no grid lines to count; they are drawn as about 0.42 and 0.37 (sum 0.79), but the key is 0.90 |
| `96d94e5b` | 5 | 5.8 | 2010 Grade 5 Math | Figures are a sphere, cone, cylinder and cube; three have fewer than five faces, so the keyed pair (3 and 4, including the cube) is wrong |
| `8880559e` | 6 | 6.10 | 2010 Grade 6 Math | The box-and-whisker plot has no number line, so no statement can be checked |
| `d5057948` | 6 | 6.10 | 2007 Grade 6 Math | The line graph has no month labels or axis numbers |
| `df5a68dd` | 6 | 6.10 | 2009 Grade 8 Math | The circle graph is drawn wrong (curved star shape) and has no readable percentages |
| `ff8d2e55` | 6 | 6.10 | 2010 Grade 6 Math | The circle graph is drawn wrong (overlapping curved slices), so hiking's share can't be read |
| `d06fb53b` | 6 | 6.14 | 2003 Grade 8 Math | Choices are placeholders ('[Box-and-whisker plot A]'); the plots were never imported |
| `a565ccb6` | 6 | 6.5 | 2003 Grade 8 Math | The Venn diagram doesn't say what each circle stands for, so 120 can't be worked out |
| `8fe37d57` | 6 | 6.7 | 2008 Grade 7 Math | The window's dimensions aren't shown anywhere, so the painted area can't be worked out |
| `c6caad98` | 6 | 6.8 | 2006 Grade 7 Math | Choices are placeholders ('Grid F'); the image shows one grid labeled 'Q?' |
| `880abd73` | 6 | 6.9 | 2008 Grade 8 Math | Choices are placeholders ('3D figure option A'); the figures were never imported |
| `153a07c6` | 7 | 7.3 | 2008 Grade 8 Math | Refers to the Wren family's budget, which was in a missing graph |
| `3899f7ce` | 7 | 7.4 | 2004 Grade 8 Math | The pyramid's base and height have no numbers ('s' and 'h' only), so the volume can't be worked out |
| `8d92142b` | 7 | 7.4 | 2008 Grade 8 Math | The cylinder's measurements aren't shown ('as shown', but no numbers) |
| `e84ed4b8` | 7 | 7.4 | 2007 Grade 7 Math | The box has no dimensions, so the surface area can't be worked out |
| `9623680a` | 7 | 7.5 | 2003 Grade 8 Math | The molding drawing's grid doesn't match the keyed area (37 sq in.); only about 18 squares are shaded |
| `81ae728b` | 7 | 7.7 | 2010 Grade 7 Math | Image marked the answer ('D ✓' and a key naming the correct rotation), and choices name grids F–J that aren't in the image |
| `3b5f7ea6` | 8 | 8.15 | 2007 Grade 8 Math | The graphed line (y = x + 1) doesn't match the keyed table (y = 2x − 4) |
| `63c706fa` | 8 | 8.15 | 2010 Grade 8 Math | Image marked the answer ('Graph J ✓', 'D (Graph J) ✓'), and the small graphs are hard to read |
| `e211687a` | 8 | 8.15 | 2003 Grade 8 Math | Image marked 'C ✓', and choices are placeholders ('[Graph F]') that don't match the A–D labels |
| `a923fae8` | 8 | 8.5 | 2007 Grade 8 Math | The shelf image has no labels for S, M, O or N, so the angles can't be identified |
| `f8af31be` | 8 | 8.6 | 2008 Grade 7 Math | Choices use triangle numbers 1–5, but the image shows three unnumbered triangles |
| `210fe7f5` | 8 | 8.7 | 2010 Grade 8 Math | The grid has no coordinates, so point B's position can't be read |
| `46bb797e` | 8 | 8.7 | 2009 Grade 8 Math | Image labeled each graph '(reflection)', '(rotation)', '(translation)' and marked 'Graph J ✓' |
| `4f4b8616` | 8 | 8.9 | 2010 Grade 8 Math | The segment in the figure spans about 1.3 and 2 tick marks, which doesn't match the keyed 3-4-5 triangle |
| `5d476eb6` | 8 | 8.9 | 2010 Grade 8 Math | The garden drawing has no dimensions, so w can't be worked out |
| `747adfd5` | 8 | 8.9 | 2003 Grade 8 Math | The grid has no scale (yards per square), so the distance can't be worked out |

### Math — fixed (146)

| ID | Gr | SOL | Changed | Reason |
|----|----|-----|---------|--------|
| `83d8dcde` | 3 | 3.1 | image | Image highlighted Fish and Lizard with the caption 'Fish (259) is less than Lizard (284)', giving away the answer; the table is already in the question text |
| `8660f18c` | 3 | 3.1 | text | Refers to a jar 'below' that isn't shown |
| `90aaeee0` | 3 | 3.1 | choices, text | Refers to a □ symbol that doesn't render as a model; clarified units |
| `111e8b7d` | 3 | 3.12 | choices | Answer choices described each figure ('two rays with a common endpoint'), giving away the answer |
| `4afee256` | 3 | 3.12 | choices, image | Choices said 'symmetrical shape'/'asymmetrical shape', and the image drew the symmetry line on Figure B |
| `4f3dc5ac` | 3 | 3.12 | choices | A choice named its own shape ('(cylinder)') |
| `532b0399` | 3 | 3.12 | choices | Two choices were correct ('Rectangular prism (cube)' and 'Rectangular prism') |
| `74b98852` | 3 | 3.12 | text | Refers to dot paper that isn't shown |
| `87083f57` | 3 | 3.12 | choices, image, text | Image showed no antenna; choices named options A–D that weren't labeled |
| `8ac16068` | 3 | 3.12 | image | Image showed a square, triangle and cut-off circle, which don't match the answer choices (octagon, right triangle, parallelogram, rectangle) |
| `aac3a5bb` | 3 | 3.12 | image | Image captioned each figure with its number of sides and corners, giving away the answer |
| `b34f2788` | 3 | 3.12 | choices | Wrong answer key: squares 1, 2 and 3 are the same size (20×20); square 4 is smaller (15×15) |
| `c08ab42b` | 3 | 3.12 | choices, image | Image showed only the answer; choices were wrapped in parentheses as if describing pictures |
| `e9593271` | 3 | 3.12 | text | Refers to a picture that isn't shown |
| `07373020` | 3 | 3.14 | choices, text | Choices described pictures ('6 combinations shown (all combinations)'), giving away the answer |
| `595dfb18` | 3 | 3.14 | image | Image already printed the answer as the axis title and explained 'Line 1 → (the vertical axis label)' |
| `a96f8456` | 3 | 3.14 | choices | Wrong answer key: the graph shows 10 + 15 = 25 minutes, but 45 was marked correct |
| `b6d57c4d` | 3 | 3.14 | choices | Choices talked about students planting seeds, but the graph shows dogs and cats |
| `b79d6494` | 3 | 3.14 | choices, image, text | Image highlighted the Star row and printed 'Most likely pick: Star kite (18)'; the chart is now in the question text |
| `c0afd82e` | 3 | 3.14 | choices | Wrong answer key: only 2 of the 5 cards shown (Ava, Amy) begin with A, so 'Certain' is wrong |
| `e3f4cf5a` | 3 | 3.14 | choices, image | The graph shows 7 grape jellybeans, but the choices were 1–4 with 3 marked correct; labels were cut short |
| `e3f77cd3` | 3 | 3.14 | choices | Wrong answer key: the picture graph shows 4 tulip symbols × 2 = 8, but the choices were 6/16/60/66 with 60 marked correct |
| `f7817c79` | 3 | 3.14 | choices | Wrong answer key: the pictograph shows 3 + 4 + 2 + 5 = 14 cars, but 20 was marked correct |
| `fa0cc8f3` | 3 | 3.14 | choices, image | Wrong answer key: the graph showed week 2 (about 5.4 in.) and week 4 (6 in.) as different; bars snapped to whole inches (3, 5, 2, 6) and key set to the true statement |
| `098e81ab` | 3 | 3.16 | image | Image labeled every step '+8' and said 'Each number increases by 8', giving away the rule |
| `2144905f` | 3 | 3.16 | text | Groupings were only in a missing picture |
| `25ca0f9d` | 3 | 3.16 | image | Image said 'The pattern decreases by 3 each time', giving away the rule |
| `326f562f` | 3 | 3.16 | image | Image showed '= 50' next to the missing number |
| `6e4207bf` | 3 | 3.16 | image | Image showed '? = 25' |
| `a14727df` | 3 | 3.16 | text | Asked about 'Group R', but the groups in the image aren't labeled |
| `bb714e85` | 3 | 3.16 | choices | Used • for multiplication; grade 3 students use × |
| `1d8541bf` | 3 | 3.2 | choices | Duplicate answer choice |
| `3dcc4053` | 3 | 3.2 | choices | Image shows 2 of 4 circles shaded, but the choices were 5/7, 4/5, 4/9, 9/4 with 4/9 marked correct |
| `73045548` | 3 | 3.2 | image, text | Image printed the answer ('B ✓' and '3/4 = 0.75 is greater than 4/8 = 0.50') |
| `7fe70d0b` | 3 | 3.2 | choices, text | Two correct answers: '4 equal parts with 3 shaded' (3/4) is also greater than 1/2 |
| `accfa4b3` | 3 | 3.2 | image | Image captioned each figure with its fraction ('1/4 shaded (LESS than 1/2)') and marked 'D ✓' |
| `bb6899de` | 3 | 3.2 | image | Image highlighted one cone in a different color and labeled it 'vanilla', giving away the answer; cones also overlapped. Redrawn as 10 evenly spaced matching cones |
| `bb91cc2a` | 3 | 3.2 | choices | Wrong answer key: 2 of the 5 T-shirts are striped, but the choices were 3/7, 4/7, 4/3, 7/3 with 3/7 marked correct |
| `befdda00` | 3 | 3.2 | image | Image printed 'Total shaded = 2 2/3' |
| `d3c0ad85` | 3 | 3.2 | choices | Wrong answer key: 4 of 6 treats are shaded, but 6/10 was marked correct |
| `1e2b2238` | 3 | 3.3 | image | Image had a number line with an arrow from 274 to 300, showing the answer |
| `da158eb4` | 3 | 3.3 | choices | Wrong answer key: the image shows 6 cans, and 6 + 4 = 10, but 13 was marked correct |
| `f787d8aa` | 3 | 3.3 | text | Refers to snap cubes 'shown' that aren't shown |
| `07a0db4c` | 3 | 3.4 | choices, text | Duplicate answer choice; refers to pictures |
| `4545025d` | 3 | 3.4 | text | Refers to a box that isn't shown |
| `aec98273` | 3 | 3.4 | choices | Wrong answer key: the image shows 5 pencils at 2¢ each = 10¢, but 30¢ was marked correct |
| `fc3bd8e4` | 3 | 3.4 | choices | Wrong answer key: the image shows 3 bags × 5 buttons = 15, but 85 was marked correct |
| `04d0a502` | 3 | 3.5 | image | Image showed 4 single pencils, which doesn't match the question (20 pencils in groups of 4); the text-only choices are enough |
| `0f511b77` | 3 | 3.5 | text | Refers to tacks 'shown' |
| `ae10779d` | 3 | 3.7 | choices | Wrong answer key: the grid has 8 shaded squares, but 10 was marked correct |
| `0874851b` | 4 | 4.10 | choices | Two choices were both 'a straight line' (two correct answers) |
| `3a6e69af` | 4 | 4.10 | text | Refers to a drawing that isn't shown |
| `6747888b` | 4 | 4.10 | choices | Wrong answer key: in the drawing, line a (horizontal) and line j (vertical) are perpendicular; a and k are not |
| `881304b4` | 4 | 4.10 | choices | Choices used shape numbers 1–4 that aren't in the image, and the key (4 and 1, rectangle and square) was wrong; the square and tilted square are the same size |
| `8a0d19e3` | 4 | 4.10 | choices, image | Image showed only the correct answer |
| `e1cf1bf5` | 4 | 4.10 | text | Refers to 'this polygon' that isn't shown |
| `7441527a` | 4 | 4.12 | choices | Wrong answer key: the Harmons bar is drawn at exactly $2.20, but $2.30 was marked correct |
| `0968b9e7` | 4 | 4.13 | choices | Image has red, blue and yellow candy only, so 'Green' (keyed) and 'Pink' were both colors with no chance at all; choices now use the colors shown |
| `433b99e3` | 4 | 4.13 | choices | Wrong answer key: the line is drawn at 125 miles after 2 hours, but 160 was marked correct |
| `8f0b4904` | 4 | 4.15 | image | Image printed the rule and the answer ('Subtract 3 each time', '7th = 263') |
| `e9dd0296` | 4 | 4.15 | choices | Wrong answer key: the machine adds 7 (5→12, 8→15, 10→17), so 15→22, but 24 was marked correct |
| `5b636250` | 4 | 4.2 | image | Image showed bar models A–C, but the choices describe circles divided into 6 parts; the text choices are enough |
| `c16cd6ea` | 4 | 4.2 | choices | Wrong answer key: the strips show 1/2, 1/3, 1/4 and 1/6, but the keyed 1/5 isn't shown |
| `d145eb9b` | 4 | 4.2 | choices | Wrong answer key: the image shows 2 of 4 circles shaded (1/2), which equals 4 of 8, not 1 of 4 |
| `757617ad` | 4 | 4.3 | choices | Wrong answer key: the grid has 30 of 100 squares shaded, but 0.42 was marked correct |
| `9ad7439c` | 4 | 4.3 | image | Image printed '= 5 + 0.4 = 5.4' |
| `b4cdada1` | 4 | 4.3 | choices | Models show 0.3 and 0.6 (3 and 6 columns shaded), which doesn't match the choices about 0.40/0.60 |
| `f3b962c2` | 4 | 4.3 | image | Image printed '2 ones + 8 hundredths = 2.08' |
| `fa45299f` | 4 | 4.3 | choices, image, text | Wrong answer key: 5/8 ≠ 0.50; the matching pair is 4/8 and 50 squares; the image showed different models |
| `317847c6` | 4 | 4.4 | image | Image worked out the answer ('Round each: 6,000 + 8,000 + 4,000 + 7,000 ≈ 25,000'); the table is already in the text |
| `4bf006fb` | 4 | 4.4 | text | Long-division bracket rendered as '6)138' |
| `a41cc35a` | 4 | 4.4 | choices | Used · for multiplication; grade 4 students use × |
| `b22c3251` | 4 | 4.4 | text | Division written as a fraction '4083/40' |
| `d195908e` | 4 | 4.4 | text | Long-division bracket rendered as '3)348' |
| `e11ff766` | 4 | 4.5 | text | Refers to models 'shown' |
| `faa9bb2b` | 4 | 4.5 | text | Refers to a model ('This is one.') that isn't shown |
| `31d7e2da` | 4 | 4.9 | image | The clocks in the image don't show 10:15 and 3:26; the times are already in the text |
| `e5e9123f` | 5 | 5.1 | text | Question text contained leftover notes ('[Shows a 10×10×10 cube]', '[Shows 1 flat, 5 rods, and 7 small cubes]') |
| `2977903a` | 5 | 5.12 | choices | 'Regular heptagon' appeared twice (B and D), with only D keyed correct |
| `5ab0acad` | 5 | 5.12 | image | Image showed a triangle, square and pentagon, which aren't in any of the choices |
| `b23eba9a` | 5 | 5.12 | choices, text | Triangle pictures were replaced with text; duplicate choice |
| `724cdf24` | 5 | 5.13 | image | Image labeled the faces and printed '1 square base + 4 triangular faces' |
| `709ac750` | 5 | 5.14 | image | Image worked out the answer ('Total 85', 'Mean = 85 ÷ 5 = 17'); the data is already in the text |
| `cd2cb0b3` | 5 | 5.14 | image, text | Question referred to a table that doesn't exist; the image was decorative |
| `18cb6294` | 5 | 5.16 | choices | Wrong answer key: the graph shows about 4.3M in 1950 and 2.7M in 1960, so 1955 ≈ 3.5M (closest choice 3,750,000), but 4,500,000 was marked correct |
| `19e824ef` | 5 | 5.17 | image | Image printed the rule ('Each output = input + 8'); the table is already in the text |
| `26876d28` | 5 | 5.17 | image | Image printed the rule and answer ('Rule: subtract 9', '12 − 9 = 3') |
| `6a7c8cce` | 5 | 5.17 | image | Image explained the pattern ('Each additional book costs $8.00 more'); the table is already in the text |
| `754f5560` | 5 | 5.17 | text | Refers to a picture that isn't shown |
| `ce674810` | 5 | 5.17 | choices | Used • for multiplication |
| `37efa3c7` | 5 | 5.18 | text | Used · for multiplication; terms ran together |
| `d79560f1` | 5 | 5.2 | image | Image showed the answer as 2/10 and highlighted 'B: 2' |
| `cbf5ec6b` | 5 | 5.3 | image | Image explained 'Why none are prime' and printed 'Number of primes: 0' |
| `517b77cc` | 5 | 5.4 | text | Question text contained leftover notes ('[Shows a rectangle divided into 5 equal parts]', '[shows 4 parts shaded]') |
| `20538a0a` | 5 | 5.5 | text | Refers to a model that isn't shown |
| `7e9b8bea` | 5 | 5.5 | text | Long-division bracket rendered as '0.008)0.64' |
| `93c2717b` | 5 | 5.5 | text | Long-division bracket rendered as '0.01)2.86' |
| `db23bef5` | 5 | 5.5 | text | Long-division bracket rendered as '0.07)1.771' |
| `e3ba0dbf` | 5 | 5.6 | text | Long-division bracket rendered as '3)1.725 =' |
| `04dfa8b4` | 5 | 5.8 | text | Question told students to use a ruler and draw lines, but the lines are already drawn in the image |
| `99438e07` | 5 | 5.8 | image, text | Image printed 'Perimeter = 5 + 4 + 2 + 2 + 4 = ? cm'; the question also asked students to use a physical ruler |
| `ac5a21a3` | 5 | 5.8 | image | Image drew a dashed hint line from M toward V (the answer) with a 135° arc |
| `1de60664` | 6 | 6.10 | image | Image worked out the answer ('Mean = 50 ÷ 5 = 10 students'); the table is already in the text |
| `5694492c` | 6 | 6.10 | choices | Wrong answer key: the mode is 2 absences (the tallest bar); 3 is how many students had that many absences |
| `fe585584` | 6 | 6.10 | text | Plot had 23 values (one '1' lost in import), which made the keyed answer 'Five students live 1 mile' false |
| `9822495d` | 6 | 6.11 | choices | Negative signs imported as superscript ⁻ |
| `df0e1a01` | 6 | 6.12 | image, text | The circle in the image was misplaced (around 'x + 9') and cut off; the part is now named in the text |
| `f6c53fc7` | 6 | 6.13 | image | Image gave the answer ('7² = 49', 'Square 7!') |
| `e7bfe8f1` | 6 | 6.6 | text | Long-division bracket rendered as '1.2)2.964' |
| `effb480d` | 6 | 6.7 | image | Image was garbled ('x3+' overlapping); the circled 3 is already shown in the text |
| `f9272105` | 6 | 6.7 | choices | Wrong answer key: the grid is 5 × 4 = 20 squares of 16 sq in. = 320 sq in., but 480 was marked correct |
| `827617fd` | 6 | 6.8 | image | Image labeled each point with its coordinates, including '(6, 1)' |
| `e51b452f` | 6 | 6.8 | image | Image labeled the quadrants and plotted '(−3, 4)' in the wrong place (at x = −4) |
| `a7440e4e` | 7 | 7.10 | text | Unbalanced parentheses |
| `c0e3ba6f` | 7 | 7.10 | choices | Negative signs imported as superscript ⁻; first choice mixed 35 and −35 |
| `2af38801` | 7 | 7.11 | text | Variable j was never defined |
| `9945dc20` | 7 | 7.11 | choices, text | Negative signs imported as superscript ⁻ |
| `6e38263c` | 7 | 7.2 | choices | Negative numbers were written with a raised minus (⁻13), which screen readers and children may misread; changed to −13 |
| `442ac9df` | 7 | 7.3 | image | Graph bars (350, 700, 500) made July about 45%, but the key is 40%; bars redrawn to 400, 600, 500 so July = 600 ÷ 1,500 = 40% |
| `9424eb86` | 7 | 7.7 | image, text | Image already showed the translated triangle with L′ labeled '(−3, −2)' |
| `c66b4d19` | 7 | 7.7 | choices, image, text | Image already showed the translated figure with V′ at (5, 4); raised minus signs (⁻) changed to − |
| `a5b7d902` | 7 | 7.8 | image, text | Said 'These are the sides of a number cube', but the image is a blank cube with no numbers |
| `c29cf0d0` | 7 | 7.8 | image, text | Said 'This shows all the different ways a pair of number cubes can land', but the image shows just one roll (3 and 4) |
| `f88ad7f5` | 7 | 7.8 | image, text | Said 'This is a standard set of dominoes', but the image shows only 2 dominoes |
| `7e19cd56` | 7 | 7.9 | image | Image pointed to the lower quartile with the label 'Q1 = 60' |
| `866f3c74` | 7 | 7.9 | image | Image worked out the answer ('IQR = Q3 − Q1 = 65 − 35 = ?') |
| `09dccecf` | 8 | 8.1 | image | Image showed a 3 × 3 grid (9), which isn't one of the choices and could mislead |
| `4d017e5a` | 8 | 8.1 | choices | Negative sign imported as superscript ⁻ |
| `54882611` | 8 | 8.1 | choices | Exponents written with ^ instead of superscripts |
| `8c8caf70` | 8 | 8.12 | choices, text | Scattergram pictures were replaced with text; duplicate choice |
| `56abef29` | 8 | 8.14 | choices | Negative signs imported as superscript ⁻ |
| `61e2a30a` | 8 | 8.14 | image | Image showed the cars moving toward each other, but the question says they travel in opposite directions |
| `172ad3d0` | 8 | 8.15 | image | Image gave the answer ('R = Total Cost (DEPENDENT variable)') |
| `5b14d8ad` | 8 | 8.15 | image | Image marked 'Graph J ✓' and printed 'D = Graph J (Correct)' |
| `776cc08b` | 8 | 8.15 | image | Image highlighted table A with a check mark; the choices already list the tables |
| `d4e367a7` | 8 | 8.15 | image | Image printed 'Domain = {1, 2, 5, 6}' |
| `e7db5bb4` | 8 | 8.15 | image | Negative numbers in the table used a raised minus (⁻3); changed to −3 |
| `f28da48c` | 8 | 8.15 | text | Refers to a table that isn't shown |
| `7f5396da` | 8 | 8.2 | choices | Negative signs imported as superscript ⁻ |
| `9fa5c16e` | 8 | 8.5 | image | The crossing lines in the image had no letter labels (C, D, E, F, X); the text already names them |
| `c5e4d164` | 8 | 8.5 | image, text | The image had no point labels, and the text described two rays where only one is drawn |
| `65cdc732` | 8 | 8.7 | image | Image labeled the figures 'small' / 'larger (same shape)' and printed 'Same shape, different size → Dilation' |
| `04511a56` | 8 | 8.9 | choices | Wrong answer key: with hypotenuse 5 and leg 3, BC = √(25 − 9) = 4, but √12 was marked correct |
| `847a5f57` | 8 | 8.9 | image | Image highlighted the answer label 'XS' in bold red |
| `a0f46e0c` | 8 | 8.9 | choices | Wrong answer key: legs 3 and 4 give AC = 5, but √85 was marked correct |
| `d4d7968f` | 8 | 8.9 | image | Image labeled the answer 'CT (hypotenuse)' in red |

### Reading — hidden (18)

| ID | Gr | SOL | Source test | Reason |
|----|----|-----|-------------|--------|
| `aa197835` | 3 | 3.10 | 2008 Grade 3 Reading | Asks what is on 'page 12', but the table of contents it relies on is missing |
| `32727de6` | 3 | 3.5 | 2011 Grade 3 Reading | Asks what the title tells the reader, but the story's title wasn't imported |
| `4f420a50` | 3 | 3.5 | 2008 Grade 3 Reading | Asks what the reader knows 'from the title', but the story's title wasn't imported with the passage |
| `8f0c89ba` | 3 | 3.5 | 2009 Grade 3 Reading | Asks what the title tells the reader, but the story's title wasn't imported |
| `d1302aef` | 3 | 3.5 | 2011 Grade 3 Reading | Asks what can be learned from the title, but the story's title wasn't imported with the passage |
| `d5158854` | 3 | 3.5 | 2015 Grade 3 Reading | Asks what the title tells the reader, but the story's title wasn't imported |
| `49931de5` | 5 | 5.6 | 2011 Grade 5 Reading | Depends on a chart of park duties that wasn't imported (only a placeholder description) |
| `d764fba6` | 5 | 5.6 | 2005 Grade 5 Reading | Refers to a student's notes that weren't included in the question |
| `36cdbbd6` | 5 | 5.7 | 2004 Grade 5 Reading | Compares two poems ('these poems… both'), but only one poem is included |
| `3bf1c298` | 7 | 7.5 | 2008 Grade 7 Reading | Asks about the story's title, but the title wasn't imported |
| `1a2f19a5` | 7 | 7.8 | 2007 Grade 7 Reading | Asks about bold print and headings, but the app shows the flier as plain text |
| `794548eb` | 7 | 7.8 | 2011 Grade 7 Reading | Answer is 'placing the schedule in a box', but the app doesn't show the box |
| `9d89e7c6` | 7 | 7.8 | 2015 Grade 7 Reading | Answer depends on the flier's chart with pictures, which the app doesn't show |
| `c04640e7` | 7 | 7.8 | 2007 Grade 7 Reading | Asks how the mailing address is formatted (centered), but the app doesn't show the flier's layout |
| `c7cfc36d` | 8 | 8.5 | 2008 Grade 8 Reading | Asks what the italics are for, but the app shows the story without italics |
| `5bc465c7` | 8 | 8.7 | 2004 Grade 8 Reading | Compares two poems, but only 'Praying Mantis' is shown |
| `b1f5311e` | 8 | 8.7 | 2004 Grade 8 Reading | Compares two poems, but only 'Praying Mantis' is shown |
| `d6bed687` | 8 | 8.7 | 2004 Grade 8 Reading | Compares two poems, but only 'Praying Mantis' is shown |

### Reading — fixed (48)

| ID | Gr | SOL | Changed | Reason |
|----|----|-----|---------|--------|
| `39a24ead` | 3 | 3.10 | text | Said 'Then answer questions 23–25', which doesn't apply in the app |
| `7c5e8679` | 3 | 3.10 | text | Asked about a table of contents that appeared only in a different question; added it |
| `8072c7d7` | 3 | 3.10 | type, choices, text | Stored as multiple choice with no correct answer; converted to an ordering question |
| `90426029` | 3 | 3.10 | choices, text | Had two correct answers (carrot and canal) in a single-answer question; kept one correct word |
| `de2a2680` | 3 | 3.10 | image | Image removed: gray bars with no meaning |
| `ffea7e3d` | 3 | 3.10 | image, text | Asked about a table of contents that appeared only in a different question; added it |
| `26419b28` | 3 | 3.2 | text | Referred to an 'underlined part' of stayed, but underlining isn't shown |
| `e0e64703` | 3 | 3.2 | text | Referred to an 'underlined word', but underlining isn't shown |
| `f1b1b886` | 3 | 3.2 | text | Said 'underlined word', but the app doesn't underline text |
| `e7a868c8` | 3 | 3.4 | text | Cited 'line 13', but the poem has no line numbers; quoted the line instead |
| `1740038c` | 3 | 3.5 | image | Image removed: blue-and-yellow figure pointed to a wrong answer ('enjoys wearing blue and yellow clothes') |
| `66073072` | 3 | 3.5 | image | Image removed: house in an open meadow contradicted the answer ('in a forest') |
| `fab01da4` | 3 | 3.5 | text | Cited 'lines 17–20', but the poem has no line numbers; quoted the stanza instead |
| `076adf60` | 3 | 3.6 | text | Named 'Bobby', who isn't in the passage |
| `45680892` | 3 | 3.6 | image, text | Image removed: unlabeled bar chart didn't match the 'Ostrich Facts' list in the article; question now names the list |
| `459c1131` | 3 | 3.6 | text | Cited paragraph 6, but the answer is in the list that comes after it |
| `aed5f71f` | 3 | 3.6 | image | Image replaced: showed a cookie; the recipe describes a flowerpot cake with worms and flowers |
| `d56f40d1` | 3 | 3.6 | image, text | Image removed: number boxes added nothing; the stars are in the passage text, so the question now shows the star symbol |
| `d682d471` | 3 | 3.6 | image | Image replaced: the box showed no objects, so the picture could not answer the question; now shows a bat, baseball and basketball |
| `4c4f2d27` | 4 | 4.5 | text | Web diagram was shown as a bracketed description; rewrote it in plain language |
| `16e55867` | 4 | 4.6 | text | Flow chart was shown as a bracketed description; rewrote it as a readable chart |
| `62e850cd` | 4 | 4.6 | image | Image removed: unclear icon unrelated to the supplies list |
| `ff48fec5` | 4 | 4.7 | text | Cited 'lines 7 and 8', but the poem has no line numbers; quoted the lines instead |
| `a548b881` | 5 | 5.5 | image | Image removed: smiling face contradicted a question about feeling upset |
| `64b9429b` | 5 | 5.6-fillin | choices | Also accepted 'cause' and 'effect', which is a different text structure |
| `0b6a65c5` | 5 | 5.7 | text | Cited 'lines 9–12', but the poem has no line numbers; quoted the lines instead |
| `36a62380` | 5 | 5.7 | text | Cited 'lines 13–16', but the poem has no line numbers; quoted the lines instead |
| `6d2aa0e4` | 5 | 5.7 | choices | Answer choices were line numbers, but the poem has no line numbers; replaced them with the lines themselves |
| `b6e18294` | 5 | 5.7 | text | Said 'second stanza', but these words are in the third stanza |
| `be6e2bf1` | 5 | 5.7 | text | Cited 'lines 13–16', but the poem has no line numbers; quoted the lines instead |
| `fdfe2332` | 5 | 5.7 | text | Cited 'lines 5–8', but the poem has no line numbers; quoted the lines instead |
| `3a780b91` | 6 | 6.5 | image, text | Venn diagram had no labels or entries and could not be answered; now written out as text |
| `baf821db` | 6 | 6.6 | text | Asked about 'bold print', which the app doesn't show; asked about the headings instead |
| `d4c609bd` | 6 | 6.6 | image, text | Outline was only gray bars, so the question could not be answered; outline now written out from the article |
| `9b773c01` | 7 | 7.5 | image | Image removed: house, tree and green grass suggested Earth, but the answer is Mars |
| `f4c3b5cf` | 7 | 7.5 | text | Web diagram was shown as a bracketed description; rewrote it in plain language |
| `44ea6ed7` | 7 | 7.8 | image, text | Logo was shown as a bracketed description; rewrote it in plain language |
| `b0202f81` | 7 | 7.9 | text | Search results were shown as a bracketed placeholder; the choices name the websites, so the question now refers to them directly |
| `a026bb2c` | 8 | 8.4 | text | Started without saying it was a thesaurus entry; added a lead-in |
| `e392850f` | 8 | 8.4 | text | Cited 'line 17', but the poem has no line numbers; quoted the line instead |
| `f0ef98c5` | 8 | 8.4 | text | Quoted sentence didn't match the flier ('past technology' vs 'technology'); fixed the quote |
| `781a5565` | 8 | 8.5 | image, text | Chart showed only empty Event 3/4/5 boxes, so it could not be answered; events now written out from the story |
| `2f17be05` | 8 | 8.7 | text | Cited 'line 9', but the poem has no line numbers; the quote is enough |
| `89915fff` | 8 | 8.7 | text | Cited 'line 13', but the poem has no line numbers; quoted the line instead |
| `9047333a` | 8 | 8.7 | text | Cited 'line 10', but the poem has no line numbers; quoted the line instead |
| `d11a6db9` | 8 | 8.7 | text | Cited 'line 39', but the poem has no line numbers; quoted the lines instead |
| `2774abc3` | 8 | 8.8 | image | Image replaced: the illustration of the game was only an arc; now shows the labeled handlebars, brake, ON/OFF and START buttons, and screens |
| `f98f9855` | 8 | 8.8 | image | Image removed: decorative sign with cut-off text |