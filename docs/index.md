---
layout: home
titleTemplate: false
# Help-centre home: kept out of the index so a search for the brand finds
# the app. Crawlers still follow its links, and people (and Google's OAuth
# review, which uses this page as the app home page) can still open it.
head:
  - - meta
    - name: robots
      content: noindex, follow

hero:
  name: "UniCou"
  text: "課堂互動，收進一張講義"
  tagline: "點名、出題、即時作答、看結果、匯出成績，一堂課需要的都在這裡"
  image:
    light: /app-icon.svg
    dark: /app-icon-dark.svg
    alt: UniCou
  actions:
    - theme: brand
      text: 前往 UniCou
      link: https://unicou.app/
    - theme: alt
      text: 新手上路
      link: /guide/getting-started
    - theme: alt
      text: 常見問題
      link: /faq

features:
  - icon: 📍
    title: 點名簽到
    details: 學生按「簽到」就完成點名，準時與遲到依伺服器時間自動判定；需要時開啟 GPS 點名，疑似場外由教師確認。
    link: /guide/attendance
  - icon: ✋
    title: 課堂即時作答
    details: 教師開放題目，學生手機立刻出現，不必重新整理。單選、多選、問答與快問快答，票數圖表即時更新。
    link: /guide/live
  - icon: 📽️
    title: 投影模式
    details: 結果頁一鍵全螢幕，黑底白字、字級放大，教室後排也看得清楚。記名與匿名由每一題決定。
    link: /guide/live
  - icon: 📊
    title: 成績統計與匯出
    details: 出缺席、作答結果與成績總表匯出為 CSV 或 Excel，名單順序與你的修課名單一致。
    link: /guide/teacher/grades
  - icon: 🗓️
    title: 課表與好友
    details: 加入的課程自動排進週課表。以個人連結或好友條碼加好友，依隱私設定互看課表。
    link: /guide/timetable
  - icon: 🔐
    title: CycleUni 帳號登入
    details: 用 Apple、Google、Email 與密碼或通行密鑰登入，和 UniBooks 共用同一個 CycleUni 帳號；敏感操作前會再確認一次身分。
    link: /guide/getting-started
---

## UniCou 是什麼

UniCou 是給**大專院校課堂**使用的互動教學平台，目前提供網頁版，iOS 與 Android App 準備上架中。本站是 UniCou 的說明中心；平台本身請前往 **[UniCou](https://unicou.app/)**。

- **用途**：教師在課堂上點名、出題、即時看全班作答與統計，課後匯出出缺席與成績；學生用手機簽到、作答、查看正確答案與自己的紀錄。
- **帳號**：使用 CycleUni 帳號，可以用 Apple、Google、Email 與密碼或通行密鑰登入。教師匯入名單時，學生用名單上的 Email 登入就會自動進入課程。
- **Google 登入**：若你選擇以 Google 登入，UniCou 僅取得你的 Google 帳號識別碼、電子郵件與姓名，用來建立並識別你的帳號，不會存取任何其他 Google 資料。詳見[隱私權聲明](/privacy)。

[隱私權聲明](/privacy) ｜ [服務條款](/terms) ｜ [GitHub](https://github.com/CycleUni)
