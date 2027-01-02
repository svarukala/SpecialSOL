# Questions Hidden for Missing Figures — 2026-12-30

## Why

A child flagged question `40b51adc` twice as a question error (feedback `ae714207`, `10deaac0`). It asks for "the surface area of a rectangular prism with the dimensions shown", but nothing is shown. The original test's diagram was never imported, and the question had `needs_image = false`, so practice sessions served it anyway. The practice queries (`lib/supabase/queries.ts`) only exclude questions where `needs_image = true`.

An audit of every question still being served turned up 62 more with the same problem.

## What changed

All 63 questions below were set to `needs_image = true`. That hides them from practice sessions until an image is added. No other fields were changed.

To bring one back: add its `image_svg` and set `needs_image = false`.

## How the audit was done

The audit covered only questions being served (`needs_image = false` and `image_svg is null`):

1. **Visual words in the question text:** "shown", "below", "figure", "graph", "table", "model", "this shape" and similar.
2. **Labels and drawing words:** "pictured", "drawing", "ruler", "∠HQA", "triangle DOG" and similar.
3. **Answers that only name a figure** ("Necklace F", "[Angle A]", "Scatterplot G"), plus very short questions.

Each match was then read by hand. A question stayed in practice if its text still gave enough to answer it. For example, "Two fraction models are shown. One shows 7/8 and the other shows 2/8" stays.

- **AI-generated:** 150 matched the keyword search and all are fine. They describe their graphs, tables and number lines in the text.
- **Released tests:** 62 hidden (60 math, 2 reading), plus `40b51adc` from the feedback.

**Limits:** this was a text-pattern search followed by reading, not a line-by-line review of all ~620 served released-test math questions. A few broken questions phrased in unusual ways may remain.

Three thermometer questions were left in practice: `a0467a94`, `f6ce4b73` and `66b44004`. They can be answered, but trivially, because one answer is literally written as "Thermometer showing 78°F". They should be fixed when images are added.

## Hidden questions

All 63 are from released VDOE tests. "Missing" names the image each one needs.

### Math

