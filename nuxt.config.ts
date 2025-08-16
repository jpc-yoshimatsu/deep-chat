/**
 * @file nuxt.config.ts
 * @description Nuxt3 + Vuetify3用の設定ファイル。環境変数やプラグインの設定をまとめて管理する。
 */
import vuetify from 'vite-plugin-vuetify'

// 環境変数をまとめて読み込み
const {
  NUXT_PUBLIC_ENV,
  NUXT_PUBLIC_TITLE,
  NUXT_PUBLIC_URL,
  NUXT_PUBLIC_DESCRIPTION,
  NUXT_PUBLIC_TEST_EMAIL,
  NUXT_PUBLIC_GA4_KEY,
  NUXT_PUBLIC_ADOBE_FONTS_ID,
} = process.env

export default defineNuxtConfig({
  // サーバーサイドレンダリングを有効化
  ssr: true,
  // ソースディレクトリを指定。Nuxtのルートとして利用
  srcDir: 'src/',
  // TypeScriptを厳格モードで使用
  typescript: { strict: true },
  // 開発時のみDevToolsを有効化
  devtools: { enabled: process.env.NODE_ENV === 'development' },
  // コンポーネントを自動インポートする設定
  components: [{ path: '~/components', pathPrefix: false }],
  // composablesディレクトリ配下を自動インポート
  imports: { dirs: ['composables/**'] },
  // アプリ全体のメタ設定
  app: {
    head: {
      htmlAttrs: { prefix: 'og: http://ogp.me/ns#', lang: 'ja' },
      // ページタイトル設定とテンプレート
      title: NUXT_PUBLIC_TITLE,
      titleTemplate: `%s | ${NUXT_PUBLIC_TITLE}`,
      // メタタグ設定
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          key: 'og:site_name',
          property: 'og:site_name',
          content: NUXT_PUBLIC_TITLE,
        },
        { key: 'og:type', property: 'og:type', content: 'website' },
        { key: 'og:url', property: 'og:url', content: NUXT_PUBLIC_URL },
        { key: 'og:title', property: 'og:title', content: NUXT_PUBLIC_TITLE },
        {
          key: 'og:description',
          property: 'og:description',
          content: NUXT_PUBLIC_DESCRIPTION,
        },
        {
          key: 'og:image',
          property: 'og:image',
          // 必要に応じてOGP画像URLを指定
          // content: 'https://example.com/og-image.png'
        },
        {
          key: 'description',
          name: 'description',
          content: NUXT_PUBLIC_DESCRIPTION,
        },
      ],
      // アイコンや外部リソースを設定
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        // ここから: Adobe Fonts のパフォーマンス向上のための事前接続
        ...(NUXT_PUBLIC_ADOBE_FONTS_ID
          ? [
              // スクリプト取得元ドメインへの事前接続
              { rel: 'preconnect', href: 'https://use.typekit.net' },
              // フォントファイル配信用ドメインへの事前接続
              {
                rel: 'preconnect',
                href: 'https://p.typekit.net',
                crossorigin: 'anonymous' as const, // 認証情報を含まないリソースなので指定
              },
              // preconnect非対応ブラウザ向けのフォールバック
              { rel: 'dns-prefetch', href: 'https://use.typekit.net' },
              { rel: 'dns-prefetch', href: 'https://p.typekit.net' },
            ]
          : []),
      ],
      // 必要に応じてscriptタグなどを追加
      script: [
        // IDが設定されている場合のみスクリプトタグを挿入
        ...(NUXT_PUBLIC_ADOBE_FONTS_ID
          ? [
              {
                src: `https://use.typekit.net/${NUXT_PUBLIC_ADOBE_FONTS_ID}.js`,
                async: true, // HTMLパースをブロックせずに非同期で読み込む
              },
            ]
          : []),
      ],
    },
  },
  // グローバルCSS設定
  css: ['@/assets/style/_vuetifyStyles.scss', '@/assets/style/common.scss'],
  // seoの設定(nuxt3デフォルト機能)
  // メモ:sitemap.xmlファイルは@nuxtjs/sitemapライブラリがないと生成されないのでインストールは必要
  site: {
    url: NUXT_PUBLIC_URL,
    // URL末尾にスラッシュを付与する
    trailingSlash: true,
  },
  // https://github.com/nuxt/nuxt/issues/24228
  nitro: {
    preset: 'static', // 静的サイト用のプリセットを使用
    prerender: {
      // Workaround for "Error: [404] Page not found: /manifest.json"
      failOnError: false,
      // 事前に静的生成しておきたいルートを指定。nuxtのバージョンの問題かもしれないが、現状末尾スラッシュありとなしを入れておく必要がある
      routes: [''],
    },
  },
  // ランタイム環境変数の設定
  runtimeConfig: {
    public: {
      env: NUXT_PUBLIC_ENV,
      title: NUXT_PUBLIC_TITLE,
      url: NUXT_PUBLIC_URL,
      testEmail: NUXT_PUBLIC_TEST_EMAIL,
      adobeFontsId: NUXT_PUBLIC_ADOBE_FONTS_ID || '',
    },
  },
  // 利用するモジュール一覧
  modules: [
    'nuxt-gtag',
    '@nuxt/image',
    [
      '@nuxtjs/google-fonts',
      {
        families: {
          'Noto+Sans+JP': { wght: [400, 700, 900] },
          Lato: { wght: [400, 700, 900] },
        },
        display: 'swap',
        download: false, // デプロイ環境でFontをダウンロードしない設定
      },
    ],
    '@pinia/nuxt',
    'dayjs-nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/tailwindcss',
    /**
     * Vuetify3をViteに組み込むためのフック
     * autoImportをtrueにすることで、Vuetifyコンポーネントを自動認識
     */
    (_options, nuxt): void => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        // @ts-expect-error プラグインの型定義の都合でエラーが出る可能性があるが無視
        config.plugins.push(
          vuetify({
            autoImport: true,
            styles: { configFile: '/assets/style/_vuetifySettings.scss' },
          }),
        )
      })
    },
  ],
  tailwindcss: {
    // 任意: config ファイルを好きな場所に置きたい場合
    configPath: 'tailwind.config.ts',
  },
  // ビルド設定
  build: {
    // Vuetifyはトランスパイル指定必須
    transpile: ['vuetify'],
  },
  // nuxt-imageの設定
  image: {
    // AWS Amplifyの環境では、自動的に_amplifyプロバイダーが検出される場合があるため明示的に指定する
    provider: 'ipx',
    // デバイスサイズ定義
    // nuxt-imageではなくVuetify3の初期設定に変更。xl以上は実質対象外なのでlgと同じにする。
    screens: {
      xs: 599,
      sm: 959,
      md: 1263,
      lg: 1903,
      xl: 1903,
      xxl: 1903,
      '2xl': 1903,
    },
  },
  // dayjsの設定
  dayjs: { locales: ['ja'], defaultLocale: 'ja' },
  // Google Analytics4のキー設定
  gtag: { id: NUXT_PUBLIC_GA4_KEY },
  // Viteの設定
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Vite6で大量に表示されるSassのDeprecation警告を抑制する
          // https://github.com/vitejs/vite/issues/18164
          api: 'modern-compiler',
          // Sass関連 共通インポート
          additionalData: `
            @use 'sass:color';
            @use "~/assets/style/_colors.scss" as *;
            @use "~/assets/style/_customFunctions.scss" as *;
            @use "~/assets/style/_customMixins.scss" as *;
          `,
        },
      },
    },
  },
  compatibilityDate: '2025-05-01',
})
