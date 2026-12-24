# Roster & Groups

The quickest way to get students into a course is to **import the roster**: when students later sign in with their school email, they're already in the course, with no join code to type.

---

## Importing the class roster

On the "**Roster**" tab, tap "**…**" at the top right → "**Import roster**". There are two ways:

### Paste from the school system (most common)

![Paste the roster: student ID, name, group](../../../guide/images/t11-roster-paste.webp)

1. Switch to "**Paste**"
2. In **Email domain**, enter the domain of your school's student email (for example `stu.school.edu.tw`). When the roster has only student IDs, UniCou uses "studentID@domain" as the email
3. Copy the "**student ID or email, name, group (optional)**" columns from the school system or Excel and paste them into "Roster", one student per line
4. Tap "**Preview**"

### Upload a CSV file

![CSV import instructions](../../../guide/images/t10-roster-import-csv.webp)

Save the CSV as UTF-8 with column names in the first row: `name` (or `姓名`), `email`, `student_no` (or `學號`), plus an optional `group` (or `組別`) column to form groups as you import.

### Check the preview, then import

![Import preview: existing accounts, new accounts, groups](../../../guide/images/t12-roster-preview.webp)

The preview lists every student, with totals at the top:

| Label | Meaning |
| --- | --- |
| **New account** | This email has no UniCou account yet. A pending account is created, and the student claims it the first time they sign in with that email |
| **Existing account** | Already has an account and is added to the course directly |
| **Already in course** | Already a student here; not added twice |
| **Error** | Something's wrong with the line (for example an incomplete email); these lines aren't imported |
| **Groups** | When the roster has a group column, the groups to be created and their sizes |

When it looks right, tap "**Import N students**".

![Import finished](../../../guide/images/t13-roster-imported.webp)

::: tip Importing never removes anyone
Importing an updated roster only adds students. UniCou tells you how many current students aren't in the new list; remove them yourself if they've dropped.
:::

---

## The roster

![Student roster](../../../guide/images/t14-roster-list.webp)

The roster is in **seat** order, which the grade summary and attendance records follow too. Each row shows the seat number, name, student ID and email, with a button on the right to remove the student. You can search by name, student ID or email at the top.

The "**…**" menu also has:

- **Reorder seats**: drag or use the arrows; seat numbers are renumbered. Students who joined with the join code during add/drop go at the end
- **Add/drop reconciliation**: compare with the school's list, and **freeze the roster**. Once frozen, official students can't be added or removed; anyone joining with the join code afterwards becomes an **auditing** student (can answer, isn't graded)

### Adding one student

![Add a single student](../../../guide/images/t15-roster-add.webp)

To add someone during add/drop, tap "**Add student**" and enter their email; name and student ID are optional. Tick the auditing option and the student can answer but isn't counted in grades.

### Confirming student IDs

A student ID that a student typed when joining with the join code is marked "**Self-entered ID, not confirmed**"; one that clashes with the roster is marked "**ID conflict**". Tap the student to confirm, change or clear the ID. "Show ID conflicts only" at the top lists just the ones that need attention.

---

## Groups

![Groups and their members](../../../guide/images/t16-roster-groups.webp)

Switch to "**Groups**":

| Way | Notes |
| --- | --- |
| **Group on import** | Add a group column to the roster and the groups are created as you import |
| **Auto-group** | Enter a number of groups and students are assigned at random |
| **Add group** | Tick students to make a new group, or add them to an existing one |

Each group has buttons to manage members, rename it or break it up. Students without a group are listed under "Not in a group".

Groups are used for **group answers** (one answer per group), **drawing a group** and **peer review**. Students see their group and its members under "My group" at the top right of the course.

::: warning Changing groups after opening a question
Group answers use the groups as they were **when the question was opened**. Changing groups afterwards doesn't affect that question.
:::

---

## Teachers and TAs

![Teachers and TAs](../../../guide/images/t18-roster-staff.webp)

Switch to "**Teachers & TAs**" and tap "**Manage teachers and TAs**":

- **Co-teacher**: enter the email of their teacher account. Co-teachers have the same permissions as you, except deleting the course or removing other teachers
- **TA**: enter their email. TAs can manage the roster, attendance, questions, opening them, grading and exports

![Add a teacher or TA: choose TA or teacher, then enter an email and name](../../../guide/images/t19-roster-ta-add.webp)

On the Teachers & TAs page, tap "**Add teacher or TA**" at the top right, choose **TA** or **Teacher**, enter their email (the name is optional) and confirm.

![TA invitation created: the TA is listed, with a remove button](../../../guide/images/t19b-roster-ta-list.webp)

You can add someone who doesn't have a UniCou account yet: UniCou creates a **TA invitation**, and they join the course when they sign in with the same email. The invitation lasts **90 days** and can be renewed from the list before it runs out. To remove a TA, use the remove button on their row.

---

## Other ways to invite students

![Invite students: join code and invite link](../../../guide/images/t19-invite.webp)

"**Invite students**" at the top right gathers the join code, the invite link and "Add or import students". You can show the join code full screen in class.

::: info Limits
A course can have up to 1,000 students, and up to 20 teachers and TAs in all (including invitations not yet accepted).
:::
