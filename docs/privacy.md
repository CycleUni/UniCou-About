# 隱私權聲明

> 最後更新日期：2026 年 12 月 3 日

UniCou（以下簡稱「本平台」）重視你的隱私。本聲明說明我們蒐集哪些資料、為何蒐集、如何使用與保護，以及你可以行使哪些權利。本聲明依中華民國《個人資料保護法》（以下簡稱「個資法」）及相關法規訂定。

使用本平台，即表示你已閱讀並瞭解本聲明。若你不同意，請停止使用本平台。

---

## English Summary

**UniCou** is a classroom interaction platform for universities in Taiwan (attendance, live questions, results and grade export), available on iOS, Android and the web. This page is the privacy policy of the UniCou app; the full Traditional Chinese policy follows below.

**Data we collect**
- *Account data*: email address, display name, student number (if your teacher's roster includes it), school, role, language and notification preferences, username, friends and personal timetable.
- *Google user data* (only if you choose "Sign in with Google", scopes `openid`, `email`, `profile`): Google account ID (`sub`), email address and whether Google verified it, and name. We do not access Gmail, Google Drive, contacts, calendar or any other Google data.
- *Apple user data* (only if you choose "Sign in with Apple"): Apple's user identifier and the email address Apple shares (which may be a private relay address).
- *Course data*: courses you join, answers, attendance records, uploaded images, assignments and grades.
- *Location* (only for GPS attendance): read once when you tap check-in; latitude, longitude and accuracy are deleted after 30 days.
- *Device data*: push notification tokens (native apps only), IP address, device and browser type.
- *Analytics* (web app only): Google Analytics and Microsoft Clarity, tied to your user ID only, never your email or name. No advertising signals.
- *Bot protection*: password sign-in is checked with Cloudflare Turnstile.
- *Error reports*: server errors are reported to Sentry by user ID only.

**How we use it**: to sign you in, run your courses (attendance, answers, grades, exports), send push notifications you can turn off, prevent abuse, and improve the service. Google user data is used only for sign-in and your account profile. It is never used for advertising, never sold, never sent to Google Analytics, and never used to train AI/ML models.

**How we share it**: we do not sell, rent or transfer personal data. Teachers and teaching assistants of a course see the course data of its students, except who answered an anonymous question, which nobody can see. Other users see only what your timetable visibility setting allows. We share data with the service providers needed to operate the service (Cloudflare, Google Firebase Cloud Messaging, Google Analytics, Microsoft Clarity, Sentry), where required by law, or with your consent.

**Retention and deletion**: data is kept while your account exists. Deleting your account in Account Settings clears your email, name, sign-in methods, friends and personal timetable and signs out every device; answers and attendance stay with the course, shown as "deleted user".

**Google API Services User Data Policy (Limited Use)**: UniCou's use and transfer of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

**Your rights**: under Taiwan's Personal Data Protection Act you may request access, copies, correction, deletion, or that we stop processing your data; we respond within 15 days.

**Contact**: [github.com/CycleUni](https://github.com/CycleUni)

---

## 一、資料控制者與聯絡方式

本平台由 **CycleUni 團隊**開發與營運。關於個人資料的任何問題或請求，請透過 [GitHub](https://github.com/CycleUni) 與我們聯繫。

---

## 二、我們蒐集的資料

### 2.1 帳號資料

- 電子郵件、顯示名稱、語言偏好、通知設定
- 學校、身分（學生、助教、教師）
- 學號：僅在教師匯入的名單包含學號時
- 使用者名稱、好友關係、個人課表與課表公開範圍（若你使用好友與課表功能）

### 2.2 第三方登入資料

| 登入方式 | 我們取得的資料 |
| --- | --- |
| **Google**（範圍 `openid`、`email`、`profile`） | Google 帳號識別碼（`sub`）、電子郵件及是否經 Google 驗證、姓名 |
| **Apple** | Apple 使用者識別碼、Apple 提供的電子郵件（可能是隱藏信箱轉寄地址） |
| **校園 SSO** | 校園帳號的電子郵件與密碼；密碼僅以雜湊形式保存，我們無法讀取原始密碼 |

我們**不會**存取你的 Gmail、Google 雲端硬碟、聯絡人、日曆或任何其他 Google／Apple 資料。

### 2.3 課程資料

你在課程中產生的資料：加入的課程、作答內容、上傳的圖片、點名紀錄、作業、成績與互評。

### 2.4 位置資料

**只有**教師開啟 GPS 點名時，App 會在你按下簽到的那一刻讀取一次位置（緯度、經度與精度），用來計算你與教室中心的距離。我們不在背景追蹤位置。位置資料於 **30 天**後自動刪除。

### 2.5 裝置與技術資料

- 推播通知權杖（僅限 iOS、Android App，用於傳送公告與題目開放通知）
- IP 位址、裝置與瀏覽器類型
- 網頁版的使用統計：Google Analytics 與 Microsoft Clarity，僅以使用者 ID 關聯，不傳送電子郵件或姓名，不啟用廣告訊號
- 錯誤回報：伺服器錯誤以使用者 ID 回報至 Sentry，不含電子郵件或姓名
- 人機驗證：以 Email 與密碼登入時經過 Cloudflare Turnstile，Cloudflare 可能為此處理你的 IP 位址與瀏覽器訊號

---

## 三、使用目的

1. 建立與識別你的帳號、提供登入
2. 提供課程功能：點名、即時作答、統計、成績與匯出
3. 傳送你可以自行關閉的推播通知
4. 維護安全、防止濫用與詐騙
5. 分析使用情形以改善服務

Google 使用者資料**僅**用於登入與帳號資料，不會用於廣告、不會出售、不會傳送給 Google Analytics，也不會用於訓練任何 AI 或機器學習模型。

---

## 四、誰看得到你的資料

| 對象 | 看得到什麼 |
| --- | --- |
| **課程教師與助教** | 該課程學生的姓名、學號、作答、點名紀錄（含 GPS 點名的位置與距離）、作業與成績 |
| **任何人** | **看不到**匿名題的作答者。教師、助教與平台管理者都沒有查詢匿名作答者的功能 |
| **好友與其他使用者** | 依你的「課表公開範圍」設定（只有自己／好友／公開）決定能否看你的課表 |
| **平台管理者** | 維運所需的帳號資料與稽核紀錄；管理者不自動擁有任何課程的權限 |

---

## 五、資料分享

我們**不販售、出租或轉讓**你的個人資料。僅在以下情況分享：

1. **服務供應商**：為營運本平台所必需，包括 Cloudflare（主機、資料庫、檔案儲存、人機驗證）、Google Firebase Cloud Messaging（推播）、Google Analytics 與 Microsoft Clarity（網頁版使用統計）、Sentry（錯誤監控）
2. **法律要求**：依法令或司法機關要求
3. **經你同意**

---

## 六、保存期間

| 資料 | 保存期間 |
| --- | --- |
| 帳號與課程資料 | 帳號存續期間 |
| GPS 簽到位置 | 30 天 |
| 匯出檔案 | 7 天 |
| 教師邀請但未登入的帳號 | 14 天後連同相關資料刪除 |
| 稽核紀錄 | 365 天 |

---

## 七、刪除帳號

你可以在「帳號設定」→「刪除帳號」隨時刪除帳號。刪除後：

- 你的電子郵件、姓名、登入方式、好友與自訂課表立即清除
- 所有裝置登出
- 課程中的作答與出缺席紀錄會保留給教師作為成績依據，但顯示為「已刪除的使用者」，不再與你的身分關聯

若你以 Google 登入，也可以到 [myaccount.google.com/permissions](https://myaccount.google.com/permissions) 撤銷 UniCou 的存取權。

---

## 八、資料安全

- 全站使用 HTTPS
- 密碼僅以雜湊形式保存
- 登入權杖短效並定期更換，偵測到重放時立即作廢
- 刪除帳號、登出所有裝置等敏感操作需要近期登入
- 以最小權限原則存取資料

---

## 九、你的權利

依個資法第 3 條，你可以就你的個人資料行使以下權利：

1. 查詢或請求閱覽
2. 請求製給複製本
3. 請求補充或更正
4. 請求停止蒐集、處理或利用
5. 請求刪除

請透過[聯絡方式](#一、資料控制者與聯絡方式)提出，我們會在 **15 日**內回覆。

---

## 十、未成年人

本平台供大專院校師生使用。未滿 18 歲者，應經法定代理人同意後使用。

---

## 十一、Google API 服務使用者資料政策

UniCou 使用及傳輸從 Google API 取得的資訊，將遵守 [Google API 服務使用者資料政策](https://developers.google.com/terms/api-services-user-data-policy)，包括「有限使用」（Limited Use）規定。

---

## 十二、本聲明的修訂

我們可能因法規或服務調整修訂本聲明。重大變更會在平台內公告。修訂後繼續使用本平台，視為你同意修訂後的內容。
