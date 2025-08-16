/**
 * NuxtAppの拡張メソッドの型を定義するファイル
 * /src/plugins/commonFunctions.ts などで設定した関数の型定義を行う
 *
 * - 必要に応じて関数を追加し、JSDocコメントで用途を簡単に記載してください。
 */
import '#app'

declare module '#app' {
  interface NuxtApp {
    /**
     * Google Analyticsにイベントを送信
     * @param {string} action - イベントアクション名
     * @param {string} label - イベントラベル名
     */
    $analyticsCount(action: string, label: string): void
  }
}
