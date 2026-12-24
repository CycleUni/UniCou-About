# Connecting AI Apps (MCP)

You can let an AI app you already use, such as Claude or VS Code, read and edit what you can see in UniCou, and ask it about assignments, your timetable, exam questions or grading. You tick each kind of access yourself. Changes are marked in the app, and most can be undone. The connection uses the open standard MCP (Model Context Protocol) with OAuth 2.1. The AI app never gets your password.

UniCou has no AI model of its own and does not send data to any AI service by itself. Data goes to an app only after you connect that app.

---

## The address

Everyone uses the same address:

```
https://unicou.app/mcp
```

After you sign in, UniCou lists the permissions your account can give, so you do not choose a role. In each course, your role in that course decides. If you are a TA in course A and a student in course B, one connection can do what a TA can in course A and only what a student can in course B.

---

## How to connect

### Claude (web and desktop)

1. In Claude, open "Settings" → "Connectors" and add a custom connector
2. Enter "UniCou" as the name and `https://unicou.app/mcp` as the address
3. Choose "Connect"; your browser asks you to sign in with your CycleUni account, then opens UniCou's consent page

On a school or company plan, an administrator of that plan may have to add it.

### Claude Code

Run this in a terminal:

```bash
claude mcp add --transport http unicou https://unicou.app/mcp
```

Then type `/mcp` in Claude Code, choose `unicou` and sign in.

### VS Code

Add this to `.vscode/mcp.json` in your project:

```json
{
  "servers": {
    "unicou": {
      "type": "http",
      "url": "https://unicou.app/mcp"
    }
  }
}
```

VS Code asks you to sign in when it starts the server.

### Other apps

The app must support remote MCP servers (Streamable HTTP) and identify itself with a web address (Client ID Metadata Documents, CIMD). Apps that only support dynamic client registration (DCR) cannot connect at the moment.

---

## The consent page

After you sign in, the consent page shows which app wants to connect, the account you signed in with, where you go afterwards, and what the app may do. It lists only permissions that fit your roles:

1. **Check the app's name and domain.** You can trust the name only if it says "domain confirmed". If you did not just start this connection yourself, choose "Cancel"
2. **Tick the permissions you want to give.** Those marked "Required" are always given. The others are usually **not ticked**, so tick them yourself if you need grades, the roster or any kind of editing
3. Choose "Agree and continue". If you ticked any administrator permission, you sign in once more

To change the permissions later, or after your role changes (you become a TA, for example), remove the connection in the AI app and connect again. The same goes for permissions UniCou adds: an app you connected earlier shows them only after you connect it again.

---

## What everyone can do

| Permission | What it covers |
| --- | --- |
| **Classes you added yourself** | Read, add, change and delete the classes you added to your timetable, and bring back those changed or deleted in the last 30 days |
| **Question sets, review and study plan** | Read and edit your own question sets, review progress, exam dates and reminders |
| **Settings and notifications** | Read your notifications and change settings such as language, who sees your timetable, notifications and class periods |
| **Friends and blocking** | Read your friends and the timetables they share, send or accept requests, remove friends, block and report people |

You can ask, for example:

- "Add a class to my timetable: Wednesday, periods 3 to 4, in the gym."
- "Turn this handout into 10 multiple-choice questions and save them to my question sets."

**What it cannot do**: change your password, sign-in methods or two-step verification, sign out devices, delete your account or export your personal data.

---

## What students can do

| Permission | What it covers |
| --- | --- |
| **Courses, assignments and announcements** (required) | Your courses, timetable, assignment instructions, due dates and announcements |
| **Your grades and attendance** | Your own grades, assignment feedback, attendance, answer statistics and study plan. Grades your teacher has not released stay hidden |
| **Add exams to your study plan** | Adds exam dates to your own study plan |
| **Assignments, courses and published questions** | Open and respond to assignment feedback, join or leave courses, and read published questions with your answers |
| **Discussions and messages** | Read and post in discussions and write to teachers in your name. Others see it at once |

You can ask, for example:

- "Which assignments are due this week? Sort them by due date."
- "My calculus midterm is next Wednesday at 9 a.m. Add it to my study plan."

**What it cannot do**: check in, answer questions in class, take exams, review classmates or hand in assignments. The AI app does not see questions or exams that are running or that your teacher has not published either. You do all of that yourself in UniCou.

---

## What teachers and TAs can do

| Permission | What it covers |
| --- | --- |
| **Courses, questions and statistics** (required) | The courses you teach, your timetable, questions with their answers, assignments, announcements, class statistics and item analysis. No data about individual students |
| **Student roster, grades and answers** | Student names, student numbers, attendance, grades, answers, submissions and early warnings |
| **Create question and assignment drafts** | Drafts only. Students see nothing until you review and open them in UniCou |
| **Edit questions, exams, assignments and courses** | Create exams and courses; change, delete and schedule questions, assignments and folders; publish assignments; and change, hide or archive courses |
| **Running a class and attendance** | Open and close questions and exams, reveal answers and exam grades, set individual exam times, take and schedule attendance, change attendance records, draw students, and run class feedback and the Q&A wall |
| **Change grades** | Grade, release assignment scores, correct answer keys, change how grades are computed and early warnings, and read answers and submissions |
| **Change the roster, groups and assistants** | Add or remove students, assistants and co-teachers, and change groups and the join code |
| **Discussions, messages and existing announcements** | Read discussions and messages from students, reply in your name, and edit or delete announcements and posts |
| **Publish announcements** | Publishes in your name and notifies the whole class at once |

