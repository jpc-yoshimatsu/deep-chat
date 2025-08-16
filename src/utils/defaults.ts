import type { DefaultsInstance } from 'vuetify'

/**
 * Vuetifyのcomponentの初期設定
 * 以下のAPIの仕様を確認して必要なものを記載
 * https://vuetifyjs.com/en/components/all/#containment
 */
export const defaults: DefaultsInstance = {
  VBtn: {
    variant: 'flat',
    elevation: 0,
  },
  VAppBar: {
    elevation: 0,
  },
  VTextField: {
    color: 'primary-400',
    variant: 'outlined',
    density: 'comfortable',
  },
}
