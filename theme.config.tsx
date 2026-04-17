export default {
  logo: (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <span style={{ fontSize: 28 }}>🐝</span>
      <span style={{ fontWeight: 800, fontSize: 22, letterSpacing: -0.5 }}>OpenBe</span>
    </div>
  ),
  docsRepositoryBase: 'https://github.com/openbe/docs',
  primaryHue: 38,
  primarySaturation: 90,
  darkMode: true,
  nextThemes: {
    defaultTheme: 'light',
    forcedTheme: null,
  },
  sidebar: {
    defaultMenuCollapseLevel: 1,
    toggleButton: true,
  },
  toc: {
    title: '目录',
    backToTop: true,
  },
  navigation: {
    prev: true,
    next: true,
  },
  editLink: {
    text: null,
  },
  feedback: {
    content: null,
  },
  search: {
    placeholder: '搜索教程...',
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content="OpenBe 使用教程 - 你的全能 AI 私人助理" />
      <meta property="og:title" content="OpenBe 帮助中心" />
      <meta property="og:description" content="快速上手 OpenBe，学会智能对话、记账、待办、蜜报等核心功能" />
    </>
  ),
  navbar: {
    extraContent: (
      <a
        href="mailto:support@openbe.ai"
        style={{
          fontSize: 14,
          opacity: 0.7,
          textDecoration: 'none',
          marginRight: 8,
        }}
      >
        联系我们
      </a>
    ),
  },
  footer: {
    text: (
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: 13 }}>
        <span>© 2026 OpenBe · Always Open. Always Be.</span>
        <span>
          <a href="https://openbe.ai/privacy" style={{ opacity: 0.6, textDecoration: 'none' }}>隐私政策</a>
          {' · '}
          <a href="https://openbe.ai/terms" style={{ opacity: 0.6, textDecoration: 'none' }}>用户协议</a>
        </span>
      </div>
    ),
  },
  useNextSeoProps() {
    return { titleTemplate: '%s – OpenBe 帮助中心' }
  },
}