| ID | Gr | SOL | Source test | Question (trimmed) | Missing |
|----|----|-----|-------------|--------------------|---------|
| `6285fb1a-f440-4047-b13e-9d17d2b2c0e8` | 3 | 3.1 | 2004 Gr 3 | What number is on the block that is 11th from the bottom? | Stack of numbered blocks |
| `c6b68456-ebaf-420b-96f1-1902b54ca718` | 3 | 3.1 | 2010 Gr 3 | Jane is standing in line… Laura is first in line, as shown. What is Jane's position…? | Line of people |
| `b92b3b3d-4fb7-40ea-8688-eaf6cd62a107` | 3 | 3.14 | 2004 Gr 3 | Mark made this picture graph… What was the total number of robins? | Picture graph |
| `e26be17e-14c9-44f0-95c0-996ceefedf9e` | 3 | 3.14 | 2009 Gr 3 | Each student… recorded one tally… SOME of the results are shown… | Tally chart |
| `2e3f5a31-8d57-4c88-8410-5314813cb0f7` | 3 | 3.16 | 2009 Gr 3 | Janet made this pattern by repeating the first five shapes… | Shape pattern |
| `e4acd558-e480-4eb7-82f2-5b22ffd534b2` | 3 | 3.16 | 2005 Gr 3 | These notes form a pattern. Which of these shows the same kind of pattern? | Musical-note pattern |
| `8738c32f-fcd1-458b-b98d-3c2463e864cb` | 3 | 3.2 | 2004 Gr 3 | In which group do exactly 4/5 of the beach balls have stars on them? | Groups A–D |
| `d0bd6113-db04-476c-81f1-bfd5e45e4fd8` | 3 | 3.2 | 2004 Gr 3 | Which necklace has 5/8 of the beads with stars showing? | Necklaces F–J |
| `35681a40-350c-40ab-8d85-d22e83147eb3` | 3 | 3.3 | 2009 Gr 3 | A sticker is shown on part of a page. About how many… could fit…? | Sticker on page |
| `3b3662f2-230c-4168-ae49-59f6df8815e6` | 3 | 3.5 | 2004 Gr 3 | Which of the following set models BEST represents 18 ÷ 3? | Set models A–D |
| `2508dfc2-ca33-4bf3-a994-58c91054b67d` | 3 | 3.7 | 2009 Gr 3 | Which thermometer pictured shows a temperature closest to 57°F? | Thermometers F–J |
| `797ba410-084c-4e6a-9aed-11c3298e49fa` | 3 | 3.7 | 2008 Gr 3 | The clock shows the time the April parade began… | Analog clock |
| `dcad9568-db16-4ce0-be62-9dafa72edb51` | 3 | 3.7 | 2010 Gr 3 | About how many inches long is this newborn baby's foot? | Foot with ruler |
| `df1ee713-597e-40dd-8ad7-cd5de8d69619` | 3 | 3.7 | 2005 Gr 3 | Use your centimeter ruler… distance around this figure? | Figure to measure |
| `4f35828d-3fff-4d6d-8bf6-a0b372efd6a6` | 4 | 4.10 | 2009 Gr 4 | This diagram represents the paths taken by four students in a race… | Race paths |
| `3cc94b54-4696-4528-b586-c44e52b91b5e` | 4 | 4.13 | 2009 Gr 4 | There are 10 cards in a bag as shown… | Cards with shapes |
| `6af497ad-6dee-4c67-b0a8-48678d560c16` | 4 | 4.13 | 2007 Gr 4 | Jason rolls a cube that has a different one of the following shapes on each face… | Cube face shapes |
| `2b606500-a254-4d33-949a-ab7ac8d199b8` | 4 | 4.15 | 2009 Gr 4 | These clocks show when the first 6 boat rides begin… | Six clocks |
| `854fa23e-0bc0-49b8-8d78-342fd728e380` | 4 | 4.15 | 2007 Gr 4 | A number machine… The following picture shows… If 12 goes in…? | Number machine in/out |
| `bbdfaaeb-0345-41b5-b6a9-40c90a5e0ba1` | 4 | 4.15 | 2008 Gr 4 | A number machine… The following picture shows… Which appears to be the rule? | Number machine in/out |
| `35ba5898-e7e8-4bb5-bf0e-313a933c6949` | 4 | 4.4 | 2010 Gr 5 | This table shows the number of miles Mrs. Warren drove… | Mileage table |
| `b2ec28fe-9611-4fb1-a788-75323000f9a3` | 4 | 4.5 | 2003 Gr 3 | This is a whole. What is the sum of the two fractions shown? | Fraction models |
| `65a95892-8b04-42e1-bbab-46608e7b06fd` | 4 | 4.7 | 2009 Gr 4 | Use your inch ruler… perimeter of the index card shown? | Index card to measure |
| `bed21f72-b847-459b-b172-44e6335cfea9` | 4 | 4.7 | 2010 Gr 6 | Which angle has a measure closest to 90°? (∠HQA…∠HQE) | Protractor with rays |
| `f3c5fcbf-6d3d-44bb-b7fe-1fe286fd496e` | 4 | 4.7 | 2007 Gr 5 | Use your inch ruler… What is the length of this line segment? | Segment to measure |
| `b17859ae-5e46-4872-82d3-f3ef95294f4d` | 5 | 5.12 | 2006 Gr 7 | If all sides of the polygon pictured are equal in length… | Polygon |
| `952df64e-c07a-4f45-89a8-14b435dbdb4a` | 5 | 5.15 | 2009 Gr 8 | This graph shows the number of students on the honor roll… | Bar graph |
| `2c7160de-be86-457f-aa4a-b766ec30196f` | 5 | 5.17 | 2010 Gr 5 | This table shows how much money Tiffany has in her savings… | Savings table |
| `fcffb17d-8038-46d3-943d-75efee1fbb57` | 5 | 5.17 | 2009 Gr 5 | Paula and John played a number game… The pictures show what happened… | Number-game pictures |
| `624aac88-ad82-4cb3-a359-e5ac91d060c5` | 5 | 5.5 | 2003 Gr 3 | This is one. This is one tenth. What is the difference shown? | Decimal models |
| `7538777e-a5f9-401d-ad84-513add8b28e6` | 5 | 5.6 | 2009 Gr 4 | What is the difference between the fractions represented by these models? | Fraction models |
| `48a5a1da-32d9-4233-8e33-9017fe1e7b55` | 5 | 5.8 | 2010 Gr 5 | Which of these is an obtuse triangle? | Triangles A–D |
| `b9392c24-f3aa-404a-a7dd-adbd011ba4cd` | 5 | 5.8 | 2010 Gr 5 | Which angle is closest to 110 degrees? | Angles A–D |
| `d4c7ea08-d55a-4367-9c20-e9f72fd9a24f` | 5 | 5.8 | 2007 Gr 5 | Which is closest to the measure of the angle? | Angle |
| `0238ef69-61ed-4da6-9a53-29279c24efee` | 6 | 6.10 | 2005 Gr 5 | …Which of the following stem-and-leaf plots shows this same information? | Stem-and-leaf plots F–J |
| `eb22ff25-627a-423f-a867-480d33d9f7ee` | 6 | 6.10 | 2009 Gr 6 | Holly drew a box-and-whisker plot… The arrow is most likely pointing to the — | Box plot with arrow |
| `a8b4cba1-dfec-499b-95cb-e8b5efc217c4` | 6 | 6.11 | 2010 Gr 8 | These box-and-whisker plots summarize the heights of the boys and the girls… | Two box plots |
| `c8c93c0a-a754-4095-a976-f2ccc3502eac` | 6 | 6.13 | 2010 Gr 6 | Which word describes the boxed number? 8x = y | Box around the 8 |
| `556d419e-a238-4489-90c5-69d1cbeee9ee` | 6 | 6.14 | 2003 Gr 8 | The stem-and-leaf plot shows the number of home runs… What is the mode? | Stem-and-leaf plot |
| `40b51adc-18ac-43ff-b6c1-31a718989e54` | 6 | 6.7 | 2010 Gr 8 | What is the surface area of a rectangular prism with the dimensions shown? | Labeled prism |
| `895897e4-6afc-4797-993d-f6b232c513f0` | 6 | 6.7 | 2010 Gr 7 | What is the area, in square inches, of this quadrilateral? | Labeled quadrilateral |
| `e8eb54a5-09ff-4ae0-8bc0-82a3c91370a8` | 7 | 7.3 | 2010 Gr 7 | Triangle ABC is similar to triangle PQR. Which proportion can be used to find n? | Labeled triangles |
| `0273d51c-648a-4e32-aa2a-f772eb4b92ed` | 7 | 7.4 | 2010 Gr 7 | This diagram shows a rectangular prism. What is the total surface area…? | Labeled prism |
| `2f0f6238-d5c0-417d-96c2-279c8cbf5784` | 7 | 7.4 | 2008 Gr 8 | What is the surface area of a cube with the measurements shown? | Labeled cube |
| `4dfd67bf-2f43-422b-a368-cc1df874a766` | 7 | 7.4 | 2004 Gr 8 | Which is closest to the volume of this circular cone? | Labeled cone |
| `ab869454-c026-4c7d-bc86-01afcf67c601` | 7 | 7.4 | 2009 Gr 8 | What is the surface area of the rectangular prism shown? | Labeled prism |
| `be3a2f26-e2b7-4ea1-baf4-cc0cbce4c220` | 7 | 7.8 | 2007 Gr 7 | Custom Skateboard Options… Which tree diagram shows all the possible combinations? | Tree diagrams F–J |
| `94ff085f-57f2-4a31-9ca8-31a55eb1ca44` | 7 | 7.9 | 2007 Gr 7 | What is the range of the data? | Data display |
| `d18776b4-595a-41fa-9966-3d8f861f9f77` | 7 | 7.9 | 2010 Gr 7 | This table shows ticket sales for the Taylor Middle School band concert… | Ticket-sales table |
| `37c69d3b-6e7c-43c2-a759-4b536476dd8c` | 8 | 8.11 | 2010 Gr 7 | This scatterplot shows the relationships between the heights of 10 pairs of mothers and daughters… | Scatterplot |
| `7aac49b3-633a-4ec2-a5bd-488b6d6cf468` | 8 | 8.11 | 2010 Gr 7 | Which scatterplot best displays a positive relationship among the data points? | Scatterplots F–J |
| `d39eaf11-33d3-4e29-a729-694243f7cb3e` | 8 | 8.12 | 2007 Gr 8 | Which scattergram contains data with a positive relationship? | Four scattergrams |
| `3adc06bc-c615-4cb6-a4cc-0cb518766d82` | 8 | 8.15 | 2008 Gr 8 | The following is a graph of a function of x. Which set best represents the domain…? | Function graph |
| `9aa31f77-87ee-4f64-a23a-813b12171f3a` | 8 | 8.5 | 2007 Gr 8 | Lines l and m intersect, forming the angles indicated in the drawing… | Numbered angles |
| `d5eafc25-7eab-4066-a769-eb5f4821e671` | 8 | 8.5 | 2008 Gr 8 | Lines l and m intersect so that the measure of ∠1 is 50°. What is the measure of ∠2? | Numbered angles |
| `674ac89b-d22f-46fe-823a-fedd20863a74` | 8 | 8.7 | 2004 Gr 8 | What value of x would make △ABC similar to △DEF? | Labeled triangles |
| `6e166406-69c8-492a-8aa7-8d97eef03367` | 8 | 8.7 | 2004 Gr 8 | This is a pair of similar triangles. Which of the following proportions is true…? | Labeled triangles |
| `00764b84-d504-4198-89c7-19b05bfabba7` | 8 | 8.9 | 2008 Gr 8 | Which names one of the legs of the triangle pictured? | Labeled right triangle |
| `0ed98bf9-5876-47b2-bddc-9a62774eea4b` | 8 | 8.9 | 2007 Gr 8 | Dale drew triangle DOG with the given measurements. What is the measure of DG? | Labeled right triangle |
| `c8c011b7-0fc7-44ca-b231-5db673d12c8b` | 8 | 8.9 | 2008 Gr 8 | A water slide is one side of a right triangle as shown. What is x…? | Labeled right triangle |
| `e5eb36b1-3bc1-4b1c-8080-a8ecb00e5f83` | 8 | 8.9 | 2008 Gr 8 | What is the measure of AX? | Labeled figure |

