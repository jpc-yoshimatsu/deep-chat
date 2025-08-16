export default defineNuxtPlugin(() => {
  /**
   * Google Analytics にイベントを送信します
   * @param {string} action - イベントのアクション名
   * @param {string} label - イベントのラベル名
   * @returns {void}
   */
  const analyticsCount = (action: string, label: string): void => {
    /* データ準備 */
    const route = useRoute()
    const config = useRuntimeConfig()
    const fullPath = route.fullPath
    const { gtag } = useGtag()

    // gtag が未定義の場合は処理を中断（安全対策）
    if (!gtag) return

    // 検証用ログ（必要に応じて削除）
    if (config.public.env === 'dev') {
      // console.log(1)
      console.log('Analytics event triggered', { action, fullPath, label })
    }

    // Google Analytics にイベントを送信
    // メモ: 過去gitLogを遡るとif文で分けていたが、これは過去遷移時に遷移後のpathがcategoryに保存されるバグがあったための対応(だったと思われる)。現状はpathにはおそらく必ず実行時のページのpathが入るため、if文は削除。
    gtag('event', action, {
      event_category: fullPath,
      event_label: label,
      value: 1,
    })
  }

  /**
   * エラーを通知し、必要に応じて開発者に情報を送信します
   */
  const notifyError = async (
    error: { statusCode: number; message: string },
    title?: string,
  ): Promise<void> => {
    const store = useMainStore()
    const config = useRuntimeConfig()

    // 本番環境でのみエラー通知を送信
    if (config.public.env === 'prod') {
      const type = 'エラー通知'
      const path = useRouter().currentRoute.value.fullPath
      const errorCode = error.statusCode
      const errorMessage = error?.message || JSON.stringify(error)
      const message = title ? `${title}: ${errorMessage}` : errorMessage

      try {
        await store.notifyDevelopers({ type, path, errorCode, message })
      } catch (notifyError) {
        console.error('Failed to notify developers', notifyError)
      }

      // Google Analytics にもエラーを記録
      analyticsCount('エラー発生', error?.message || '不明なエラー')
    }
  }

  return {
    provide: { analyticsCount, notifyError },
  }
})
