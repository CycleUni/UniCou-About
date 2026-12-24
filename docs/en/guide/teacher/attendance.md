# Attendance

UniCou decides on time and late by the server's clock, and an **attendance code that changes every 10 seconds** makes it harder to check in for someone who isn't there. This page covers opening attendance, watching check-ins live, changing statuses, scheduled attendance and the attendance summary. For what students do, see [Attendance](/en/guide/attendance).

---

## Starting attendance

<TryDemo path="/courses/01a28bda-6bdf-7366-b486-75cb911f5b38/attendance">

![Start attendance: quick, on-time and late windows, code](../../../guide/images/t51-attendance-new.webp)

</TryDemo>

On the "**Attendance**" tab (or at the top right of the "Live" tab), tap "**Start attendance**":

1. Choose the method:

   | Method | Notes |
   | --- | --- |
   | **Quick** | Students tap "Check in" in time |
   | **GPS** | Centred on where you are when you start (100 m by default, 50–500 m); check-ins outside are marked "Possibly off-site" |
   | **Manual** | Students don't check in; you set each student's status yourself |

2. Set the **on-time window** and **late window** in minutes. For example, 3 minutes on time and 5 late: checking in within 3 minutes of the start is on time, within the next 5 is late, and after that is absent
3. **Record lateness**: when off, everyone who checks in is on time; there's only present and absent
4. **Require a code** (recommended): students must type the 6-digit code on the projector to check in. It changes every 10 seconds, so an old code passed to someone outside the room is useless
5. **Show on students' Home page**: when off, students only see this attendance inside the course
6. Tap "**Start**"

::: tip It remembers your settings
The method and windows you used last time are kept, so you don't have to set them again.
:::

---

## Projecting the code

![Projected attendance code: 6 digits and a QR code](../../../guide/images/t53-attendance-code-projector.webp)

Tap "**Project code**" to show the current code full screen, with a countdown bar (seconds until it changes) and a **QR code**. Students can type the digits or scan the QR code with their phone camera. Press **F** for full screen and **Esc** to leave.

---

## Watching check-ins live

![Attendance in progress: time left, counts per status and the class list](../../../guide/images/t54-attendance-live.webp)

While attendance is open, the console shows, live:

- The **time left** and when the **on-time** window ends
- How many are **On time**, **Late**, **Absent**, on **Leave** and **Possibly off-site**
- The whole class in seat order, with each student's status and check-in time

Everyone starts as "Absent" and becomes on time or late as they check in.

### Changing a status: late check-ins and leave

You can change any student's status by hand: on time, late, absent, or **Leave** with a reason (for example official or sick leave). Leave isn't counted as absent. You can still change statuses after attendance closes.

### Checking GPS

![GPS attendance: choose GPS and set the radius](../../../guide/images/t52-attendance-gps-new.webp)

When you start attendance, choose "**GPS**". The centre is where you are now; use the slider to set the **radius** (100 m by default, 50–500 m). Your browser or the app asks for permission to use your location first.

![Attendance record: students who may be off-site are highlighted with their distance](../../../guide/images/t55-attendance-gps-records.webp)

Students outside the radius are marked "**Possibly off-site**" with their distance, and those with poor accuracy "**Low accuracy**", but their check-in still counts. UniCou **never marks anyone absent on its own**; the decision is yours.

![GPS map review: the centre is your position, north is up](../../../guide/images/t56-attendance-gps-map.webp)

Tap "**GPS map review**" to see where each student checked in. The centre is where you were when attendance opened, north is up, and the blue circle is the radius. Green dots are inside, orange may be off-site and light blue have low accuracy; tap a dot or use the list below to see who it is, how far from the centre and how accurate. The map only shows relative positions, not streets.

Mark a student's location as **confirmed** once you've looked, or change their status directly. Check-in locations are deleted after 30 days.

### Ending attendance

![Confirming end of attendance](../../../guide/images/t56-attendance-close-confirm.webp)

Attendance ends by itself when time runs out; to end early, tap "**End attendance**". Anyone who hasn't checked in stays "Absent".

---

## Attendance records

![Past attendance sessions and one session's record](../../../guide/images/t57-attendance-record.webp)

The left side of the "Attendance" tab lists past sessions (date and time, method, number of records). Tap one to see each student's result on the right and change statuses. A session opened by mistake can be deleted.

---

## Attendance summary and export

![Attendance summary: on time, late, absent and leave for each student](../../../guide/images/t58-attendance-summary.webp)

Tap "**Attendance summary**" for one row per student with their on-time, late, absent and leave counts; tap a column heading to sort. Only finished sessions count.

"**Export CSV**" at the top right downloads every student's result for every session. For Excel, or attendance together with grades, see [Grades, alerts & exports](/en/guide/teacher/grades#exports).

---

## Scheduled attendance

![New scheduled attendance: dates, weekdays, time and rules](../../../guide/images/t60-attendance-schedule-new.webp)

For attendance at the same time every week, tap "**Scheduled attendance**" → "**New schedule**":

1. Choose the method (Quick or GPS; a GPS schedule needs the classroom's location set first)
2. Set the **start date**, **end date**, the weekdays to **repeat on** and the **opening time** (Taiwan time; times already past aren't created)
3. Set the on-time and late windows, whether a code is required, and whether it shows on students' Home page
4. **Open automatically on schedule**: off by default. Each session is set up when you create the schedule. With it off, you tap Start in class, and a session that's never started is cancelled once its whole window has passed; with it on, each session opens by itself at its time
5. Tap "**Create schedule**"

Deleting a schedule removes only sessions that haven't started; sessions with records are kept.