You can ask, for example:

- "Which questions in the last quiz did most students get wrong, and what might they be misunderstanding?"
- "Write five single-choice questions on chapter 3 and save them as a draft."
- "Who has been absent more often lately?"
- "The answer to question 5 should be C. Work out first whose score would change."

**What it cannot do**: delete a whole course, upload or download files (including roster imports and grade exports) or take attendance by location, and it never sees the check-in code. What a TA may not do, such as adding a co-teacher, the AI app may not do for them either. It works only in the courses where you are the teacher or a TA.

::: warning Student data
If you tick a permission that includes student data (the consent page says it includes other people's personal data), that data is sent to the AI app you chose and handled under that app's policy. Check that your school allows this first, and tick it only when you need it.
:::

::: warning Actions that notify people
Publishing an announcement or assignment, opening an exam and releasing grades all notify the whole class at once, and a notification cannot be taken back. Have the AI app show you everything before you let it go ahead.
:::

---

## What administrators can do

None of these permissions is ticked for you, and without them the connection works like a teacher's or a student's. If your account is only an administrator, the first one is required.

| Permission | What it covers |
| --- | --- |
| **Statistics, schools and courses** | Usage statistics and the lists of schools and courses |
| **Users and teacher applications** | Search users and read their names and roles, without email addresses; read teacher applications, including the applicant's email address |
| **Audit log** | Who did what and when (platform administrators only) |
| **Manage users, courses and schools** | Decide teacher applications and reports, suspend users, and change courses, schools, class periods and the site notice |

School administrators see only their own school, as in the admin console. If you tick any of these, you sign in once more when you connect, and the **whole connection**, including its student and teacher parts, ends after 8 hours at most.

As in the admin console, most changes are possible only **within 15 minutes of signing in**. After that the AI app says you need to sign in again: connect it once more. Reading is not affected.

**What it cannot do**: appoint or change administrators, change anyone's role, or change settings that contain secrets, such as SSO and roster sources.

---

## What the AI app changed, and how to undo it

**Before it acts**: for anything that affects other people or cannot be undone, UniCou asks for your confirmation first. AI apps that support it show a question from UniCou, and nothing happens without a yes; a confirmation code filled in by the AI model does not count. The app shows the question and sends back the answer, so use an app you trust. Other apps have to list what they are about to do, and only a second call does it. Whether they stop to ask you is then up to the AI app, and a weaker model may confirm by itself. Keep the AI app's own "ask before running" setting on, and do not choose "always allow" for UniCou.

**Afterwards**: the page concerned shows a notice at the top saying it was changed through an AI app (MCP), with the time of the last change and the number of items. Open it to see each item before and after. There you can:

- **Undo** a change: confirm once more, and the earlier content comes back. This works for 30 days
- **Close the notice**: confirm once more, and it stays closed, on your other devices too. It returns only when an AI app changes something again

Every teacher and TA of a course sees the changes made in it and can undo them.

**What cannot be undone**: notifications, announcements and messages already sent, corrections of an answer key, and classroom actions such as opening, closing or resetting a question or exam. If an item was changed again in the meantime, it cannot be undone directly either, so that the later change is not lost.

When you restore a deleted activity, its answers and scores come back, but answers of guests and exam monitoring records are removed for good within hours of deletion.

---

## How long it lasts and how to end it

- A connection does not end while you use it; after **180 days** without use you connect again. One with administrator permissions lasts up to 8 hours
- **To stop using it**: remove the connection in the AI app
- **To end everything at once**: choose "Sign out of all devices" on the "Account" page in UniCou. Every AI app connection ends, and you also have to sign in again on your phone and computers
- After you change your password at CycleUni, most connections end within 1 hour. One with administrator permissions can last until its 8 hours are up, so choose "Sign out of all devices" to end it at once

Ending a connection does not take back what the AI app has already received. Delete the conversation or data in that app.

---

## Staying safe

- Announcements, answers and similar texts are written by other people and may contain text meant to mislead an AI. When the AI app wants to add, change or publish something, read it before you agree
- AI summaries can be wrong. For grades, attendance and due dates, go by what UniCou shows
- UniCou never asks for your password or a verification code in a chat

---

## Common problems

**The consent page does not show the permission I want**
It lists only what the account you signed in with can use. Check that you signed in with the right account.

**"You signed in with another account"**
Administrator permissions ask you to sign in a second time. Use the same account both times.

**"Accept the UniCou terms first"**
Sign in to [UniCou](https://unicou.app/), accept the terms, then connect again from the AI app.

**The AI app warns about too many tools, or gets slow**
Some AI apps can use only so many tools at once (128 in VS Code, for example). Connect again and tick only the permissions you need.

**The AI app says it has no permission, or cannot find a feature**
That permission was not ticked. Remove the connection, connect again and tick what you need. An app you connected before a feature came out also has to be connected again.

**"Too many attempts"**
Wait a minute and try again. This is more likely when a whole classroom connects at once from the same network.
