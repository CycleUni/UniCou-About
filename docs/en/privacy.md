# Privacy Policy

> Last updated: December 24, 2026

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
| **Purposes** | (1) Account sign-in and identification; (2) school verification; (3) handling sanctions (locks, suspensions, bans) and appeals; (4) audit and security; (5) providing course features (attendance, live answers, grades and exports) |
| **Categories of personal data** | Email, name (display name), school, language preference, sanction records (whether your account is currently restricted, and the type and reason category), audit records (carrying your internal account id), course-related data (including a student number you or a teacher enters); the full list is in section 2 |
| **Period of use** | While the account exists, plus the retention periods in this policy. Audit records: 365 days; sanction-record retention is below. |
| **Area of use** | Data is held on systems of service providers such as Cloudflare, which may be located inside or outside the Republic of China (Taiwan) |
| **Recipients** | Course teachers and TAs (only their own course's students, see section 4), the CycleUni Account (which provides sign-in, school verification and sanction state; UniCou receives only the account's sanction or restriction state and basic profile data, and does **not** receive your student number or email through sanction-state sync; your student number and campus email are not provided to UniCou through standing sync or event notices), this Platform's staff, service providers, and authorities entitled by law |
| **Method of use** | Stored electronically in databases, and searched, compared and displayed within the purposes above |
| **Your rights and how to use them** | Under Article 3 of the PDPA you may ask to inquire about or review your data, ask for a copy, ask to add to or correct it, ask us to stop collecting, processing or using it, and ask to delete it. Email [support@unicou.app](mailto:support@unicou.app) (for requests about the CycleUni Account, support@cycleuni.com). We reply to access and copy requests within 15 days, and to correction, stop and deletion requests within 30 days. Where needed, each period may be extended by the same length, and we will tell you the reason in writing |
| **Effect of not providing data** | You may decline, but without the data needed to sign in, such as your email, we cannot create your UniCou account and you cannot sign in with a CycleUni Account; without data a course needs (for example what a teacher's attendance requires) you may be unable to use the matching course features |

**Retention of sanction records**: the full record of a sanction (lock, suspension, ban) is kept by the CycleUni Account; UniCou keeps your account's current restriction state, handled together with your account data on this Platform. In the CycleUni Account, while the account exists a sanction record is kept for 2 years after the sanction ends, and a permanent ban with no end date is reviewed by staff at least every 2 years; after the account is deleted, only the sanction skeleton (type, reason category, dates) is kept and is erased 1 year after the later of account deletion and the end of the sanction, and free text such as the note shown to you and the internal note is cleared at deletion. Purpose: handling appeals and judging repeated breaches.

The sanction and audit records we keep are **still personal data**, not anonymous data, even when they no longer carry your email and name, because they still carry your internal account id. This policy and the PDPA continue to apply to them.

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
- Traffic statistics in the web app and the help centre: Cloudflare Web Analytics, see section 5A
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

1. **With service providers** needed to run the Platform: Cloudflare (hosting, database, file storage, bot protection, traffic statistics in the web app and the help centre), Google Firebase Cloud Messaging (push notifications), Google Analytics and Microsoft Clarity (web app analytics), Sentry (error monitoring), and Google Fonts (help centre fonts)
2. **When required by law** or by judicial authorities
3. **With your consent**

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

You can delete your account at any time in the CycleUni account centre ("Sign-in & security" in UniCou links to it). UniCou, UniBooks and other products share the account, so your personal data in each of them is removed too. In UniCou, after deletion:

- Your email, name, sign-in methods, friends and custom timetable are cleared immediately
- Every device is signed out
- Your answers and attendance in courses stay with the teacher as the basis for grades, but are shown as "Deleted user" and no longer linked to you
- Courses you are the primary teacher of are archived; students can still see their grades

For the steps, and how to ask by email if you can't sign in, see [Delete Your Account](/en/delete-account).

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

Email [support@unicou.app](mailto:support@unicou.app) with your registered email so we can check your identity. We reply to access and copy requests within **15 days**, and to correction, stop-processing and deletion requests within **30 days**. Where needed, each period may be extended by the same length, and we will tell you the reason in writing.

---

## 10. Minors

The Platform is for university and college students and teachers. Users under 18 need the consent of a legal guardian.

---

## 11. Google API Services User Data Policy

UniCou's use and transfer of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

---

## 12. Changes to this policy

We may revise this policy for legal or service reasons. Significant changes will be announced in the Platform. Continuing to use the Platform after a revision means you accept the revised policy.
