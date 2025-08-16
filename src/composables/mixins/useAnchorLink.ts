import { useGoTo } from 'vuetify'

/**
 * Nuxt3に変えてからアンカーリンクが機能しないので、手動でスクロール関数を作成(暫定対策)
 */
export const useAnchorLink = (): void => {
  const goTo = useGoTo()
  onMounted(async () => {
    const { hash } = useRoute()

    // ハッシュ（"#faq" など）が無ければ何もしない
    if (!hash) return

    // DOM が揃うのを待つ（API 経由で内容が差し込まれるなら nextTick() を複数回使う）
    await nextTick()
    goTo(`${hash}`)
  })
}
