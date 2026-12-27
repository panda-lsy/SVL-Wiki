import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'SVL Wiki',
  description: '星露谷物语启动器使用手册',
  cleanUrls: true,
  router: { prefetchLinks: false },
  rewrites: { 'README.md': 'index.md' },
  srcExclude: [
    '_Sidebar.md',
    'SUMMARY.md',
    'node_modules/**',
    'scripts/**',
    'CLOUDFLARE_DEPLOYMENT.md',
    'docs/archive/**'
  ],
  head: [
    ['link', { rel: 'icon', href: '/icon.png', type: 'image/png' }],
    ['meta', { name: 'theme-color', content: '#f6f3e8', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#12100e', media: '(prefers-color-scheme: dark)' }]
  ],
  themeConfig: {
    logo: '/icon.png',
    siteTitle: 'SVL Wiki',
    nav: [
      { text: 'SVL 官网', link: 'https://svl.qzz.io/' },
      { text: '下载中心', link: 'https://svl.qzz.io/download/' },
      { text: 'Android', link: 'https://svl.qzz.io/android/' },
      { text: '社区', link: 'https://svl.qzz.io/community/' }
    ],
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一页', next: '下一页' },
    darkModeSwitchLabel: '外观主题',
    lightModeSwitchTitle: '切换到日间模式',
    darkModeSwitchTitle: '切换到夜间模式',
    sidebarMenuLabel: '文档目录',
    returnToTopLabel: '返回顶部',
    footer: {
      message: 'SVL · 星露谷物语启动器',
      copyright: '由社区共同维护 · Apache License 2.0'
    },
    sidebar: [
      {
        text: '快速开始',
        items: [
          { text: '首页', link: '/' },
          { text: '安装指南', link: '/docs/tutorials/Installation' },
          { text: '初次使用', link: '/docs/tutorials/Getting-Started' },
          { text: '创建游戏实例', link: '/docs/tutorials/Creating-Instance' },
          { text: '安装 Mod', link: '/docs/tutorials/Installing-Mods' },
          { text: '存档管理与恢复', link: '/docs/tutorials/Save-Management' },
          { text: '电脑与手机同步存档', link: '/docs/tutorials/Save-Sync' }
        ]
      },
      {
        text: 'Android 开发预览',
        items: [
          { text: '开发状态与使用指引', link: '/docs/android/Overview' }
        ]
      },
      {
        text: '功能文档',
        items: [
          { text: '实例管理', link: '/docs/features/Instance-Management' },
          { text: 'Mod 管理', link: '/docs/features/Mod-Management' },
          { text: 'NexusMods 集成', link: '/docs/features/NexusMods-Integration' },
          { text: '整合包', link: '/docs/features/Modpack-Support' },
          { text: '下载管理', link: '/docs/features/Download-Manager' },
          { text: 'SMAPI 管理', link: '/docs/features/SMAPI-Management' },
          { text: '主题与外观', link: '/docs/features/Theming' },
          { text: '版本隔离', link: '/docs/features/Version-Isolation' },
          { text: '设置与配置', link: '/docs/features/Settings' }
        ]
      },
      {
        text: '开发与贡献',
        items: [
          { text: '项目结构', link: '/docs/development/Project-Structure' },
          { text: '技术栈', link: '/docs/development/Tech-Stack' },
          { text: '构建指南', link: '/docs/development/Building' },
          { text: '参与 Wiki', link: '/docs/community/Contributing' },
          { text: '资源本地化', link: '/docs/community/Localization-Contributing' }
        ]
      }
    ],
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/panda-lsy/SVL-Wiki' }
    ],
    editLink: {
      pattern: 'https://github.com/panda-lsy/SVL-Wiki/edit/main/:path',
      text: '在 GitHub 编辑此页'
    }
  }
})
