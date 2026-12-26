# FAQ

Here are the questions we're asked most often. If yours isn't here, email [support@unicou.app](mailto:support@unicou.app) or contact us on [GitHub](https://github.com/CycleUni).

---

## General

### 1. What is UniCou?

UniCou is a classroom interaction platform for universities and colleges. Teachers use it to take attendance, ask questions, watch live answer statistics and export grades; students check in and answer on their phones and see their courses in a weekly timetable.

### 2. Does UniCou cost anything?

Not at the moment. It's free for teachers and students.

### 3. Which platforms does it run on?

Currently the web ([unicou.app](https://unicou.app/)), in the browser on a computer or phone, so you can check in on your phone and project from a computer. The iOS and Android apps are being prepared for release.

---

## Accounts and signing in

### 4. How do I sign up?

UniCou uses a CycleUni account. It's created the first time you sign in with Apple or Google; to use an email and password instead, tap "Create a CycleUni account" on the sign-in screen. Afterwards you can add other ways to sign in, such as a passkey, in the CycleUni account centre. See [Getting Started](/en/guide/getting-started).

### 5. What if I forget my password?

On the sign-in screen choose "Sign in with your CycleUni account", then "Forgot password", and enter the email you signed up with. We send you a reset link. If you sign in with Google or Apple, you don't need a CycleUni password; to reset a Google or Apple password, go to that service.

### 6. I signed in with the wrong email and can't see my course

Your teacher added you with one particular email. Sign out and sign in again with **the email on the roster**. To keep using the account you're in, ask your teacher to add you with this email instead, or ask for the join code and join yourself. There's currently no way to merge two accounts yourself.

### 7. Why am I sometimes asked to "confirm your identity"?

Deleting your account, signing out of all devices, deleting a course and similar actions require a sign-in within the last 15 minutes. If it's been longer, verify once more with your sign-in method and the action continues on its own.

### 8. Why am I asked to verify I'm human when signing in?

To stop automated password guessing, signing in, signing up or resetting a password by email goes through Cloudflare Turnstile. Most of the time it passes silently in the background; a checkbox appears only when it can't tell.

---

## Attendance

### 9. I'm in the classroom, so why does it say "Possibly off-site"?

GPS indoors is often off by tens of metres. UniCou never rejects your check-in for this; it only flags it for your teacher to confirm. If your teacher asks, just explain in person.

### 10. Does the app track my location?

No. Only for GPS attendance, and only once, at the moment you tap Check in. Location data is deleted automatically after 30 days.

### 11. Is check-in time taken from my phone?

No. It's always the time the server receives your check-in, so changing your phone's clock has no effect.

---

## Answering

### 12. Can I change my answer after sending it?

Only if the teacher turns on "Allow changing answers"; the new answer then replaces the old one. Otherwise each question takes one answer.

### 13. Are anonymous questions really anonymous?

Yes. Nobody can see who gave an anonymous answer: not the teacher, not the TAs and not the platform's administrators. There is no feature that looks up anonymous respondents.

### 14. What if my connection drops in class?

UniCou reconnects on its own and returns to the current question. Answers you've sent are already on the server and won't be lost; an answer you submit while offline is saved on your device and sent automatically once you're back online. If it arrives after answering has ended, it may not count.

---

## Teachers

### 15. How do I start teaching a course?

Go to "Account" → "Profile", tap "Become a teacher", choose your school and send it; you can then create courses. See the [Teacher guide](/en/guide/teachers#becoming-a-teacher).

### 16. Do my students need an account first?

No. Once you import the roster, students who sign in with the email on it join the course automatically. Importing a roster doesn't send any email, so let your students know. Invitations are valid for 90 days and are extended automatically while the course is in use.

### 17. Can I export to Excel?

Yes. The grade summary, attendance and activity results can all be exported as CSV or Excel (xlsx). Files are kept for 7 days.

---

## Account and data

### 18. How do I delete my account?

Delete it in the CycleUni account centre ("Sign-in & security" in UniCou links to it); your personal data in UniCou is removed with it. UniBooks currently uses a separate account, so please delete that one in UniBooks. In UniCou, your email, name, sign-in methods, friends and custom timetable are cleared, every device is signed out, and this can't be undone. Your answers and attendance stay with the course for the teacher, shown as "Deleted user". If you can't sign in, you can ask by email; see [Delete Your Account](/en/delete-account).

### 19. What is my data used for?

Only to run the service. We don't sell personal data or use it for advertising. See the [Privacy Policy](/en/privacy).
