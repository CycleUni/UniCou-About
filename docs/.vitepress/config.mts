import { defineConfig, type HeadConfig } from 'vitepress'
import { buildAgentMarkdown } from './agent-md.mjs'

// Served under the app's own origin, like UniBooks-About: a Workers Route
// sends <domain>/about* to this Worker (wrangler.jsonc). `base` prefixes every
// asset and link, and outDir puts the files under about/ so the Worker finds
// them at the same path.
//
// The domain is unicou.app; every link to the app goes through APP_ORIGIN.
const APP_ORIGIN = 'https://unicou.app'
const SITE_ORIGIN = `${APP_ORIGIN}/about`

// ?theme=light|dark is the app's own appearance: stored where VitePress keeps
// the reader's choice (its dark-mode check reads it in a build) and applied at
// once, since the dev server adds head scripts only after the theme has read
// the old value.
const EMBED_SCRIPT = `try {
  const query = new URLSearchParams(location.search)
  if (query.has('embed')) {
    document.documentElement.classList.add('embed')
    // A link to another page is a real navigation, not the router's in-page
    // swap, so the app sees it and opens it in a page (or browser) of its own.
    // In the web app's iframe it is posted to the app instead, which does the
    // same. Anchors within this page still scroll here. The router also listens on
    // window in capture and may run first (the dev server adds this script
    // late) and push the new path, so compare with the path this page loaded at.
    const here = location.pathname
    window.addEventListener('click', (e) => {
      const a = e.target instanceof Element && e.target.closest('a[href]')
      if (!a || e.button !== 0) return
      const to = new URL(a.href, location.href)
      if (to.origin === location.origin && to.pathname === here) return
      e.preventDefault()
      e.stopImmediatePropagation()
      // The router got there first and swapped this page: swap it back.
      if (location.pathname !== here) history.back()
      if (window.parent !== window) window.parent.postMessage({ type: 'uc-link', href: to.href }, '*')
      else location.href = to.href
    }, true)
    // The web app cannot read a framed page's title ("Page | Site"): send it.
    if (window.parent !== window) {
      window.addEventListener('load', () => {
        window.parent.postMessage({ type: 'uc-title', title: document.title.split(' | ')[0].trim() }, '*')
      })
    }
  }
  const theme = query.get('theme')
  if (theme === 'light' || theme === 'dark') {
    localStorage.setItem('vitepress-theme-appearance', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }
} catch {}`

// This site is the help centre for the app, not the product. Its titles say
// so, its home page stays out of the index (see its frontmatter) and every
// page names the app's Organization as publisher, so a search for the brand
// lands on the app rather than here.
function pageUrl(relativePath: string): string {
  const path = relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return `${SITE_ORIGIN}/${path}`
}

// For AI agents: this page in Markdown, and the index of them all (buildEnd below writes both).
function agentLinks(relativePath: string): HeadConfig[] {
  if (relativePath === '404.md') return []
  const index = relativePath.startsWith('en/') ? '/about/en/llms.txt' : '/about/llms.txt'
  return [
    ['link', { rel: 'alternate', type: 'text/markdown', href: `${SITE_ORIGIN}/${relativePath}` }],
    ['link', { rel: 'describedby', type: 'text/plain', href: index }]
  ]
}

const guideItems = [
  {
    text: '學生',
    items: [
      { text: '新手上路', link: '/guide/getting-started' },
      { text: '加入課程', link: '/guide/courses' },
      { text: '點名簽到', link: '/guide/attendance' },
      { text: '課堂即時作答', link: '/guide/live' },
      { text: '考試、作業與紀錄', link: '/guide/exams-homework' },
      { text: '課表與好友', link: '/guide/timetable' }
    ]
  },
  {
    text: '教師',
    items: [
      { text: '教師指南', link: '/guide/teachers' },
      { text: '建立課程', link: '/guide/teacher/course' },
      { text: '名單與分組', link: '/guide/teacher/roster' },
      { text: '題庫與出題', link: '/guide/teacher/questions' },
      { text: '匯入題目的檔案格式', link: '/guide/teacher/question-import' },
      { text: '上課互動', link: '/guide/teacher/live' },
      { text: '點名', link: '/guide/teacher/attendance' },
      { text: '考卷與批改', link: '/guide/teacher/exams' },
      { text: '作答監控與考試防護', link: '/guide/teacher/exam-security' },
      { text: '作業', link: '/guide/teacher/assignments' },
      { text: '同儕互評', link: '/guide/teacher/peer' },
      { text: '公告與討論', link: '/guide/teacher/communication' },
      { text: '成績、預警與匯出', link: '/guide/teacher/grades' }
    ]
  },
  {
    text: '進階',
    items: [{ text: '連接 AI 工具（MCP）', link: '/guide/mcp' }]
  }
]

