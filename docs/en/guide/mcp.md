# Connecting AI Apps (MCP)

You can let an AI app you already use, such as Claude or VS Code, read what you can see in UniCou, and ask it about assignments, class statistics or question drafts. The connection uses the open standard MCP (Model Context Protocol) with OAuth 2.1. The AI app never gets your password.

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
2. **Tick the permissions you want to give.** Those marked "Required" are always given. The others are usually **not ticked**, so tick them yourself if you need grades, the roster or drafts
3. Choose "Agree and continue". If you ticked any administrator permission, you sign in once more

To change the permissions later, or after your role changes (you become a TA, for example), remove the connection in the AI app and connect again.

---

## What students can do

| Permission | What it covers |
| --- | --- |
| **Courses, assignments and announcements** (required) | Your courses, timetable, assignment instructions, due dates and announcements |
| **Your grades and attendance** | Your own grades, assignment feedback, attendance, answer statistics and study plan. Grades your teacher has not released stay hidden |
| **Add exams to your study plan** | Adds exam dates to your own study plan |

You can ask, for example:

- "Which assignments are due this week? Sort them by due date."
- "My calculus midterm is next Wednesday at 9 a.m. Add it to my study plan."

**What it cannot do**: check in, answer questions, take exams or hand in assignments. The AI app never sees question or exam content either. You do all of that yourself in UniCou.

---

## What teachers and TAs can do

| Permission | What it covers |
| --- | --- |
| **Courses, questions and statistics** (required) | The courses you teach, your timetable, questions with their answers, assignments, announcements, class statistics and item analysis. No data about individual students |
| **Student roster, grades and answers** | Student names, student numbers, attendance, grades, answers, submissions and early warnings |
| **Create question and assignment drafts** | Drafts only. Students see nothing until you review and open them in UniCou |
| **Publish announcements** | Publishes in your name and notifies the whole class at once |

You can ask, for example:

- "Which questions in the last quiz did most students get wrong, and what might they be misunderstanding?"
- "Write five single-choice questions on chapter 3 and save them as a draft."
- "Who has been absent more often lately?"

**What it cannot do**: open or close questions and exams, create exams, take attendance, change grades, change the roster or delete anything. It reads only the courses where you are the teacher or a TA.

::: warning Student data
If you tick "Student roster, grades and answers", students' personal data is sent to the AI app you chose and handled under that app's policy. Check that your school allows this first, and tick it only when you need it.
:::

::: warning Announcements
An announcement notifies the whole class at once, and the notification cannot be taken back. Have the AI app show you the full text before you let it publish.
:::

---

## What administrators can do

Administrator permissions are **read-only**. Every change is made in the admin console. None of them is ticked for you, and without them the connection works like a teacher's or a student's. If your account is only an administrator, the first one is required.

| Permission | What it covers |
| --- | --- |
| **Statistics, schools and courses** | Usage statistics and the lists of schools and courses |
| **Users and teacher applications** | Search users and read their names and roles, without email addresses; read teacher applications, including the applicant's email address |
| **Audit log** | Who did what and when (platform administrators only) |

School administrators see only their own school, as in the admin console. If you tick any of these, you sign in once more when you connect, and the **whole connection**, including its student and teacher parts, ends after 8 hours at most.

---

## How long it lasts and how to end it

- A connection does not end while you use it; after **180 days** without use you connect again. One with administrator permissions lasts up to 8 hours
- **To stop using it**: remove the connection in the AI app
- **To end everything at once**: choose "Sign out of all devices" on the "Account" page in UniCou. Every AI app connection ends, and you also have to sign in again on your phone and computers
- After you change your password at CycleUni, most connections end within 1 hour. One with administrator permissions can last until its 8 hours are up, so choose "Sign out of all devices" to end it at once

Ending a connection does not take back what the AI app has already received. Delete the conversation or data in that app.

---

## Staying safe

- Announcements, answers and similar texts are written by other people and may contain text meant to mislead an AI. When the AI app wants to create or publish something, read it before you agree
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

**The AI app says it has no permission, or cannot find a feature**
That permission was not ticked. Remove the connection, connect again and tick what you need.

**"Too many attempts"**
Wait a minute and try again. This is more likely when a whole classroom connects at once from the same network.
