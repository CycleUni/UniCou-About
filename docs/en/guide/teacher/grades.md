# Grades, Alerts & Exports

The course's "**Stats**" tab brings all the grade data together: attendance, answers, the course grade, learning alerts, class reports, and files for the school's systems.

---

## The Stats tab

![Stats tab: toolbar and grade summary](../../../guide/images/t93-stats.webp)

The toolbar at the top:

| Button | What it does |
| --- | --- |
| **Attendance summary** | Each student's on-time, late, absent and leave counts; see [Attendance](/en/guide/teacher/attendance#attendance-summary-and-export) |
| **Learning alerts** | Students who may need attention; see [Learning alerts](#learning-alerts) below |
| **Class report** | Each class's participation, correct rate and timeline; see [Class reports](#class-reports) below |
| **Most missed** | The questions the class gets wrong most |
| **Exports & downloads** | Export grades and attendance files; see [Exports](#exports) below |

And four tabs below:

| Tab | What's there |
| --- | --- |
| **Grade summary** | One row per student: on time, late, absent, leave, attendance rate, questions, answers, answer rate, correct answers, correct rate |
| **By student** | Each student's answer to each question |
| **By chapter** | Answers and correct answers per chapter, to see which chapter needs more work |
| **Course grade** | The course grade from the weights you set |

Attendance in the grade summary counts **finished attendance sessions** only.

---

## Course grade

![Course grade: weights at the top, each part and the course grade in the table](../../../guide/images/t93b-stats-weights.webp)

The top of the "Course grade" tab shows the current weights (for example "Attendance 40%, Answer rate 30%, Exam 30%"), and the table lists each student's score in each part and the weighted **course grade**. Each graded assignment has its own column, and assignments whose grades aren't released are marked as such.

### Weights

Tap "**Weights**":

1. Set each part's weight (whole numbers from 0 to 100, **adding up to 100%**):
   - **Attendance**: on time counts fully; set how much late and leave count, or make leave "Not counted"
   - **Answer rate**, **Correct rate**: how much of the class's questions a student answered and got right
   - **Exam**: exams that have ended and been revealed; not handing in counts as 0
   - **Assignments**: graded assignments count once their grades are released, and not handing in or not graded counts as 0; ungraded assignments count whether it was handed in
   - **Peer review**: scores from finished peer reviews
2. Choose whether it's "**Visible to students**" (off by default)
3. Save

How it's calculated:

> Course grade = Σ (weight × score in that part) ÷ sum of the weights of the parts that have data × 100

A part the course has no data for yet (no exams so far, say) is **left out**, and the other weights are scaled up, so early in the semester nobody gets a low grade just because there hasn't been an exam. When a part has data but a student has none (didn't hand in), it counts as 0.

With "Visible to students" on, students see their own course grade in the course, and can use "**What-if grade**" to type in hypothetical scores and see the weighted result (a what-if only; nothing changes).

---

## Learning alerts

Tap "**Learning alerts**" and UniCou lists students who may need some attention, based on attendance, answers, correct answers and hand-ins:

![Week 4 alert draft: each student's reasons and thresholds](../../../guide/images/t96-early-warning.webp)

This is a **draft**. **It notifies nobody and doesn't affect grades.** Each student is listed with their reasons, for example:

- Absence rate 25% (threshold 20%)
- Recent correct rate 20% (threshold 40%)
- Recent answer rate 0% (threshold 50%)

Open a reason to see which records it's based on. Early in the semester, when there are few records, the page suggests looking again after week 4.

You decide for each student:

| Button | Effect |
| --- | --- |
| **Confirm** | Include them on the sheet for their tutor |
| **Exclude** | Leave them off, for example when you already know the reason |
| **Confirm with a note** | Write a note for the tutor; it's printed on the sheet as you wrote it |

Switch between "**Pending**", "**Confirmed**" and "**Excluded**" at the top. If a new reason turns up after you've decided, it's flagged.

When you've finished, tap "**Download the tutor sheet (CSV)**". It holds only confirmed students: student ID, name, reasons, your note, the date confirmed and who confirmed it. **The download is logged; give it only to each student's own tutor.**

---

## Class reports

![Class report: one class's participation, correct rate and timeline](../../../guide/images/t97-class-report.webp)

Choose a "**Class session**" to see that class's:

- **Participation, correct rate** and class size
- **Timeline**: each question by the minute of class it was asked, with how many answered, the answer rate and correct rate
- **Top misconceptions**: how often the wrong options you tagged were chosen
- **Pre-test and post-test**: ask about the same idea before and after teaching it and see how the correct rate and normalised learning gain change (hidden when fewer than 5 students answered both)

When too few answered an anonymous question, its correct rate isn't shown, so nobody can work out who answered.

---

## Exports

Tap "**Exports & downloads**":

![Exports & downloads: choose type and format, then create the export](../../../guide/images/t95-exports.webp)

1. Choose the **export type**: **Grade summary**, **Course grade** or **Attendance**
2. Choose the **format**: **CSV** or **Excel (xlsx)**
3. Tap "**Create export**"; when it's ready it appears under "**Download history**" below. Tap the download icon to get it

Export files are **kept for 7 days**; export again after that. For one question's or exam's answers, use "Export results" on that question's page.

### School export format

School systems often want columns in a fixed order. "**School export format**" lets you set your own:

- Add, remove and reorder columns, and rename their headings
- Add a **fixed text column**, for example the same course code on every row
- Choose the **CSV encoding**: UTF-8 (with BOM, opens directly in Excel), UTF-8 (no BOM) or **Big5** (older school systems). Characters Big5 can't represent become "?", and you're warned which
- Choose whether to include a header row
- Save it for "Only me" or "The whole course staff"

Then tap "**Export with this format**".

### Filling the school gradebook

![Fill the school gradebook: upload the school's xlsx](../../../guide/images/t94-gradebook.webp)

If the school gives you an Excel gradebook, UniCou can fill the scores in for you:

1. Tap "**Fill the school gradebook**" → "**Choose an .xlsx file**"
2. Choose the **sheet** and the **header row**
3. Choose the **student number column**
4. Set the **scores to fill in** (a part of the course grade, an exam or an assignment) and **which column** each goes into; "**Add a column**" for more
5. Tap "**Check before filling**"
6. Read the check report, then "**Download the filled file**"

Scores are matched by student ID, and **every other column and all formatting are left as they were**. The check report lists anything that needs attention:

- Missing score (left blank), outside 0–100
- Duplicate student ID, a student ID not on the course roster, a course student missing from the file
- Withdrawn, auditing (left blank)
- A cell that holds a formula (not overwritten)

If grades or the roster change after the check, run the check again.
