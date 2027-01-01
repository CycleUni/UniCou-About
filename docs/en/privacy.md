# Privacy Policy

> Last updated: January 1, 2027

UniCou (the "Platform") values your privacy. This policy explains what data we collect, why, how we use and protect it, and the rights you have. It follows Taiwan's Personal Data Protection Act (the "PDPA") and related regulations.

By using the Platform, you confirm that you have read and understood this policy. If you do not agree, please stop using the Platform.

This English version is provided for convenience. If it differs from the [Traditional Chinese version](/privacy), the Traditional Chinese version prevails.

---

## 1. Data controller and contact

The Platform is built and run by the **CycleUni team**. For any question or request about personal data, email [support@unicou.app](mailto:support@unicou.app) or contact us on [GitHub](https://github.com/CycleUni).

---

## 1A. Notice Under Article 8 of the PDPA

Under Article 8 of the PDPA, we give you the following information when we collect your personal data. Details are in the other sections. The account data used to sign in (email, name, language preference, school verification and so on) is collected and kept by the CycleUni Account; see the [CycleUni Account Privacy Policy](https://cycleuni.com/about/en/privacy).

| Item | Content |
| --- | --- |
| **Collecting party** | The CycleUni team (who builds and runs UniCou) |
| **Purposes** | (1) Account sign-in and identification; (2) school verification; (3) handling sanctions (locks, suspensions, bans) and appeals; (4) audit and security; (5) providing course features (attendance, live answers, exams, assignments, discussions, grades, early warnings and exports); (6) usage statistics; (7) connecting AI apps when a user chooses to (see section 5B) |
| **Categories of personal data** | Email, name (display name), username, school, language preference, account restriction state (whether your account can currently be used), audit records (carrying your internal account id and IP address), course-related data (including a student number that you, a teacher or your school enters); the full list is in section 2 |
| **Period of use** | While the account exists, plus the retention periods in this policy. See section 6 for each kind of data; sanction-record retention is below. |
| **Area of use** | The database is hosted by Neon in a data centre outside the Republic of China (Taiwan); files and classes in progress are held by Cloudflare, inside or outside Taiwan. Section 5 lists the other service providers |
| **Recipients** | Course teachers and TAs (only their own course's students, see section 4), AI apps that you or your teachers connect (see section 5B), the CycleUni Account (which provides sign-in, school verification and sanction state; UniCou receives only the account's sanction or restriction state and basic profile data, and does **not** receive your student number or email through sanction-state sync; your student number and campus email are not provided to UniCou through standing sync or event notices), this Platform's staff, service providers, and authorities entitled by law |
| **Method of use** | Stored electronically in databases, and searched, compared and displayed within the purposes above |
| **Your rights and how to use them** | Under Article 3 of the PDPA you may ask to inquire about or review your data, ask for a copy, ask to add to or correct it, ask us to stop collecting, processing or using it, and ask to delete it. Email [support@unicou.app](mailto:support@unicou.app) (for requests about the CycleUni Account, support@cycleuni.com). We reply to access and copy requests within 15 days, and to correction, stop and deletion requests within 30 days. Where needed, each period may be extended by the same length, and we will tell you the reason in writing |
| **Effect of not providing data** | You may decline, but without the data needed to sign in, such as your email, we cannot create your UniCou account and you cannot sign in with a CycleUni Account; without data a course needs (for example what a teacher's attendance requires) you may be unable to use the matching course features |

**Retention of sanction records**: the full record of a sanction (lock, suspension, ban) is kept by the CycleUni Account; UniCou keeps only whether your account can currently be used, not the type or reason of a sanction, handled together with your account data on this Platform. In the CycleUni Account, while the account exists a sanction record is kept for 2 years after the sanction ends, and a permanent ban with no end date is reviewed by staff at least every 2 years; after the account is deleted, only the sanction skeleton (type, reason category, dates) is kept and is erased 1 year after the later of account deletion and the end of the sanction, and free text such as the note shown to you and the internal note is cleared at deletion. Purpose: handling appeals and judging repeated breaches.

The sanction and audit records we keep are **still personal data**, not anonymous data, even when they no longer carry your email and name, because they still carry your internal account id. This policy and the PDPA continue to apply to them.

---

## 2. Data we collect

### 2.1 Account data

- Email address, display name, username, picture, language preference, notification settings
- School and role (student, TA, teacher)
- Student number: entered by you, or taken from a roster your teacher imports or enrolment data your school provides
- Friends, personal timetable and who can see it (if you use friends and timetables)
- Which version of the terms and this policy you accepted, and when
- Teacher applications: the school you chose, the result and the reason if it was declined (if you apply)

### 2.2 Sign-in data

You sign in to UniCou with a CycleUni Account. Passwords, passkeys and the sign-in methods below are handled and kept by the CycleUni Account; see the [CycleUni Account Privacy Policy](https://cycleuni.com/about/en/privacy). When you sign in, UniCou receives from the CycleUni Account and stores your account id, email, display name, username, the address of your picture and who may see it, and language preference; when you sign in with a school account, also the school and your status there (for example student or staff).

| Sign-in method | What the CycleUni Account receives |
| --- | --- |
| **Email and password** | Email address and password; the password is stored only as a hash, and the original cannot be read |
| **Google** (scopes `openid`, `email`, `profile`) | Google account ID (`sub`), email address and whether Google verified it, name and profile picture |
| **Apple** | Apple's user identifier, the email address Apple shares (which may be a private relay address), and the name you share the first time |
| **School account** | School account identifier, email, name, school and status. You sign in on the school's own page, and we never receive your school password |
| **Passkey** | Only the public key and the identifiers that go with it; fingerprints and face scans are checked on your device and never sent to us |

We **do not** access your Gmail, Google Drive, contacts, calendar or any other Google or Apple data.

### 2.3 Course data

- **Data you create in courses**: the courses you join, groups, your answers, uploaded photos and files, attendance records, assignments, grades, peer reviews, and when you opened announcements and assignment feedback. Since December 23, 2026, we remove the place a photo was taken from JPEG photos as they are uploaded; other image formats and files are stored as sent
- **Data from teachers or schools**: when teachers import or add students, they provide each student's email address and possibly a name, student number and group; the email and name are passed to the CycleUni Account to create a pending account. Teachers can also keep a class list (student numbers, names and groups) to compare with students who join later, and it may include people who do not use UniCou yet. When a school connects its systems to UniCou, the school provides the enrolment data
- **Early warnings**: from absences, answer rate, correct rate, grades and overdue assignments, the system marks students who may need attention, for the course's teachers and TAs. Teachers can add a note and send the student one care message. A mark never changes a grade, and nothing is acted on automatically. Students do not see these marks on screen; you can ask us about yours as described in section 9
- **Guest answers**: when a teacher opens a question to people who are not signed in, we store the nickname you enter and your answers, and do not ask for an email address

### 2.4 Location and check-in data

**Only** when a teacher turns on GPS attendance does the app read your location (latitude, longitude and accuracy), once, at the moment you tap Check in, to work out your distance from the classroom centre. The classroom centre is where the teacher was when they created the GPS attendance. We never track your location in the background. The locations of students and teachers are deleted automatically **30 days** after the attendance session ends.

Each check-in also records a device identifier of this app or browser (generated at random, not a hardware serial number), to mark several people sharing one device. A device that reports a simulated location is marked too. Attendance results, device identifiers and marks such as "possibly off-site" are kept until the course is deleted. The system only marks; the teacher decides.

### 2.5 Device and technical data

- **Push notification tokens** (the apps, and browsers where you turn notifications on): for announcements, questions and exams that open, assignments and grades, study reminders, care messages from teachers and similar notifications. The text passes through Google and the push service of your device or browser (such as Apple), and the full text of a care message may appear on your lock screen
- **IP address, device and browser type**: for sign-in security, rate limiting and audit records
- **Server logs**: the function used, the result, the time and your user ID, held by Cloudflare
- **Daily active user statistics**: user ID, school and role, held by Cloudflare
- **Usage analytics in the web app and the mobile apps** (Google Analytics; the mobile apps use Google Analytics for Firebase): the pages viewed (IDs, course join codes and usernames in the address are replaced with placeholders), the names of actions such as signing in or answering, whether you are signed in and your role (student, teacher and so on). Google also collects on its own: in the web app, browser information and cookies; in the mobile apps, device and app information, an installation identifier generated at random, time spent, and the receipt and opening of push notifications (with the kind of notification, not its content). On Android, Google's code may read the Android ID. We never send your user ID, email or name, never read the advertising ID, never use this for personalized ads, and never record your screen
- **Traffic statistics in the web app and the help centre**: Cloudflare Web Analytics, see section 5A
- **Error reports**: server errors are reported to Sentry by user ID only, without your email or name
- **Data stored on your device**: sign-in credentials (cookies in the web app), the device identifier, answer drafts, answers not sent yet and some course content, to keep you signed in and to cope with a lost connection
- **Pictures**: your device loads an account picture directly from the host that keeps it, usually Google, or UniBooks for accounts brought over from UniBooks. When a picture is shown, that host receives the IP address and device or browser information of the person viewing it
- **Help centre fonts**: on wide screens this help centre loads its fonts from Google Fonts, so Google may receive your IP address and browser type

UniCou itself uses no bot protection; the CycleUni Account sign-in pages use Cloudflare Turnstile, see the [CycleUni Account Privacy Policy](https://cycleuni.com/about/en/privacy).

### 2.6 Data you leave in other features

- **What you write**: course discussions, class Q&A, messages to teachers, and your replies to assignment feedback
- **Question sets, review and study plan**: your own question sets (which can include pictures) and practice results, when a set was last used, review progress, exam dates and reminder time. You can share a question set by link: people who have the link and are signed in see the questions, the pictures and your display name, and can save a copy of their own. You can turn the link off at any time; copies already saved are not taken back
- **Calendar subscription** (if you turn it on): a calendar service that has the subscription address can read your timetable and, if you choose, assignment due dates. You can turn it off or reset the address at any time
- **Reports and blocks**: whom you blocked; whom or what you reported, the reason, your note and the reported content
- **Exam answer monitoring** (only when the teacher turns it on for that exam):
  - The device identifier and number of devices that opened the paper, and the type of device and browser
  - When and for how long you left the answer screen
  - The times and number of copy, cut, paste, dropped text, printing, leaving full screen, the window losing focus, split screen, screenshots and screen recording, and how long the window was out of focus, the paper was not in full screen, or a file or camera picker was open (what can be recorded depends on the device). Whether pasted or dropped text came from the same paper is compared on your device, and only the result is sent. What is on the clipboard, what you drop and what is on the screen are never recorded
  - Whether several screens are in use (only where the browser provides this); never what is on the other screens
  - Roughly how long you spend on each question and how often you change your answer
  - Whether monitoring data is missing, and for how long. In an exam that lets you change answers after handing in, recording continues while you can still change them, and is marked as after hand-in
  - When the exam requires Safe Exam Browser or a similar exam browser: how you entered, blocked attempts and browser information
  - That the teacher lifted the exam page's limits for you (such as hiding the questions), and when; the reason is not recorded

  It is kept for the teacher to review next to the exam statistics, and nothing is ever acted on automatically

---

## 3. How we use it

1. To create and identify your account and sign you in
2. To run course features: attendance, live answers, exams, assignments, discussions, statistics, grades, early warnings and exports
3. To send push notifications. You can turn most of them off in UniCou; care messages from teachers have no switch of their own and can be turned off in your device's notification settings
4. To keep the service secure and prevent abuse and fraud
5. To understand usage and improve the service
6. To connect AI apps when you or your teachers choose to (see section 5B)

UniCou's own code does not send data to any AI model service. Data goes to an AI app only when a user connects that app themselves.

Google user data is used **only** for sign-in and your account profile. It is never used for advertising, never sold, never sent to Google Analytics, and never used by us to train any AI or machine learning model. Your display name may come from your Google account; other users who connect an AI app may send that name, see section 5B.

---

## 4. Who can see your data

| Who | What they can see |
| --- | --- |
| **Course teachers and TAs** | Their students' names, email addresses, student numbers, answers, attendance (including location and distance for GPS attendance), assignments, grades, exam monitoring records, early warnings, discussions and messages to teachers. Teachers can export rosters and grades, and look after the files they download. When a teacher adds a student by email and that person already has an account, the teacher sees their display name |
| **Classmates in the same course** | Your name and what you write in discussions and groups; photos in answers your group shares. Teachers can choose to show the names of those who answered on the projector, and a random draw shows the name drawn. Classmates cannot see your email, student number or grades |
| **Who gave an anonymous answer** | **Nobody can see it.** Teachers, TAs and platform administrators have no way to look it up, and exports do not list it. Inside the database an answer still carries the account id, to prevent answering twice, so an anonymous answer is still personal data in our system |
| **Friends and other users** | Your timetable, as your "Who can see my timetable" setting (Only me / Friends / Public) allows. If you have a username, anyone who knows it can see your display name, even without signing in. Your picture is shown in friends lists and on your profile page, as your setting in the CycleUni account centre allows; when it is public, anyone who knows your username can see it, even without signing in. Class rosters and discussions do not show pictures |
| **AI apps** | The data that you, or your teachers, TAs or platform administrators, connect and tick, see section 5B |
| **Platform and school administrators** | Users' names, roles and schools, teacher applications (including the applicant's email), reported content and audit records; only administrators with the highest rights can choose to show email addresses in the user list, and that is recorded. School administrators see only their own school's data. Administrators have no automatic access to any course |

---

## 5. Sharing

We **do not sell, rent or transfer** your personal data. We share it only:

1. **With service providers** needed to run the Platform:
   - **Neon**: the database, which holds text data such as accounts, courses, answers, grades, attendance and audit records
   - **Cloudflare**: hosting, file storage, classes in progress, server logs and usage statistics, and traffic statistics in the web app and the help centre
   - **Google Firebase Cloud Messaging**: push notifications; on iOS they also pass through Apple's push service
   - **Google Analytics**: usage analytics in the web app and the mobile apps
   - **Sentry**: error monitoring
   - **Google Fonts**: help centre fonts
   - **CycleUni Account**: sign-in, invitations by teachers and account email. For the service providers it uses, see the [CycleUni Account Privacy Policy](https://cycleuni.com/about/en/privacy)
2. **When required by law** or by judicial authorities
3. **With AI apps that users connect**: see section 5B
4. **With your consent**

---

## 5A. Traffic statistics in the web app and the help centre (Cloudflare Web Analytics)

This section covers the UniCou web app (unicou.app opened in a browser, including courses, answering, attendance and so on) and the UniCou help centre (the pages whose address starts with `/about`, including this policy). When you read the terms, this policy or the guides inside the app, or in a sign-in or consent screen, what you see is also a help centre page. The screens of the mobile and desktop apps themselves, the admin console (`/admin`) and the demo (`/demo`) do not use Cloudflare Web Analytics.

We use **Cloudflare Web Analytics**, provided by Cloudflare, to count page views and measure how fast pages load, so that we know which pages are used and whether they open smoothly, and can improve the web app and the help centre.

| Item | Details |
| --- | --- |
| **What is collected** | The pages you view and when, the referring address, your country or region, your device type, browser and operating system, how fast the page loads and appears, your browser's memory use, and an ID generated each time a page loads. Cloudflare receives your IP address when this data is sent; according to Cloudflare, it discards the IP address at the nearest data centre and does not store it in its core databases or logs |
| **Page addresses** | Only the path of the address, without anything after `?` or `#`. The path may contain the ID of an item such as a course, a question or a user, or the username of the profile page you are viewing (for example `/@name`); it does not contain what you type, your answers or your grades |
| **Cookies** | Cloudflare Web Analytics does not use cookies, does not store data in your browser and does not read data stored there |
| **Link to your account** | We do not send your account, name or email address, and we do not link this data to your UniCou account, your CycleUni Account or your course data |
| **Processor** | Cloudflare, Inc. processes this data for us, and it may be stored outside Taiwan. For how Cloudflare handles it, see the [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/) and [Cloudflare's description of this measurement](https://developers.cloudflare.com/speed/observatory/rum-beacon/) |
| **Retention** | According to Cloudflare, full data is kept for 7 days and then reduced to a sample of about 10%; we can view data for the past 6 months |
| **How to opt out** | Block `static.cloudflareinsights.com` with a content blocker in your browser. The web app and the help centre still work if you do |

---

## 5B. AI apps that users connect themselves (MCP)

UniCou lets users connect their own account to an AI app of their choice (such as Claude or VS Code), to read or change data they have access to in UniCou. UniCou neither provides nor chooses an AI model; while nobody connects one, no data goes to any AI app. For how it works, see [Connect AI Apps (MCP)](/en/guide/mcp).

| Item | Details |
| --- | --- |
| **Who can connect** | Each person connects their own account and ticks each permission on a consent page. An AI app can never do more than that person can do in UniCou |
| **When you connect one** | It may receive your courses, timetable, assignments, grades, attendance, messages, question sets, settings and friends, depending on what you tick |
| **When your teacher or TA connects one** | If the teacher ticks it, the AI app **may receive your name, student number, attendance, grades, answers, submission records, early warnings, groups, a summary of exam monitoring, and what you write in discussions and in messages to teachers**. This covers only the courses that teacher teaches. Check-in locations and who gave an anonymous answer are never provided to an AI app |
| **When a friend or classmate connects one** | It may receive what they can already see in UniCou, such as the timetable you share with friends, and your name and posts in discussions |
| **When a platform administrator connects one** | It may receive users' names, roles and schools, teacher applications (including the applicant's email), reported content and audit records |
| **After it is sent** | The AI app handles the data under its own policy, possibly outside Taiwan, and UniCou can neither control it nor take it back. The consent page reminds teachers to check first that their school allows this |
| **What we record** | When it was connected, the name of the AI app, the permissions ticked and the IP address (audit records, 365 days); and the changes made through an AI app with the content before and after (which may include students' names and grades), kept for 30 days so they can be reviewed and undone. Changes in a course can be seen by that course's teachers and TAs |
| **How long a connection lasts** | It ends after 180 days without use; one with administrator permissions lasts at most 8 hours. "Sign out of all devices" in UniCou ends every connection at once |

UniCou currently has no setting that lets an individual student opt out. If you do not want a teacher to send your data to an AI app, please talk to the teacher or your school.

---

## 6. Retention

| Data | Kept for |
| --- | --- |
| Account data | As long as your account exists; after deletion, see section 7 |
| Course records (answers, grades, attendance, submission records, discussions, messages to teachers, early warnings) | No automatic expiry; kept until the teacher deletes the whole course. When a teacher deletes only one question, exam or assignment, the answers and grades of signed-in students are still kept until the course is deleted |
| Student numbers | Cleared from a course's roster 30 days after you leave the course, or 365 days after the course is archived; the number saved in your account settings is kept until you clear it or delete your account |
| Assignment files students hand in | 365 days after the due date (or after the assignment was created, if it has none); a teacher can extend this once, to at most 730 days. Grades and feedback are not affected |
| Photos in answers | 365 days after the activity ends; a teacher can extend this, to at most 730 days |
| GPS attendance locations (students and teachers) | 30 days after the attendance session ends |
| A student's own question sets and their pictures | When nobody has used a set for 365 days we notify you; if nobody uses it in the 30 days after the notice, the set is deleted, and its pictures are deleted in a later cleanup. Opening it once keeps it. This applies only to accounts whose role is student |
| Exam monitoring records | Until the exam or the course is deleted |
| Guest answers | Guests who never answered: 72 hours; those who answered: until the activity or the course is deleted |
| Class lists kept by a teacher | Deleted when the term ends, when the course is archived or deleted, or after 210 days; teachers can delete them at any time |
| Roster import previews | Valid for 1 hour, deleted 1 day after they expire |
| Results of school enrolment syncs (including the email of people who could not be placed) | 90 days |
| Export files | 7 days |
| Accounts invited by a teacher but never signed in | Deleted with related data after 90 days; extended automatically while the course is still taking attendance or opening questions |
| Records of changes made through AI apps, and earlier timetable versions you can restore | 30 days |
| Notifications in the notification centre | 180 days |
| Push notification tokens | Deleted after 60 days without an update, or when you delete your account |
| Teacher applications | 183 days after they are closed |
| Reports | 180 days after they are handled |
| Audit records | 365 days |
| Server logs | As long as Cloudflare keeps them, at most 7 days |
| Daily active user statistics | As long as Cloudflare keeps them, about 3 months |

Clean-up runs daily and handles large amounts in batches, so data may be deleted slightly later. Database restore backups have a period of their own, during which deleted data may still exist in a backup.

When a teacher deletes a whole course, the next clean-up permanently deletes all of its records and files. This cannot be undone.

---

## 7. Deleting your account

You can delete your account at any time in the CycleUni account centre ("Sign-in & security" in UniCou links to it). Deleting your CycleUni Account also removes your personal data in UniCou. UniBooks currently uses a separate account, which is not deleted with it; please delete that one in UniBooks. In UniCou, after deletion:

- Your email, name, username, picture, student number in every course, friends, custom timetable, question sets, study plan, notifications and push tokens are cleared immediately
- Every device is signed out
- Your answers, grades, attendance, submitted files, discussions and messages to teachers in courses stay with the teacher as the basis for grades, shown as "Deleted user". These records still carry your internal account id and are kept as section 6 says; a name you wrote yourself in an answer, message or file is not removed
- If a class list kept by a teacher, or an export file already made, contains your student number and name, it is deleted as section 6 says
- The record of the terms you accepted (version and time) and audit records are kept, carrying only your internal account id
- Courses you are the primary teacher of are archived; students can still see their grades
- What was already sent to an AI app is not deleted with your account; please delete it in that app

For the steps, and how to ask by email if you can't sign in, see [Delete Your Account](/en/delete-account).

If you signed in with Google, you can also revoke access at [myaccount.google.com/permissions](https://myaccount.google.com/permissions). UniCou signs you in with your CycleUni Account, so the name in the list may be CycleUni; for earlier sign-ins it may be UniCou.

---

## 8. Security

- HTTPS throughout
- Passwords kept by the CycleUni Account, only as hashes
- Uploaded files have no public address and open only through links that expire quickly
- Short-lived sign-in tokens that rotate regularly and are revoked at once if replay is detected
- Sensitive actions such as deleting your account or signing out of all devices require a recent sign-in
- Data accessed on a least-privilege basis

---

## 9. Your rights

Under Article 3 of the PDPA, you may:

1. Ask to access or review your personal data
2. Ask for a copy
3. Ask for it to be supplemented or corrected
4. Ask us to stop collecting, processing or using it
5. Ask for it to be deleted

You can download your personal data yourself on the "Account" page in UniCou, without writing to us. The file leaves out answers to anonymous questions, and grades and attendance your teacher has not made visible.

For other requests, email [support@unicou.app](mailto:support@unicou.app) with your registered email so we can check your identity. We reply to access and copy requests within **15 days**, and to correction, stop-processing and deletion requests within **30 days**. Where needed, each period may be extended by the same length, and we will tell you the reason in writing.

---

## 10. Minors

The Platform is for university and college students and teachers. Users under 18 need the consent of a legal guardian.

---

## 11. Google API Services User Data Policy

UniCou's use and transfer of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

---

## 12. Changes to this policy

We may revise this policy for legal or service reasons, and update the "Last updated" date at the top. For significant changes, we will ask you to read and accept the policy again the next time you use UniCou, and you need to accept it to continue. For other revisions, continuing to use the Platform after they are published means you accept the revised policy.
