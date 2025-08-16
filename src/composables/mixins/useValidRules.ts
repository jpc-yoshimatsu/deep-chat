export const useValidRules = (): {
  validRules: Ref<ValidationRules>
  moveErrorForm: (result: ValidationResult) => void
} => {
  const validRules = ref<ValidationRules>({
    isSelected: [(v): true | string => (v ? true : '選択してください')],
    isNotEmpty: [(v): true | string => (v ? true : '入力してください')],
    isChecked: [
      (v): true | string =>
        Array.isArray(v) && v.length > 0 ? true : '1つは必ず選択してください',
    ],
    isEmail: [
      (v): true | string => (v ? true : '入力してください'),
      (v): true | string =>
        (typeof v === 'string' &&
          !!v.match(
            /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
          )) ||
        'メールアドレスの入力に誤りがあります',
    ],
    isRequiredEmail: [
      (v): true | string => (v ? true : '入力してください'),
      (v): true | string =>
        (typeof v === 'string' &&
          !!v.match(
            /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
          )) ||
        'メールアドレスの入力に誤りがあります',
    ],
    isTel: [
      (v): true | string => (v ? true : '入力してください'),
      (v): true | string => {
        if (typeof v === 'string' && v.match(/^(050|070|080|090).*$/)) {
          return (
            !!v.match(/^0\d{10}$/) ||
            '電話番号(ハイフン無の11桁の数字)を入力してください'
          )
        } else {
          return (
            (typeof v === 'string' && !!v.match(/^0\d{9,10}$/)) ||
            '電話番号(ハイフン無の10桁または11桁の数字)を入力してください'
          )
        }
      },
    ],
    max10: [
      (v): true | string =>
        (typeof v === 'string' && v.length <= 10) ||
        '10文字以内である必要があります',
    ],
    max50: [
      (v): true | string =>
        (typeof v === 'string' && v.length <= 50) ||
        '50文字以内である必要があります',
    ],
    passwordRule: [
      (v): true | string => (v ? true : '入力してください'),
      // TODO: 公開前に下記のバリデーション追加
      // (v): true | string =>
      //   !!v.match(/^(?=.*?[a-z])(?=.*?[A-Z])(?=.*?\d)[a-zA-Z\d]{8,100}$/) ||
      //   '半角の英小文字・英大文字・数字をそれぞれ1文字以上含む8文字以上を入力してください'
    ],
    authenticationCode: [
      (v): true | string => (v ? true : '認証コードは必須です'),
    ],
    isAgreed: [(v): true | string => (v ? true : '同意が必要です')],
    isAgreed_2: [
      (v): true | string => (v ? true : '申請には利用規約への同意が必要です'),
    ],
    isRequiredFileImg: [
      (v): true | string => (v ? true : 'ファイルを添付してください'),
      (v): true | string => {
        const result = v?.type?.match(
          /^.+(jpeg|jpg|png|heic|JPEG|JPG|PNG|HEIC)/g
        )
          ? true
          : '使用できないファイル形式です(jpg/pngのみ対応)'
        return result
      },
    ],
    isRequiredFileImgAndPDF: [
      (v): true | string => (v ? true : 'ファイルを添付してください'),
      (v): true | string => {
        const result = v?.type?.match(
          /^.+(pdf|jpeg|jpg|png|heic|PDF|JPEG|JPG|PNG|HEIC)/g
        )
          ? true
          : '使用できないファイル形式です(pdf/jpg/pngのみ対応)'
        return result
      },
    ],
    account_holder_name: [
      (v): true | string => (v ? true : '入力してください'),
      (v): true | string =>
        (typeof v === 'string' && v.length <= 48) || '48字内で入力してください',
    ],
    katakana: [
      (v): true | string => (v ? true : '入力してください'),
      (v): true | string =>
        (typeof v === 'string' && !!v.match(/^[ァ-ヶ]+$/)) ||
        '全角カタカナで入力してください',
    ],
    romajiOrKatanaka: [
      (v): true | string =>
        v ? true : 'カタカナかアルファベットで入力してください',
      (v): true | string =>
        (typeof v === 'string' &&
          !!v.match(/^[ァ-ヶA-Z0-9 ().-/（）．ー−／]+$/)) ||
        '使用できない文字が含まれています',
    ],
    account_number: [
      (v): true | string => (v ? true : '入力してください'),
      (v): true | string =>
        (typeof v === 'string' && v.length === 7 && !!v.match(/^[0-9]{7}$/)) ||
        '7桁の数字を入力してください',
    ],
    validText: [(v): true | string => (v ? true : '入力してください')],
    verificationCode: [
      (v): true | string => (v ? true : '確認コードを入力してください。'),
      (v): true | string =>
        (typeof v === 'string' && v.length === 6 && !!v.match(/^[0-9]{6}$/)) ||
        '6桁の数字を入力してください。',
    ],
  })

  const goTo = useGoTo()
  const moveErrorForm = (result: ValidationResult): void => {
    const firstError = result?.errors[0]
    const firstErrorId = String(firstError?.id || '')
    const errorId = firstErrorId.includes('radio')
      ? 'radio-group'
      : firstErrorId
    goTo(`#${errorId}`, { offset: 100 })
  }

  return {
    validRules,
    moveErrorForm,
  }
}

/**
 * バリデーション関数の型定義
 */
type ValidationRule = (value?: string | string[] | boolean) => true | string

/**
 * バリデーションルールオブジェクトの型定義
 */
type ValidationRules = {
  [key: string]: ValidationRule[]
}

type ValidationResult = {
  errors: Array<{ id?: string }>
}
