// 共通で使う日付・時間リストを提供するカスタムフック
export const useCommonDate = (): ReturnType => {
  // 現在日付を取得
  const _nowDate = new Date()
  const _nowYear = _nowDate.getFullYear()

  // 過去90年分の西暦リスト（例: 2024, 2023, ...）
  const yearList = ref([...Array(90)].map((_, i) => `${_nowYear - i}`))

  // 1〜12月のリスト（valueはゼロ埋め文字列、textは数値）
  const monthList = ref(
    [...Array(12)].map((_, i) => {
      // 10以下の数字は先頭に0を付ける
      return { value: i + 1 < 10 ? `0${i + 1}` : `${i + 1}`, text: i + 1 }
    }),
  )

  // 1〜31日のリスト（valueはゼロ埋め文字列、textは数値）
  const dateList = ref(
    [...Array(31)].map((_, i) => {
      return { value: i + 1 < 10 ? `0${i + 1}` : `${i + 1}`, text: i + 1 }
    }),
  )

  // 1〜24時のリスト（数値配列）
  const hourList = ref([...Array(24)].map((_, i) => i + 1))

  // 各リストを返却
  return {
    yearList,
    monthList,
    dateList,
    hourList,
  }
}

// useCommonDateフックの返り値型定義
// 各リストはrefでリアクティブな配列として返す
type ReturnType = {
  yearList: Ref<string[]>
  monthList: Ref<{ value: string; text: number }[]>
  dateList: Ref<{ value: string; text: number }[]>
  hourList: Ref<number[]>
}
