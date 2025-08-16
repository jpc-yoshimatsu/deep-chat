/**
 * Vuetify V-List-Item コンポーネント拡張プラグイン
 *
 * 【機能概要】
 * - Enhanced Exact Matching: ハッシュ・クエリパラメータを含む完全一致判定
 * - Vue Router内部ロジックとの最適な連携
 * - ナビゲーション・ドロワーでの正確なアクティブ判定
 *
 * 【解決する問題】
 * - `/#company` と `/#contact` が両方ともactiveになる問題
 * - クエリストリング（`?tab=1` vs `?tab=2`）の判定不備
 * - Vuetifyデフォルトのexact判定の不完全さ
 * - サイドバーナビゲーションでの誤ったアクティブ表示
 */
export default defineNuxtPlugin((nuxtApp) => {
  /**
   * 高速・軽量なExact判定ロジック（v-btnと共通）
   * @param currentFullPath 現在のルートのfullPath
   * @param targetTo リストアイテムのtoプロパティ
   * @returns 完全一致の場合true
   */
  const isExactMatch = (currentFullPath: string, targetTo: string): boolean => {
    // 基本的な値チェック
    if (!targetTo || !currentFullPath) return false

    // 最高速パス: 完全一致の場合は即座に判定
    if (currentFullPath === targetTo) return true

    // URL正規化して詳細比較（必要時のみ実行）
    try {
      const current = new URL(currentFullPath, window.location.origin)
      const target = new URL(targetTo, window.location.origin)

      // パス・ハッシュ・クエリの3点で厳密比較
      return (
        current.pathname === target.pathname &&
        current.hash === target.hash &&
        current.search === target.search
      )
    } catch {
      // ハッシュのみ（例: #news）などの特殊ケース処理
      if (targetTo.startsWith('#')) {
        const currentUrl = new URL(currentFullPath, window.location.origin)
        return currentUrl.pathname === '/' && currentUrl.hash === targetTo
      }
      return false
    }
  }

  /**
   * v-list-itemのactiveクラスを効率的に制御
   * @param element DOM要素
   * @param isActive アクティブ状態
   */
  const toggleActiveClass = (element: Element, isActive: boolean): void => {
    const action = isActive ? 'add' : 'remove'
    element.classList[action]('v-list-item--active', 'router-link-exact-active')
  }

  /**
   * v-list-itemコンポーネント拡張Mixin
   * 全てのv-list-itemに自動適用され、exact判定を改善する
   */
  nuxtApp.vueApp.mixin({
    mounted() {
      // v-list-itemコンポーネントかどうかの高速判定
      const isVListItem =
        this.$options.name === 'VListItem' ||
        this.$el?.classList?.contains('v-list-item')
      if (!isVListItem) return

      // toプロパティとexact設定の確認
      const to = this.$props?.to || this.$attrs?.to
      const exactDisabled = this.$props?.exact === false
      if (!to || exactDisabled) return

      const route = useRoute()
      let lastFullPath = '' // 前回のパスをキャッシュしてパフォーマンス向上

      /**
       * ルート変更時のアクティブ状態更新処理
       * 前回と同じパスの場合はスキップしてパフォーマンスを向上
       */
      const updateActiveState = (): void => {
        const currentFullPath = route.fullPath

        // 同じパスの場合は処理をスキップ（最適化）
        if (currentFullPath === lastFullPath) return
        lastFullPath = currentFullPath

        // exact判定とDOM更新
        const isActive = isExactMatch(currentFullPath, to)
        toggleActiveClass(this.$el, isActive)
      }

      // 初回実行でアクティブ状態を設定
      updateActiveState()

      // ルート変更の監視設定（軽量な単一値監視）
      this._unwatchRoute = watch(
        () => route.fullPath,
        updateActiveState,
        { flush: 'post' }, // DOM更新後に実行してレンダリングと同期
      )
    },

    beforeUnmount() {
      // メモリリーク防止：watcherの確実なクリーンアップ
      this._unwatchRoute?.()
    },
  })

  /**
   * 【将来の拡張予定エリア】
   *
   * 以下のような機能拡張をこのファイルに追加予定：
   * - カスタムホバー効果の実装
   * - リストアイテムアニメーション拡張
   * - アクセシビリティ強化機能
   * - カスタムリップルエフェクト
   * - ネストしたリストアイテム機能強化
   * - ドロワーナビゲーション専用機能
   */

  // 開発環境でのヘルパー関数提供（本番では除外）
  if (process.env.NODE_ENV === 'development') {
    nuxtApp.provide('vListItemExactMatch', isExactMatch)
  }
})