const guideItemsEn = [
  {
    text: 'Students',
    items: [
      { text: 'Getting Started', link: '/en/guide/getting-started' },
      { text: 'Joining a Course', link: '/en/guide/courses' },
      { text: 'Attendance', link: '/en/guide/attendance' },
      { text: 'Live Questions', link: '/en/guide/live' },
      { text: 'Exams, Assignments & Records', link: '/en/guide/exams-homework' },
      { text: 'Timetable & Friends', link: '/en/guide/timetable' }
    ]
  },
  {
    text: 'Teachers',
    items: [
      { text: 'Teacher Guide', link: '/en/guide/teachers' },
      { text: 'Creating a Course', link: '/en/guide/teacher/course' },
      { text: 'Roster & Groups', link: '/en/guide/teacher/roster' },
      { text: 'Question Bank', link: '/en/guide/teacher/questions' },
      { text: 'Import File Formats', link: '/en/guide/teacher/question-import' },
      { text: 'Live Class', link: '/en/guide/teacher/live' },
      { text: 'Attendance', link: '/en/guide/teacher/attendance' },
      { text: 'Exams & Grading', link: '/en/guide/teacher/exams' },
      { text: 'Exam Monitoring & Security', link: '/en/guide/teacher/exam-security' },
      { text: 'Assignments', link: '/en/guide/teacher/assignments' },
      { text: 'Peer Review', link: '/en/guide/teacher/peer' },
      { text: 'Announcements & Discussions', link: '/en/guide/teacher/communication' },
      { text: 'Grades, Alerts & Exports', link: '/en/guide/teacher/grades' }
    ]
  },
  {
    text: 'Advanced',
    items: [{ text: 'Connecting AI Apps (MCP)', link: '/en/guide/mcp' }]
  }
]

const aboutItems = [
  { text: 'UniCou 介紹', link: '/welcome' },
  { text: '關於我們', link: '/us' },
  { text: '團隊成員', link: '/team' },
  { text: '常見問題', link: '/faq' },
  { text: '教師常見問題', link: '/faq-teachers' },
  { text: '學生常見問題', link: '/faq-students' },
  { text: '服務條款', link: '/terms' },
  { text: '隱私權聲明', link: '/privacy' },
  { text: '學生資料處理方式', link: '/student-data' },
  { text: '刪除帳號', link: '/delete-account' }
]

const aboutItemsEn = [
  { text: 'What UniCou Does', link: '/en/welcome' },
  { text: 'About Us', link: '/en/us' },
  { text: 'The Team', link: '/en/team' },
  { text: 'FAQ', link: '/en/faq' },
  { text: 'Teacher FAQ', link: '/en/faq-teachers' },
  { text: 'Student FAQ', link: '/en/faq-students' },
  { text: 'Terms of Service', link: '/en/terms' },
  { text: 'Privacy Policy', link: '/en/privacy' },
  { text: 'How Student Data Is Handled', link: '/en/student-data' },
  { text: 'Delete Your Account', link: '/en/delete-account' }
]

// The pages beside the guides sit at the top of each language, so each one
// needs its own sidebar key.
const aboutPages = ['welcome', 'us', 'team', 'faq', 'faq-teachers', 'faq-students', 'terms', 'privacy', 'student-data', 'delete-account']
function sidebarFor<T>(items: T, prefix: string): Record<string, T> {
  return Object.fromEntries(aboutPages.map((page) => [`${prefix}/${page}`, items]))
}

// The sidebar's groups, as the index for AI agents lists them.
const indexGroups = (groups: { text: string; items: { link: string }[] }[]) =>
  groups.map(({ text, items }) => ({ title: text, pages: items.map(({ link }) => link.replace(/^\/(en\/)?/, '')) }))

