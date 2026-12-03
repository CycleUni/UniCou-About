# Attendance

Once a teacher opens attendance, students tap "Check in" before it closes.

---

## Students: checking in

1. When the teacher opens attendance, a **Check in** entry appears on the home screen and the course page
2. Tap "Check in"
3. If this is GPS attendance, the app asks for location access; allow it and send
4. The screen shows "On time" or "Late" and you're done

::: warning Server time decides
Whether you're on time is decided by when the server receives your check-in, not by your phone's clock. Don't wait for the last second before the deadline.
:::

---

## Statuses

| Status | Meaning |
| --- | --- |
| **On time** | Checked in within the on-time window |
| **Late** | Checked in after the on-time window but within the late window |
| **Absent** | Not checked in when attendance closed. Everyone starts as absent when the session is created |
| **Leave** | Set by the teacher, with a leave type (for example, official leave); not counted as absent |

Teachers can change anyone's status at any time, for example to record a late check-in or a leave.

---

## GPS attendance

With GPS attendance on, the centre is the teacher's location when they open attendance, with a default radius of 100 m (adjustable from 50 to 500 m).

- **Read once**: the app reads your location only when you tap Check in, never in the background
- **Never rejected outright**: checking in outside the area still succeeds but is marked "Possibly off-site"; very poor accuracy is marked "Low accuracy". The teacher confirms both on a map or list
- **Kept 30 days**: location data attached to a check-in is deleted after 30 days
- **Location not allowed**: GPS attendance needs location access; without it you can't check in. Allow UniCou to use your location in your phone's settings

---

## Teachers: opening attendance

1. Open the course → "Attendance" → create a session
2. Choose the method (quick check-in or GPS) and set the on-time and late windows in minutes
3. Once open, watch the class check in live, and close it whenever you like
4. For attendance at fixed times, set up **scheduled attendance**: pick start and end dates, weekdays and a time, and UniCou creates and opens each session for you

The "Attendance summary" shows each student's on-time, late, absent and leave counts, and can be exported as CSV or Excel.
