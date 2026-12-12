# About Us

UniCou is a classroom interaction platform for **universities and colleges**: attendance, questions, live answers, results and grade export. Everything a lesson needs, from the first minute to the last, happens in one place.

## The problem we want to solve

In a fifty-minute lesson a teacher often switches between several tools: paper or one system for attendance, another for questions in class, and finally a spreadsheet that pulls every record together into grades. Students have the same problem: remembering where to check in and where to answer.

UniCou puts all of this back on one "handout". A teacher sets up the course and imports the roster once; from then on every lesson's attendance and answers build up on their own and export in one go at the end of term. A student opens the app and sees what today's class needs from them right now.

## Design principles

### 📄 A handout, not a dashboard

UniCou is built from paper, ink and fine rules: no shadows, no gradients. One ink blue marks the main actions, and brick red is kept for things happening right now, such as an answer countdown or an open check-in. During class, the most prominent thing on screen is always the one thing to do next.

### ⏱️ Server time decides

Whether a check-in is on time, or an answer is within the time limit, is decided by when the server receives it, never by the time on your phone. Every student plays by the same rules.

### 🕶️ Anonymous means anonymous

Teachers can make a question anonymous. Nobody can see who gave an anonymous answer: not the teacher, not the TAs and not the platform's administrators. Students see "Anonymous" clearly marked while answering.

### 📍 Location only for attendance

Only when a teacher turns on GPS attendance does the app read your location, once, at the moment you check in. Location records are deleted after 30 days. Being outside the area never rejects a check-in; it is flagged for the teacher to confirm, so GPS errors don't count against anyone.

### 📶 Nothing lost when the connection drops

Answers given in class are held on the live server first and written to the database when the question ends. If the connection drops briefly, the app reconnects and restores the screen on its own, and answers already sent are not lost.

## Who we are

UniCou is built and run by the **CycleUni team**, the team behind the second-hand textbook platform [UniBooks](https://unibooks.app/). We are university students with a computing background; we spend more time in classrooms than anyone, and know what a lesson looks like from both the student's and the teacher's side.

The app is built with **Flutter** (one codebase for iOS, Android and the web), the backend runs on **Cloudflare Workers**, and live classroom interaction runs on Durable Objects.

To see who is behind it, visit [The Team](/en/team).

## How a lesson runs

1. **Set up** — the teacher creates the course and imports the roster or hands out a join code
2. **Attendance** — open check-in and students tap Check in; add GPS when needed
3. **Ask** — play a prepared question, or start a quick question on the spot
4. **Answer** — questions reach students' phones instantly; the teacher watches votes and the list of who answered update live
5. **Review** — reveal the correct answer and project the class's answers
6. **Export** — after class, export attendance, activity results and the grade summary

## Contact us

- Email: [support@unicou.app](mailto:support@unicou.app)
- GitHub: [github.com/CycleUni](https://github.com/CycleUni)

If you have used UniCou in class, as a teacher or a student, we'd love to hear your ideas, criticism or encouragement.

---

*Last updated December 2026*
