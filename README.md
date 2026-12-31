# UniCou-About

UniCou 說明中心（VitePress）：使用指南、常見問題、服務條款與隱私權聲明。樣式沿用 App 的「Handout」設計：暖紙色底、墨色文字、1px 細線取代陰影、墨藍主色，色票取自 UniCou `app/lib/core/theme/tokens.dart`。

架構同 UniBooks-About：一個只有 Static Assets 的 Worker，建置到 `docs/.vitepress/dist/about/`，以 `/about/` 為 base，之後由 Workers Route 把 `unicou.app/about*` 導到這裡。

```bash
npm ci
npm run docs:dev      # 本機預覽
npm run docs:build    # 建置
npm run deploy        # 建置並 wrangler deploy
```

上線前：網域是 unicou.app（`docs/.vitepress/config.mts` 的 `APP_ORIGIN` 與 `docs/index.md` 首頁按鈕連結已指向它）；上線時在 `wrangler.jsonc` 加上 `routes`。

## App 內嵌的頁面

App 直接顯示下列頁面（網址加 `?embed`），改文字只要改這裡，不必更新 App。**檔名與標題後面的 `{#…}` 錨點不要改**，App 會連到它們；要改名時先更新 App，並在 `_redirects` 留下轉址。

| 頁面 | App 裡的位置 |
| --- | --- |
| `us`、`terms`、`privacy` | 帳號頁、登入頁 |
| `faq-teachers`、`faq-students` | 帳號頁的常見問題 |
| `student-data` | 課程設定的「不使用第三方 AI 模型」 |
| `guide/teacher/question-import` | 匯入題目的「格式說明」 |
| `guide/teacher/exam-security` | 考試設定與考試防護的「了解更多」 |

## PR 預覽

每個 PR 建置完成後，Cloudflare 會在 PR 留言貼出預覽網址 `https://<分支名>.about-preview.unicou.app`（分支名裡的 `/` 會變成 `-`），打開後會轉到 `/about/`。`about-preview.unicou.app` 在 `wrangler.jsonc` 設成只給預覽用，DNS 與憑證由 Cloudflare 建立。預覽網址是公開的，`_headers` 讓這些網址帶 `noindex`，不會進搜尋結果。改 `routes` 要合併到 `main` 並部署後才生效。

## 給 AI 工具讀的 Markdown

建置時 `docs/.vitepress/agent-md.mjs` 在每一頁旁邊產生同名的 `.md`（例如 `/about/guide/live.md`），並產生目錄 `/about/llms.txt`、`/about/en/llms.txt`（格式依 llmstxt.org）。內容直接從建置好的網頁轉換，不用另外維護；目錄的分組取自側邊欄。這個檔案和 HomePage 的 `scripts/agent-md.mjs` 是同一份，改了要一起改。
