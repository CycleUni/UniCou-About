# Exam Monitoring & Security

What each monitoring and security setting of an exam does, and what it cannot do. For opening and grading, see [Exams & Grading](/en/guide/teacher/exams).

::: warning These settings do not replace a proctor
They make cheating harder and leave a record to check afterwards, but they cannot guarantee that nobody cheated. Important exams still need proctoring on site.
:::

## Monitoring {#monitoring}

Off by default. When on, students see a notice before they start. The records are for your reference; nothing happens automatically.

| Platform | What is recorded |
| --- | --- |
| **Everywhere** | Leaving the paper, opening it on more than one device, the device type (platform and browser family only) and whether monitoring data is missing |
| **Web** | Also paste, copy and cut (never what) and the window losing focus |
| **Android and iOS apps** | Also split screen, and screenshots and screen recording where the system reports them |
| **Windows and macOS apps** | Also the window losing focus |

- Using UniCou's own camera, photo or file picker for an answer is recorded with its count and time and is not leaving
- Screenshots cannot be detected on the Web or in the desktop apps
- It cannot stop a second device or a photo of the screen

## Full screen on the Web {#fullscreen}

Off by default; Web only. While a student is not in full screen the questions are covered; the time runs and answers are kept. Leaving full screen and the time outside it are recorded.

If the browser has no full screen (such as Safari on iPhone) or does not enter it twice, the questions show as usual and this is recorded. It does not apply to the apps, Safe Exam Browser or Take a Test.

## Security levels {#levels}

| Level | What it does |
| --- | --- |
| **Off** | No limit on the browser or device students use |
| **Standard** | UniCou's own [monitoring](#monitoring), on the Web and in the apps; nothing to install |
| **Full** | Students must use Safe Exam Browser or Windows Take a Test. Requests without a matching key are blocked and recorded. Monitoring stays on, and aids such as spell check and text suggestions are disabled |
| **Strict** | In addition to Full, quitting, back and forward, and reload are disabled, cookies are cleared at each launch, and full screen is required. Safe Exam Browser only |

A technically able student may still forge a key, so Full and Strict make cheating harder rather than impossible.

## Security mechanisms {#methods}

### Safe Exam Browser (SEB) {#seb}

Students must open the exam in SEB and install it beforehand. The system checks the configuration key sent with each request; requests without it, or with a key that does not match, are blocked and recorded. Opening the exam with "Open in SEB" in UniCou signs students in.

The key is a fixed value the student's computer computes, so a capable student can forge it in an ordinary browser. SEB does not guarantee that the student is in SEB.

### Windows Take a Test {#take-a-test}

Students must open the exam in Take a Test, the lockdown app built into Windows; it is available on Windows only. The server cannot verify the lockdown state and relies on what the page reports, so this setting serves as a reminder and a record and is not enforced. Select Safe Exam Browser when server-side verification is required.

### Student's choice {#either}

Students may use either Safe Exam Browser or Windows Take a Test; passing either one is enough. This is only as strong as Take a Test, whose state is reported by the page and can be faked by an ordinary browser. The extra restrictions of the strict level apply to SEB only.

## Verification {#verification}

For most exams, use Config Key.

"Both must match" is for high-stakes exams. The settings file cannot sign students in, so they type an exam sign-in code in SEB (from another signed-in device, or taken from the exam page before opening SEB).

## Extra restrictions {#extra}

Neither of these has been fully tested with a real SEB yet: try the exam yourself first.

- **A short-lived value on every request**: stops fixed or long-replayed SEB headers (for example faked by a browser extension). The value is good for about a minute and can still be replayed within it
- **Allow only the addresses the exam needs**: by default every address on this site is allowed. With this on, only the exam page, sign-in, this site's API and the app's own files (plus the course announcements for an open-book exam) are allowed, along with the other sites you list. Take the exam yourself in SEB on Windows and macOS before relying on it
