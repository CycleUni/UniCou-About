# Question Bank

The questions, exams and peer reviews you use in class are all created on the "**Questions**" tab. Write them ahead of time, keep them in the bank, and open them from the "Live" tab in class.

---

## The question bank

![Question bank: question list on the left, editor on the right](../../../guide/images/t24-question-bank.webp)

The list on the left shows each question's type, status (draft, saved, ended) and how many people answered; filter by **chapter** at the top. The editor is on the right.

The toolbar at the top:

| Button | What it does |
| --- | --- |
| **All chapters** | Show one chapter's questions |
| **Download** icon | Export the bank (QTI format) to use on other platforms |
| **Upload** icon | Import questions (Excel, CSV or QTI) |
| **New question** | Create a question |

---

## Writing a question

![Question editor: single choice](../../../guide/images/t20-question-editor.webp)

1. Tap "**New question**"
2. Choose the kind in the top row: **Question**, **Question set**, **Exam** or **Peer review**
3. For a single question, choose its type (see the table below)
4. Type the question. Maths and chemistry notation work, for example `\( x^2 \)`, `$$ \frac{a}{b} $$`, `\ce{H2O}`; you can add a question image
5. Type the options and tick the box next to an option to **mark it correct** (you can leave the key out, for a poll). Each option can have an image too
6. Further down, set how it's answered (see the next section) and pick a **chapter**
7. Tap "**Save**"; if you're not finished, tap "**Save draft**". Drafts don't appear in the "Live" tab's list of questions ready to open

### Question types

| Type | How students answer | Good for |
| --- | --- | --- |
| **Single choice** | Pick one; you can offer "Other" with their own text | Concept checks, class polls |
| **Multiple choice** | Pick several | "Which of these…" |
| **Open answer** | Type text | One-line reflections, open questions; results can show as a word cloud |
| **Image answer** | Take or upload a photo, with optional text | Handwritten working, drawings |
| **Hotspot** | Tap a spot on an image | Reading charts, maps, diagrams |
| **Numeric** | Type a number; variables can give each student different numbers | Calculations, without copied answers |
| **Ordering** | Drag steps into order | Processes and steps; results show the steps most often swapped |

A **question set** is several questions answered in one go (not scored, can be anonymous), handy for a short survey after class. For **exams**, see [Exams & grading](/en/guide/teacher/exams); for **peer review**, see [Peer review](/en/guide/teacher/peer).

### Answer settings

![Answer settings: misconceptions, Other, groups, anonymous](../../../guide/images/t21-question-options.webp)

| Setting | Notes |
| --- | --- |
| **Tag the misconception behind wrong options** | Note what a student choosing this answer probably misunderstood; the item quality check counts them. Only teachers and TAs see it |
| **Offer "Other"** | On single choice, students can pick "Other" and write their own (up to 200 characters). "Other" never counts as correct |
| **Answer as groups** | One answer per group, using the groups as they are when the question is opened; group members see the group's answer |
| **Anonymous answers** | Neither teachers nor TAs can see who answered; **once opened, it can't be made named again** |
| **Allow changing answers** | Students can submit again before it closes; the new answer replaces the old one |
| **Time limit** | The default countdown, which you can extend while students are answering |

### Numeric questions

In a numeric question, put variables in the text with `{{name}}`, for example "A product costs `{{c}}` dollars. To make a 40% gross margin, what should the price be?". Then set each variable's range, the answer formula (for example `c / 0.6`) and the tolerance. Each student gets different numbers, and their answer is checked against their own numbers.

### Hotspot questions

![Hotspot question: upload a positioning map, then mark the correct area on it](../../../guide/images/t23-question-hotspot.webp)

1. Choose "**Hotspot**", type the question and upload a picture with "**Question image**", for example a positioning map, a map, a chart or a diagram
2. **Tap the picture to add a correct area**: pick a **circle** or **rectangle** and a size (**Small / Medium / Large**), then tap the spot. You can add several areas; a tap inside any of them is correct. "**Remove the last one**" deletes the area you added last
3. Optionally set a **tolerance** (0%, 2% or 5% of the picture's width), so taps just outside an area still count

In class, a hotspot question can have no areas at all and work as a "where do you think it is?" poll. A hotspot question in an exam needs at least one area.

### Ordering questions

![Ordering question: enter the steps in the correct order](../../../guide/images/t24-question-ordering.webp)

Enter 4–6 steps **in the correct order**; students see the cards shuffled. If two or more neighbouring steps can go either way, mark them "**Interchangeable**" (one group only, and not all the steps).

Ordering questions are **for checking understanding in class and are never scored**, so they can't go in an exam. When answering ends, the console shows the neighbouring steps most often swapped and how often each step was put in the right place (see [Live class](/en/guide/teacher/live#hotspot-ordering-and-image-results)).

### Image questions

![Image question: students upload one picture, with an optional note](../../../guide/images/t25-question-image.webp)

Students answer with one picture and an optional note. It suits handwritten working, drawings or "take a photo of an example you saw". Image questions have no answer key; the answers appear as thumbnails in the console. Pictures are kept for one year. To keep them longer, choose "**Keep photos another year**" under "⋯" on the question, up to two years. Only the pictures are deleted then; text and scores stay.

---

## After saving

![After saving: Open for responses and Schedule opening](../../../guide/images/t22-question-saved.webp)

Once saved, the top of the editor shows:

- **Open for responses**: start answering now (in class you usually open questions from the "Live" tab; see [Live class](/en/guide/teacher/live))
- **Schedule opening**: set start and end times and the question opens and closes by itself, for preparation before class or practice afterwards

To let students answer again after a question has ended, tap "**Clear records**" in the live console and open it again.

---

## Importing questions

![Import questions: templates and file formats](../../../guide/images/t23-question-import.webp)

If you already have a question bank, importing is quicker than typing:

1. Tap the **Upload** icon above the bank to open "Import questions"
2. Download the **Excel template** or **CSV template** and fill in the columns: type (`single`, `multi`, `text`), question, option 1, option 2…, correct answer, allow Other, chapter, tags and so on
3. Tap "**Choose a file**" and upload it (`.xlsx`, `.csv`, or a QTI bank)
4. Each row is checked and previewed, and **nothing is imported unless every row is valid**; sending the same file again doesn't create duplicates

::: tip Import rules
- Up to 200 questions per file. Excel and CSV files can be up to 1 MB, QTI files up to 20 MB; save CSV files as UTF-8
- Chapters that don't exist yet are created
- The correct answer can be an option number (1, 2…) or a letter (A, B…). When the options are themselves numbers, use letters to avoid confusion
- Excel turns entries like `1/2` or `3-4` into dates. The template's columns are already set to text; in your own file, set the columns to "Text" first
- QTI 3.0, 2.x and 1.2 banks can bring in single choice, multiple choice, true/false, fill-in and short answer; other types are listed in the preview
:::

For every column and file type, see [File Formats for Importing Questions](/en/guide/teacher/question-import).

---

## Copying questions from another course

Under "**Settings**" → "**Copy questions from another course**", filter your other courses at the same school (archived ones included) by chapter or keyword and tick the questions to copy. Images and explanation files come along, and later edits or deletions in the original course don't affect the copies. Up to 100 questions at a time.
