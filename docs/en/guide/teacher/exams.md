# Exams & Grading

An exam is a scored activity with several questions answered in one go: quizzes in class, midterms and finals. This page goes in order from writing the exam, opening it and monitoring it, to grading, releasing results and correcting scores afterwards. For what students see, see [Exams, assignments & records](/en/guide/exams-homework).

---

## Creating an exam

1. On the "**Questions**" tab, tap "**New question**" and choose "**Exam**" in the top row
2. Add questions one by one. Each can be single choice, multiple choice, open answer, image answer, hotspot or numeric, with its own **points**
3. Further down, set the exam options (see the table)
4. Fill in the **title**, choose a **chapter**, and tap "**Save**"

An exam **must have a title**. Students see the title in their list before the exam opens, so don't put any of the questions in it.

![Exam settings: multiple-choice scoring, monitoring, draw groups, time limit and title](../../../guide/images/t71-exam-settings.webp)

| Setting | Notes |
| --- | --- |
| **Shuffle item order** | Each student sees the questions in a different order |
| **Shuffle option order** | Each student sees the options in a different order |
| **Multiple-choice scoring** | "All or nothing" or "Per option" (points in proportion to options judged right, never negative) |
| **Proctoring (anti-cheating)** | Off by default; see [Exam monitoring](#exam-monitoring) below |
| **Full screen on the Web** | Students enter full screen when they tap "Start", and leaving full screen is recorded. Safari on iPhone doesn't support full screen |
| **Draw groups** | Each student gets a random few questions from a group: different questions, same total. Questions in a group must carry the same points; this can't change once the exam opens |
| **Exam environment security** | Require Safe Exam Browser or a similar locked-down browser; see [Exam environment security](#exam-environment-security) below |
| **Allow changing answers** | Students can go back and change answers before submitting |
| **Time limit** | In minutes or seconds; the exam is submitted automatically when time runs out |

Scored exams are always **named** and answered **individually**.

::: tip Using draw groups
Say the bank has 10 concept questions and you want each student to get 3: tap "**Add draw group**", set how many to draw, then pick that draw group in each of the 10 questions. Give them all the same points so everyone's total is the same.
:::

---

## Opening the exam

Once the exam is ready, there are three ways to let students answer:

| Way | Where | Good for |
| --- | --- | --- |
| **Open for responses** | Top of the exam editor, or the list of questions ready to open on the "Live" tab | An exam in class, now |
| **Schedule opening** | Top of the exam editor | Opening by itself at a set time, such as an online quiz after class |
| **Individual time** | Top of the exam editor | Extra time or a make-up for particular students; see [Individual time](#individual-time-extensions-and-make-ups) below |

Once it's open, the "Live" tab shows the exam console:

![Exam in progress: countdown, number answered and controls](../../../guide/images/t72-exam-live-console.webp)

The top shows the exam's title, number of questions, **time left** and **how many have answered** (for example 28 / 31). The buttons:

| Button | What it does |
| --- | --- |
| **Stop** | End early; everyone's exam is submitted |
| **+30 s**, **+60 s** | Add time for the whole class |
| **Draw** | Pick a random student from the roster |
| **Projector** | Project progress and results; the arrow keys move between questions |
| **Reveal correct answer** | Students who've submitted see their score, which answers were right, and explanations |
| **Allow changing answers** | Let students go back and change answers for now |
| **Names on projector** | Show names on the projector |
| **Exam environment security** | View or change the locked-down browser settings |
| **Exam monitoring** | This row shows, live, how many have left the exam screen and how many suspicious events there are; open it for the class detail |

Below, switch between "All" and a single question to see how the class answered; the **answer list** is on the right.

---

## Exam monitoring

With exam monitoring on, students are told what's recorded before they start. UniCou records:

- How often and for how long students leave the exam screen (switching to another tab or app)
- The same exam open on **more than one device**
- The type of device (platform and browser only, for example Web · Linux · Chrome)
- Roughly how long is spent on each question and how often it is changed
- Copying and pasting, dropped text, printing and the use of several screens on the web, and split screen, screenshots and screen recording in the apps

Leaving the exam screen for **more than 5 seconds** counts as "Suspicious". **These records are for your information only. UniCou never submits an exam or takes off points automatically**; what to do about them is your call.

![Exam monitoring: summary cards and each student's status](../../../guide/images/t73-exam-monitor.webp)

The cards at the top show **Students, Not started, Opened the paper, Suspicious events and Submitted**. Below are two views:

- **Class**: each student's status, device type, times left, suspicious count and total time away. Sort by any column; tap "**Suspicious only**" to filter
- **Alerts**: every event in time order, for example "林語彤 opened the exam on a second device"

With exam monitoring on, by default the questions are also hidden while the window is not in use and the student number is shown as a watermark; printing on the web gives a blank page. For these settings, and how to lift them for one student, see [Exam Monitoring & Security](/en/guide/teacher/exam-security#cover). The Android app's exam screen can't be screenshotted or recorded, and the iOS app records screenshots and recordings.

---

## Exam environment security

For high-stakes exams you can require **Safe Exam Browser (SEB)** or **Windows Take a Test**. In the exam settings or the console, tap "**Exam environment security**" and choose a level:

| Level | Notes |
| --- | --- |
| **Off** | No limits on where students answer |
| **Standard** | UniCou's own exam monitoring, hidden questions and watermark, on the web and in the apps; students install nothing else |
| **Full** | Students must use Safe Exam Browser or Windows Take a Test; connections without a matching key are blocked and recorded |
| **Strict** | Full, plus no quitting, back, forward or reload, and full screen required. Safe Exam Browser only |

![Exam environment security: Full level with Safe Exam Browser](../../../guide/images/t77-exam-seb-settings.webp)

You can still adjust the details after choosing a level: the **mechanism** (Safe Exam Browser or Windows Take a Test), the **verification** (a configuration key by default, generated from your settings), **SEB features** such as letting students quit SEB or spell checking, and an uploaded configuration template. Blocked connections are listed under "**Blocked attempts**".

When students open the exam they see "**Open in SEB**", "**Download the settings file**", "**Get SEB**" and "**Get an exam sign-in code**". Opening from UniCou with "Open in SEB" signs them in, so they don't sign in again inside SEB. Phones and tablets can't open these exams; the screen asks students to use a Windows or Mac computer. See what students see in [Exams, assignments & records](/en/guide/exams-homework#exams-that-need-safe-exam-browser). It's worth having students try it once on their own computer before the exam.

::: warning These checks don't replace invigilation
They make cheating harder and leave a record, but they can't guarantee nobody cheats. High-stakes exams still need someone in the room.
:::

For what each level and option does and cannot do, see [Exam Monitoring & Security](/en/guide/teacher/exam-security).

---

## Individual time (extensions and make-ups)

Tap "**Individual time**" at the top of the exam → "**Add individual time**" to give particular students:

- **Extra time**: for example students with an exam accommodation
- **A make-up period**: set the start time and length (up to 180 minutes, within 60 days). Students are notified when their make-up starts

You can set several students at once. Individual times apply only to this round of the exam; after clearing the records you have to set them again.

**While any student's extension or make-up is still running, results can't be released**; UniCou lists who it's waiting for.

---

## Grading

Questions with a key, such as multiple choice and numeric, are **scored automatically**. Open-answer questions without a key are graded by hand. After the exam ends, tap "**Grading**" at the top of the exam editor.

![Exam editor after it ends: Grading, Exam statistics, Exam monitoring and more at the top](../../../guide/images/t70-exam-editor.webp)

Once the exam has ended, the questions are locked; only the title, chapter and misconception tags can change. To change the questions, copy the exam first.

There are two views, switched at the top:

### By item

<TryDemo path="/courses/01a28bda-6bdf-7366-b486-75cb911f5b38/activities/01a28bef-33bb-759e-929c-4b9f9fd7b804/grading?item=01a28bef-33bc-7099-9c65-c5adf0b14468">

![By item: the whole class's answers together](../../../guide/images/t74-exam-grading.webp)

</TryDemo>

The whole class's answers to one question in a column, ideal for open answers:

- Type a score next to each answer, or tap "**Set to full marks**"
- Progress shows at the top, for example "0 of 27 graded"
- "**Set answer key**": add a key and matching answers are graded automatically
- "**Grade similar answers together**": puts answers using similar words in one group so you can give them the same score. Grouping looks only at shared words, not meaning, so check each group yourself

When you're done, tap "**Save**" at the bottom right.

### By student

![By student: one student's whole exam](../../../guide/images/t74b-exam-grading-student.webp)

See one student's whole exam, moving between students with the arrows or the menu. Automatically scored questions are marked as such; for hand-graded ones you can type a score, or tap "**Auto**" to go back to the automatic score.

---

## Releasing results

When grading is done, tap "**Reveal correct answer**" in the console. Students then see their total, which answers were right and the key (plus explanations if any) in the "Exams" tab. Until then they only see "Submitted. Your score and explanations appear once the teacher reveals them".

---

## Exam statistics

On the exam editor, tap "**Exam statistics**":

![Exam statistics: mean, median, score distribution and each question](../../../guide/images/t75-exam-stats.webp)

- How many have submitted, how many are graded, still answering, and not submitted
- **Mean, median, highest, lowest, standard deviation**
- **Score distribution**: how many in each 10-point band
- **By item**: how many got each question right and its average score

The top right has refresh, projector and download. Below are three more tools:

### Item quality check

![Item quality check: questions that may need a second look](../../../guide/images/t76-exam-item-analysis.webp)

Each question is checked against how the class answered, for example "A wrong option is almost never chosen" (picked by under 5%, so it's effectively one option short; try something more tempting). It's a guide only, available once the exam has ended. **Misconceptions** you tagged on options are counted here too.

### Answers worth a look

Lists exams whose answer patterns are worth reviewing, for example:

- **Very little time taken**: far fewer seconds per question than the class median
- **Same position many times in a row**: the first option, question after question
- **Easier questions missed, harder ones right**

These are hints only. **They don't mean cheating and don't change any score**; the reason may be simple, such as rushing or revising only part of the material. Students never see this page.

### Score correction

If a question turns out to have the wrong key after the exam, correct it here:

| Correction | Effect |
| --- | --- |
| **Change the key** | Replace the correct option or answer and re-score |
| **Accept more** | Count other answers as correct as well |
| **Full credit** | Everyone who submitted and got this question gets full marks, blank answers included |

1. Choose the question and the kind of correction
2. Tap "**Preview**" to see whose scores would change (how many go up, how many go down). The preview writes nothing
3. Hand-given scores are kept by default; only the ones you tick switch to the corrected score
4. Write a **reason** (students whose scores change can see it)
5. Tap "**Apply correction**"

If results were already released, students whose scores change are notified and can see their score before and after. Files you downloaded earlier aren't updated; export again if you need to.

---

## Other buttons

After the exam ends, the top of the editor also has:

- **Open again**: open answering again. To run a whole new round, first "**Clear records**"; the exam goes back to ready to open, and the old records can still be seen on the review page
- **Review**: each round's distribution of scores and each student's answers, handy for going over it in class
- **Export results**, **Export scores**: download the answers in detail, or the scores
