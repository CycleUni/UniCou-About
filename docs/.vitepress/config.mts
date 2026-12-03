import { defineConfig } from 'vitepress'

// Served under the app's own origin, like UniBooks-About: a Workers Route
// sends <domain>/about* to this Worker (wrangler.jsonc). `base` prefixes every
// asset and link, and outDir puts the files under about/ so the Worker finds
// them at the same path.
//
// TODO: UniCou has no domain yet (api/wrangler.jsonc `routes` is empty).
// Replace APP_ORIGIN once it does; every link to the app goes through it.
const APP_ORIGIN = 'https://unicou.tw'
const SITE_ORIGIN = `${APP_ORIGIN}/about`

// This site is the help centre for the app, not the product. Its titles say
// so, its home page stays out of the index (see its frontmatter) and every
// page names the app's Organization as publisher, so a search for the brand
// lands on the app rather than here.
function pageUrl(relativePath: string): string {
  const path = relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  return `${SITE_ORIGIN}/${path}`
}

const guideItems = [
  { text: '新手上路', link: '/guide/getting-started' },
  { text: '加入課程', link: '/guide/courses' },
  { text: '點名簽到', link: '/guide/attendance' },
  { text: '課堂即時作答', link: '/guide/live' },
  { text: '課表與好友', link: '/guide/timetable' },
  { text: '教師開課', link: '/guide/teachers' }
]

const aboutItems = [
  { text: '關於我們', link: '/us' },
  { text: '團隊成員', link: '/team' },
  { text: '常見問題', link: '/faq' },
  { text: '服務條款', link: '/terms' },
  { text: '隱私權聲明', link: '/privacy' }
]

// The pages beside the guides sit at the top, so each one needs its own
// sidebar key.
const aboutSidebar = Object.fromEntries(
  ['us', 'team', 'faq', 'terms', 'privacy'].map((page) => [`/${page}`, [{ text: '關於', items: aboutItems }]])
)

export default defineConfig({
  lang: 'zh-TW',
  title: 'UniCou 說明中心',
  titleTemplate: ':title | UniCou 說明中心',
  description: 'UniCou 使用指南、常見問題、服務條款與隱私權聲明',
  cleanUrls: true,
  base: '/about/',
  outDir: '.vitepress/dist/about',

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/about/mark.svg' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/about/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/about/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#F7F5F0', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#181716', media: '(prefers-color-scheme: dark)' }],
    // Same families as the app (Noto Serif TC headings over Noto Sans TC),
    // only above 901px so phones keep their system fonts.
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@700&display=swap', media: '(min-width: 901px)' }]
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
    // The home page is noindex; listing it would contradict that.
    transformItems: (items) => items.filter((item) => item.url !== '')
  },

  transformHead({ pageData, title, description }) {
    const url = pageUrl(pageData.relativePath)
    const ldJson = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description,
      url,
      isPartOf: { '@type': 'WebSite', name: 'UniCou 說明中心', url: `${SITE_ORIGIN}/` },
      publisher: { '@type': 'Organization', '@id': `${APP_ORIGIN}/#organization`, name: 'UniCou', url: `${APP_ORIGIN}/` },
      about: { '@id': `${APP_ORIGIN}/#organization` }
    }
    return [
      ['link', { rel: 'canonical', href: url }],
      ['script', { type: 'application/ld+json' }, JSON.stringify(ldJson).replace(/</g, '\\u003c')]
    ]
  },

  themeConfig: {
    logo: { light: '/mark.svg', dark: '/mark-dark.svg', alt: '' },
    siteTitle: 'UniCou',

    nav: [
      { text: '首頁', link: '/' },
      { text: '使用指南', items: guideItems },
      { text: '關於', items: aboutItems },
      { text: '前往 UniCou', link: `${APP_ORIGIN}/`, target: '_self' }
    ],

    sidebar: {
      '/guide/': [{ text: '使用指南', items: guideItems }],
      ...aboutSidebar
    },

    outline: { level: [2, 3], label: '本頁內容' },
    docFooter: { prev: '上一頁', next: '下一頁' },

    search: {
      provider: 'local',
      options: {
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
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/CycleUni' }],

    footer: {
      message: '© 2026 CycleUni. All rights reserved.<br><a href="/about/privacy">隱私權聲明</a> · <a href="/about/terms">服務條款</a>'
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
})
