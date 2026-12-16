# Privacy Policy

> Last updated: December 16, 2026

UniCou (the "Platform") values your privacy. This policy explains what data we collect, why, how we use and protect it, and the rights you have. It follows Taiwan's Personal Data Protection Act (the "PDPA") and related regulations.

By using the Platform, you confirm that you have read and understood this policy. If you do not agree, please stop using the Platform.

This English version is provided for convenience. If it differs from the [Traditional Chinese version](/privacy), the Traditional Chinese version prevails.

---

## 1. Data controller and contact

The Platform is built and run by the **CycleUni team**. For any question or request about personal data, email [support@unicou.app](mailto:support@unicou.app) or contact us on [GitHub](https://github.com/CycleUni).

---

## 2. Data we collect

### 2.1 Account data

- Email address, display name, language preference, notification settings
- School and role (student, TA, teacher)
- Student number: only if your teacher's imported roster includes it
- Username, friends, personal timetable and who can see it (if you use friends and timetables)

### 2.2 Sign-in data

| Sign-in method | What we receive |
| --- | --- |
| **Google** (scopes `openid`, `email`, `profile`) | Google account ID (`sub`), email address and whether Google verified it, and name |
| **Apple** | Apple's user identifier and the email address Apple shares (which may be a private relay address) |
| **School SSO** | The school account's email and password; the password is stored only as a hash, and we cannot read the original |

We **do not** access your Gmail, Google Drive, contacts, calendar or any other Google or Apple data.

### 2.3 Course data

Data you create in courses: the courses you join, your answers, uploaded images, attendance records, assignments, grades and peer reviews.

### 2.4 Location data

**Only** when a teacher turns on GPS attendance does the app read your location (latitude, longitude and accuracy), once, at the moment you tap Check in, to work out your distance from the classroom centre. We never track your location in the background. Location data is deleted automatically after **30 days**.

### 2.5 Device and technical data

- Push notification tokens (iOS and Android apps only, for announcements and question notifications)
- IP address, device and browser type
- Web app usage analytics: Google Analytics and Microsoft Clarity, linked by user ID only, never your email or name, with advertising signals off
- Error reports: server errors are reported to Sentry by user ID only, without your email or name
- Bot protection: signing in with email and password goes through Cloudflare Turnstile, for which Cloudflare may process your IP address and browser signals
- Help centre fonts: on wide screens this help centre loads its fonts from Google Fonts, so Google may receive your IP address and browser type

### 2.6 Data you leave in other features

- **What you write**: text and attachments in course discussions, class Q&A, direct messages, feedback and friend requests
- **Passkeys** (if you turn them on): only the public key and the identifiers that go with it are stored; fingerprints and face scans are checked on your device and never sent to us
- **Exam answer monitoring** (only when the teacher turns it on for that exam): the device identifier and number of devices that opened the paper, and when and for how long you left the answer screen. It is kept after the exam for the teacher to review next to the exam statistics, and nothing is ever acted on automatically

---

## 3. How we use it

1. To create and identify your account and sign you in
2. To run course features: attendance, live answers, statistics, grades and exports
3. To send push notifications, which you can turn off
4. To keep the service secure and prevent abuse and fraud
5. To understand usage and improve the service

Google user data is used **only** for sign-in and your account profile. It is never used for advertising, never sold, never sent to Google Analytics, and never used to train any AI or machine learning model.

---

## 4. Who can see your data

| Who | What they can see |
| --- | --- |
| **Course teachers and TAs** | Their students' names, student numbers, answers, attendance (including location and distance for GPS attendance), assignments and grades |
| **Anyone** | **Cannot** see who gave an anonymous answer. Teachers, TAs and platform administrators have no way to look it up |
| **Friends and other users** | Your timetable, as your "Who can see my timetable" setting (Only me / Friends / Public) allows |
| **Platform administrators** | Account data and audit logs needed to run the service; administrators have no automatic access to any course |

---

## 5. Sharing

We **do not sell, rent or transfer** your personal data. We share it only:

1. **With service providers** needed to run the Platform: Cloudflare (hosting, database, file storage, bot protection), Google Firebase Cloud Messaging (push notifications), Google Analytics and Microsoft Clarity (web app analytics), Sentry (error monitoring), and Google Fonts (help centre fonts)
2. **When required by law** or by judicial authorities
3. **With your consent**

---

## 6. Retention

| Data | Kept for |
| --- | --- |
| Account and course data | As long as your account exists |
| GPS check-in location | 30 days |
| Export files | 7 days |
| Accounts invited by a teacher but never signed in | Deleted with related data after 14 days |
| Audit logs | 365 days |

---

## 7. Deleting your account

You can delete your account at any time under "Account" → "Delete account". After deletion:

- Your email, name, sign-in methods, friends and custom timetable are cleared immediately
- Every device is signed out
- Your answers and attendance in courses stay with the teacher as the basis for grades, but are shown as "Deleted user" and no longer linked to you

If you can't sign in, you can also ask by email; see [Delete Your Account](/en/delete-account).

If you signed in with Google, you can also revoke UniCou's access at [myaccount.google.com/permissions](https://myaccount.google.com/permissions).

---

## 8. Security

- HTTPS throughout
- Passwords stored only as hashes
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

Make a request through the [contact](#_1-data-controller-and-contact) above and we will reply within **15 days**.

---

## 10. Minors

The Platform is for university and college students and teachers. Users under 18 need the consent of a legal guardian.

---

## 11. Google API Services User Data Policy

UniCou's use and transfer of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

---

## 12. Changes to this policy

We may revise this policy for legal or service reasons. Significant changes will be announced in the Platform. Continuing to use the Platform after a revision means you accept the revised policy.
