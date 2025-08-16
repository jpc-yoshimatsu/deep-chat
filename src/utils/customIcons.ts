/**
 * このファイルは、Vuetify 3でのアイコン設定をカスタマイズするために作成されています。
 *
 * 主な目的：
 * 1. Vuetifyのデフォルトアイコンエイリアスを Material Design Icons (MDI) ベースに設定
 * 2. Iconifyを使用して追加のアイコンセットにアクセスできるようにする
 *
 * このファイルを使用することで：
 * - Vuetifyコンポーネント内で一貫したアイコン名を使用できる
 * - MDIアイコンとIconifyを通じた他のアイコンセットの両方を柔軟に利用できる
 * - プロジェクト全体でのアイコン管理が容易になる
 *
 * 注意：このファイルで定義されたaliasesとcustomオブジェクトは、
 * Vuetifyの設定ファイル（src/plugins/vuetify.ts）でインポートして使用されています。
 */

import { Icon } from '@iconify/vue'
import type { IconAliases, IconProps, IconSet } from 'vuetify'

const aliases: IconAliases = {
  collapse: 'mdi:chevron-up',
  complete: 'mdi:check',
  cancel: 'mdi:close-circle',
  close: 'mdi:close',
  delete: 'mdi:delete',
  clear: 'mdi:close-circle',
  success: 'mdi:check-circle',
  info: 'mdi:information',
  warning: 'mdi:alert',
  error: 'mdi:alert-circle',
  prev: 'mdi:chevron-left',
  next: 'mdi:chevron-right',
  checkboxOn: 'mdi:checkbox-marked',
  checkboxOff: 'mdi:checkbox-blank-outline',
  checkboxIndeterminate: 'mdi:minus-box',
  delimiter: 'mdi:circle',
  sort: 'mdi:arrow-up-down',
  expand: 'mdi:chevron-down',
  menu: 'mdi:menu',
  subgroup: 'mdi:menu-down',
  dropdown: 'mdi:menu-down',
  radioOn: 'mdi:radiobox-marked',
  radioOff: 'mdi:radiobox-blank',
  edit: 'mdi:pencil',
  ratingEmpty: 'mdi:star-outline',
  ratingFull: 'mdi:star',
  ratingHalf: 'mdi:star-half-full',
  loading: 'mdi:loading',
  first: 'mdi:page-first',
  last: 'mdi:page-last',
  unfold: 'mdi:unfold-more-horizontal',
  file: 'mdi:paperclip',
  plus: 'mdi:plus',
  minus: 'mdi:minus',
  sortAsc: 'mdi:sort-ascending',
  sortDesc: 'mdi:sort-descending',
  calendar: 'mdi:calendar',
}

const custom: IconSet = {
  component: (props: IconProps) => h(Icon, { ...props }),
}

// export both aliases and the custom object created
export { aliases, custom }
