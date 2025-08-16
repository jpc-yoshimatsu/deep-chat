// サイトマップで使用する各ページ情報のリスト
const LIST = {
  top: {
    text: 'トップページ', // 表示名
    to: '/',            // ルーティング先
    enText: 'TOP',      // 英語表記
  },
  news: {
    text: 'お知らせ',
    to: '/#news',
    enText: 'NEWS',
  },
  contact: {
    text: 'お問い合わせ',
    to: '/contact/',
    enText: 'CONTACT',
  },
  privacy: {
    text: 'プライバシーポリシー',
    to: '/privacy-policy/',
    enText: 'POLICY',
  },
}

// サイトマップの各項目の型定義
// text: 表示名, to: ルーティング先, enText: 英語表記
type SitemapItem = {
  text: string
  to: string
  enText: string
}

// useSitemapフックの返り値の型定義
// 各メニューリストはrefでリアクティブな配列として返す
// - drawerMenuList: ドロワーメニュー用
// - globalHeaderList: ヘッダー用
// - globalFooterList: フッター用
// それぞれSitemapItem型の配列
//
type SitemapReturn = {
  drawerMenuList: Ref<SitemapItem[]>
  globalHeaderList: Ref<SitemapItem[]>
  globalFooterList: Ref<SitemapItem[]>
}

// サイトマップ情報を提供するカスタムフック
// 各メニューリストをrefで返すことで、リアクティブに利用可能
export const useSitemap = (): SitemapReturn => {
  // ドロワーメニュー用リスト
  const drawerMenuList = ref([
    LIST.top,
    LIST.news,
    LIST.contact,
    LIST.privacy,
  ])
  // グローバルヘッダー用リスト
  const globalHeaderList = ref([
    LIST.news,
    LIST.contact,
    LIST.privacy,
  ])
  // グローバルフッター用リスト
  const globalFooterList = ref([
    LIST.news,
    LIST.contact,
    LIST.privacy,
  ])

  // 各リストを返却
  return {
    drawerMenuList,
    globalHeaderList,
    globalFooterList,
  }
}