export default defineConfig({
  title: 'UniCou 說明中心',
  titleTemplate: ':title | UniCou 說明中心',
  description: 'UniCou 使用指南、常見問題、服務條款與隱私權聲明',
  cleanUrls: true,
  base: '/about/',
  outDir: '.vitepress/dist/about',
  // docs/public is copied as is; nothing in it is a page.
  srcExclude: ['public/**'],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/about/mark.svg' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/about/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/about/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#F7F5F0', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#181716', media: '(prefers-color-scheme: dark)' }],
    // Same families as the app (Noto Serif TC headings over Noto Sans TC),
    // only above 901px so phones keep their system fonts.
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@700&display=swap', media: '(min-width: 901px)' }],
    // Embed mode: the app opens a page with ?embed in its own web view, whose
    // title bar and back button stand in for the site's navigation and pager,
    // and which opens every link elsewhere, adding ?embed itself. Only the
    // address decides: the web app's iframe shares its sessionStorage with the
    // tab, so a remembered flag would take the navigation off the site opened
    // there later. It runs before first paint so the nav never flashes.
    ['script', {}, EMBED_SCRIPT]
  ],

  // The dev server answers /about (no trailing slash) with Vite's base-URL
  // 404; the Worker redirects it in production (auto-trailing-slash), so do
  // the same here.
  vite: {
    plugins: [
      {
        name: 'about-trailing-slash',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/about' || req.url?.startsWith('/about?')) {
              res.statusCode = 307
              res.setHeader('Location', req.url.replace('/about', '/about/'))
              res.end()
              return
            }
            next()
          })
        }
      }
    ]
  },

  sitemap: {
    hostname: `${SITE_ORIGIN}/`,
    // The home pages are noindex; listing them would contradict that.
    transformItems: (items) => items.filter((item) => item.url !== '' && item.url !== 'en/')
  },

  transformHead({ pageData, title, description }) {
    const url = pageUrl(pageData.relativePath)
    const ldJson = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url,
      isPartOf: {
        '@type': 'WebSite',
        name: pageData.relativePath.startsWith('en/') ? 'UniCou Help Center' : 'UniCou 說明中心',
        url: `${SITE_ORIGIN}/`
      },
      publisher: { '@type': 'Organization', '@id': `${APP_ORIGIN}/#organization`, name: 'UniCou', url: `${APP_ORIGIN}/` },
      about: { '@id': `${APP_ORIGIN}/#organization` }
    }
    return [
      ['link', { rel: 'canonical', href: url }],
      ...agentLinks(pageData.relativePath),
      ['script', { type: 'application/ld+json' }, JSON.stringify(ldJson).replace(/</g, '\\u003c')]
    ]
  },

  // After the pages are written: a .md beside every .html and an llms.txt per language, for AI agents (agent-md.mjs). A page
  // that is in no sidebar group is listed under 其他 / More. A page that cannot be turned into Markdown fails the build.
  buildEnd({ outDir }) {
    buildAgentMarkdown({
      dir: outDir,
      site: `${SITE_ORIGIN}/`,
      languages: [
        {
          prefix: '',
          lang: 'zh-Hant-TW',
          title: 'UniCou 說明中心',
          summary: 'UniCou 使用指南、常見問題、服務條款與隱私權聲明',
          notes: [`這份目錄給 AI 工具讀。每一頁都有 Markdown 版，文字與網頁相同；網址去掉結尾的 \`.md\` 就是網頁。English: [llms.txt](${SITE_ORIGIN}/en/llms.txt)`],
          home: '首頁',
          more: '其他',
          groups: indexGroups([...guideItems, { text: '關於', items: aboutItems }]),
          descriptions: { terms: 'UniCou 服務條款全文' },
          links: [{
            title: '相關網站',
            items: [
              { text: 'UniCou', href: 'https://unicou.app/', note: '平台本身' },
              { text: 'UniCou 示範版', href: 'https://unicou.app/demo/?lang=zh', note: '不用登入' },
              { text: 'CycleUni 官網', href: 'https://cycleuni.com/llms.txt', note: 'CycleUni 與所有產品的介紹' },
              { text: 'CycleUni 帳號', href: 'https://cycleuni.com/about/llms.txt', note: '帳號的服務條款與隱私權聲明' },
              { text: 'UniBooks 說明中心', href: 'https://unibooks.app/about/llms.txt', note: '二手教科書搜尋與媒合平台' }
            ]
          }]
        },
        {
          prefix: 'en/',
          lang: 'en',
          title: 'UniCou Help Center',
          summary: 'UniCou user guide, FAQ, terms of service and privacy policy',
          notes: [`This index is for AI tools. Every page has a Markdown version with the same words; leave off the \`.md\` at the end of the address for the web page. 繁體中文: [llms.txt](${SITE_ORIGIN}/llms.txt)`],
          home: 'Home',
          more: 'More',
          groups: indexGroups([...guideItemsEn, { text: 'About', items: aboutItemsEn }]),
          descriptions: { terms: 'The full UniCou terms of service' },
          links: [{
            title: 'Related sites',
            items: [
              { text: 'UniCou', href: 'https://unicou.app/', note: 'the platform itself' },
              { text: 'UniCou demo', href: 'https://unicou.app/demo/?lang=en', note: 'no sign-in needed' },
              { text: 'CycleUni', href: 'https://cycleuni.com/en/llms.txt', note: 'about CycleUni and all its products' },
              { text: 'CycleUni account', href: 'https://cycleuni.com/about/en/llms.txt', note: 'terms and privacy policy of the account' },
              { text: 'UniBooks help centre', href: 'https://unibooks.app/about/en/llms.txt', note: 'second-hand textbook search and matching' }
            ]
          }]
        }
      ]
    })
  },

  themeConfig: {
    // The mark and the drawn word in one picture, as in the app (UniCou site/shared/logo.svg).
    logo: { light: '/logo.svg', dark: '/logo-dark.svg', alt: 'UniCou' },
    siteTitle: false,
    socialLinks: [{ icon: 'github', link: 'https://github.com/CycleUni' }],
    outline: { level: [2, 3] },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜尋文件', buttonAriaLabel: '搜尋文件' },
              modal: {
                displayDetails: '顯示詳細列表',
                resetButtonTitle: '清除搜尋',
                backButtonTitle: '關閉搜尋',
                noResultsText: '無相關結果',
                footer: { selectText: '選擇', navigateText: '切換', closeText: '關閉' }
              }
            }
          }
        }
      }
    }
  },

  locales: {
    root: {
      label: '繁體中文',
      lang: 'zh-TW',
      themeConfig: {
        nav: [
          { text: '首頁', link: '/' },
          { text: '使用指南', items: guideItems },
          { text: '關於', items: aboutItems },
          { text: '前往 UniCou', link: `${APP_ORIGIN}/`, target: '_self' }
        ],

        sidebar: {
          '/guide/': guideItems,
          ...sidebarFor([{ text: '關於', items: aboutItems }], '')
        },

        outline: { level: [2, 3], label: '本頁內容' },
        docFooter: { prev: '上一頁', next: '下一頁' },

        footer: {
          message: '© 2026 CycleUni. All rights reserved.<br><a href="/about/privacy">隱私權聲明</a> · <a href="/about/terms">服務條款</a> · <a href="https://cycleuni.com/about/">CycleUni 帳號條款</a>'
        },

        notFound: {
          title: '找不到這一頁',
          quote: '這張講義可能已經收回，或網址打錯了。',
          linkLabel: '回到首頁',
          linkText: '回到說明中心首頁'
        },

        returnToTopLabel: '回到頂部',
        sidebarMenuLabel: '目錄',
        darkModeSwitchLabel: '外觀',
        lightModeSwitchTitle: '切換至亮色模式',
        darkModeSwitchTitle: '切換至暗色模式',
        langMenuLabel: '語言'
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'UniCou Help Center',
      titleTemplate: ':title | UniCou Help Center',
      description: 'UniCou user guide, FAQ, terms of service and privacy policy',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'User Guide', items: guideItemsEn },
          { text: 'About', items: aboutItemsEn },
          { text: 'Open UniCou', link: `${APP_ORIGIN}/`, target: '_self' }
        ],

        sidebar: {
          '/en/guide/': guideItemsEn,
          ...sidebarFor([{ text: 'About', items: aboutItemsEn }], '/en')
        },

        footer: {
          message: '© 2026 CycleUni. All rights reserved.<br><a href="/about/en/privacy">Privacy Policy</a> · <a href="/about/en/terms">Terms of Service</a> · <a href="https://cycleuni.com/about/en/">CycleUni Account terms</a>'
        },

        notFound: {
          title: 'Page not found',
          quote: 'This handout may have been collected, or the address is mistyped.',
          linkLabel: 'Go home',
          linkText: 'Back to the Help Center'
        }
      }
    }
  }
})