### Reading

| ID | Gr | SOL | Source test | Question (trimmed) | Missing |
|----|----|-----|-------------|--------------------|---------|
| `f53660ca-82d6-4d01-9fa9-f16a3a7c35fb` | 3 | 3.2 | 2005 Gr 3 | Look at this picture. Which word from the story begins with the same sound? | Picture prompt |
| `11baa618-f268-4799-b436-3d1cf71dc9c4` | 5 | 5.6 | 2010 Gr 5 | The photograph helps the reader understand information in paragraph — | Passage photograph |

## Related problems noticed

- Some questions are tagged with a grade different from the test they came from. For example, `40b51adc` comes from the 2010 Grade 8 test but is tagged grade 6 / SOL 6.7.
- The importer marked these questions `needs_image = false` even though the original items had figures. Any future import should flag text references to a figure.

## Undo

```sql
update questions set needs_image = false
where id in (
  '6285fb1a-f440-4047-b13e-9d17d2b2c0e8','c6b68456-ebaf-420b-96f1-1902b54ca718','b92b3b3d-4fb7-40ea-8688-eaf6cd62a107',
  'e26be17e-14c9-44f0-95c0-996ceefedf9e','2e3f5a31-8d57-4c88-8410-5314813cb0f7','e4acd558-e480-4eb7-82f2-5b22ffd534b2',
  '8738c32f-fcd1-458b-b98d-3c2463e864cb','d0bd6113-db04-476c-81f1-bfd5e45e4fd8','35681a40-350c-40ab-8d85-d22e83147eb3',
  '3b3662f2-230c-4168-ae49-59f6df8815e6','2508dfc2-ca33-4bf3-a994-58c91054b67d','797ba410-084c-4e6a-9aed-11c3298e49fa',
  'dcad9568-db16-4ce0-be62-9dafa72edb51','df1ee713-597e-40dd-8ad7-cd5de8d69619','4f35828d-3fff-4d6d-8bf6-a0b372efd6a6',
  '3cc94b54-4696-4528-b586-c44e52b91b5e','6af497ad-6dee-4c67-b0a8-48678d560c16','2b606500-a254-4d33-949a-ab7ac8d199b8',
  '854fa23e-0bc0-49b8-8d78-342fd728e380','bbdfaaeb-0345-41b5-b6a9-40c90a5e0ba1','35ba5898-e7e8-4bb5-bf0e-313a933c6949',
  'b2ec28fe-9611-4fb1-a788-75323000f9a3','65a95892-8b04-42e1-bbab-46608e7b06fd','bed21f72-b847-459b-b172-44e6335cfea9',
  'f3c5fcbf-6d3d-44bb-b7fe-1fe286fd496e','b17859ae-5e46-4872-82d3-f3ef95294f4d','952df64e-c07a-4f45-89a8-14b435dbdb4a',
  '2c7160de-be86-457f-aa4a-b766ec30196f','fcffb17d-8038-46d3-943d-75efee1fbb57','624aac88-ad82-4cb3-a359-e5ac91d060c5',
  '7538777e-a5f9-401d-ad84-513add8b28e6','48a5a1da-32d9-4233-8e33-9017fe1e7b55','b9392c24-f3aa-404a-a7dd-adbd011ba4cd',
  'd4c7ea08-d55a-4367-9c20-e9f72fd9a24f','0238ef69-61ed-4da6-9a53-29279c24efee','eb22ff25-627a-423f-a867-480d33d9f7ee',
  'a8b4cba1-dfec-499b-95cb-e8b5efc217c4','c8c93c0a-a754-4095-a976-f2ccc3502eac','556d419e-a238-4489-90c5-69d1cbeee9ee',
  '40b51adc-18ac-43ff-b6c1-31a718989e54','895897e4-6afc-4797-993d-f6b232c513f0','e8eb54a5-09ff-4ae0-8bc0-82a3c91370a8',
  '0273d51c-648a-4e32-aa2a-f772eb4b92ed','2f0f6238-d5c0-417d-96c2-279c8cbf5784','4dfd67bf-2f43-422b-a368-cc1df874a766',
  'ab869454-c026-4c7d-bc86-01afcf67c601','be3a2f26-e2b7-4ea1-baf4-cc0cbce4c220','94ff085f-57f2-4a31-9ca8-31a55eb1ca44',
  'd18776b4-595a-41fa-9966-3d8f861f9f77','37c69d3b-6e7c-43c2-a759-4b536476dd8c','7aac49b3-633a-4ec2-a5bd-488b6d6cf468',
  'd39eaf11-33d3-4e29-a729-694243f7cb3e','3adc06bc-c615-4cb6-a4cc-0cb518766d82','9aa31f77-87ee-4f64-a23a-813b12171f3a',
  'd5eafc25-7eab-4066-a769-eb5f4821e671','674ac89b-d22f-46fe-823a-fedd20863a74','6e166406-69c8-492a-8aa7-8d97eef03367',
  '00764b84-d504-4198-89c7-19b05bfabba7','0ed98bf9-5876-47b2-bddc-9a62774eea4b','c8c011b7-0fc7-44ca-b231-5db673d12c8b',
  'e5eb36b1-3bc1-4b1c-8080-a8ecb00e5f83','f53660ca-82d6-4d01-9fa9-f16a3a7c35fb','11baa618-f268-4799-b436-3d1cf71dc9c4'
);
```
