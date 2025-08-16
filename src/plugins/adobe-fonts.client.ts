/*
| =================================================================================
| ■ Adobe Fonts 初期化プラグイン
| =================================================================================
| 役割: ブラウザ側で`Typekit.load()`を実行してフォントを有効化する。
| スクリプト自体の読み込みは nuxt.config.ts で行われる。
*/
import { defineNuxtPlugin, useRuntimeConfig } from '#app'

export default defineNuxtPlugin(() => {
  const {
    public: { adobeFontsId },
  } = useRuntimeConfig()

  // IDが設定されていなければ何もしない
  if (!adobeFontsId) {
    return
  }

  // Typekitを初期化する関数
  const initTypekit = (): void => {
    try {
      // @ts-expect-error: Typekitは外部スクリプトでグローバルに定義されるため型がない
      if (window.Typekit) {
        // @ts-expect-error: Typekitは外部スクリプトでグローバルに定義されるため型がない
        window.Typekit.load({ async: true })
        // console.log('Adobe Fonts を読み込みました') // デバッグ時に有効化
      }
    } catch (e) {
      console.error('Adobe Fonts の初期化に失敗しました。', e)
    }
  }

  // ページの全リソース（スクリプト含む）の読み込み完了を待ってから実行
  if (document.readyState === 'complete') {
    initTypekit()
  } else {
    window.addEventListener('load', initTypekit, { once: true })
  }
})
