import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(
    createVuetify({
      ssr: true,
      // Vuetify componentの初期設定を `utils/defaults.ts` から呼び出し
      defaults,
      // 色設定。componentのcolorプロパティにわたすときなどJS関連で使われる変数の定義を行う。
      // component内で使用するscoped scssには反映されないため注意
      // https://dev.vuetifyjs.com/en/features/theme/
      //
      // ⚠️ 重要: この色定義はsrc/assets/style/_colors.scssの色変数と同期する必要があります
      // 色変数を追加・変更・削除する場合は、必ず両方のファイルを更新してください：
      // - src/plugins/vuetify.ts (このファイル)
      // - src/assets/style/_colors.scss
      theme: {
        themes: {
          light: {
            dark: false,
            colors: {
              // プリセット値上書き
              primary: '#0B316E',
              secondary: '#E2DDC5',
              surface: '#FFFFFF',
              error: '#B00020',
              info: '#2196F3',
              success: '#4CAF50',
              warning: '#FB8C00',
              // 独自設定
              accent: '#212121',
              link: '#212121',
              'primary-50': '#dee6f2',
              'primary-100': '#b1c3de',
              'primary-200': '#92aacf',
              'primary-300': '#7591c0',
              'primary-400': '#597bb0',
              'primary-500': '#4166a0',
              'primary-600': '#2c5390',
              'primary-700': '#1d4382',
              'primary-800': '#0b316e',
              'primary-900': '#051e47',
              'grey-50': '#fafafa',
              'grey-100': '#f5f5f5',
              'grey-200': '#eeeeee',
              'grey-300': '#e0e0e0',
              'grey-400': '#bdbdbd',
              'grey-500': '#9e9e9e',
              'grey-600': '#757575',
              'grey-700': '#616161',
              'grey-800': '#424242',
              'grey-900': '#212121',
            },
          },
        },
      },
      icons: {
        /**
         * アイコン設定のカスタマイズ
         *
         * defaultSet: 'custom' - Iconifyを使用したカスタムアイコンセットをデフォルトとして`utils/customIcons.ts` から呼び出し
         * aliases - Material Design Icons (MDI) ベースのアイコンエイリアスを使用
         * sets:
         *   custom - Iconifyを使用したカスタムアイコンセットを定義
         *
         * この設定により：
         * 1. MDIアイコンをVuetifyのデフォルトアイコンとして使用可能
         * 2. Iconifyを通じて他のアイコンセットにもアクセス可能
         * 3. `v-icon` コンポーネントで一貫したアイコン名を使用可能
         *
         * 使用例：
         * <v-icon icon="mdi-home" /> (MDIアイコン)
         * <v-icon icon="iconify-fa:user" /> (Iconifyを通じたFont Awesomeアイコン)
         */
        defaultSet: 'custom',
        aliases,
        sets: {
          custom,
        },
      },
    }),
  )
})

// createVuetifyで使える引数
// declare const createVuetify: (options?: VuetifyOptions) => {
//   install: (app: vue.App<any>) => void;
//   defaults: vue.Ref<DefaultsInstance>;
//   display: DisplayInstance;
//   theme: ThemeInstance & {
//     install: (app: vue.App<any>) => void;
//   };
//   icons: Record<string, any>;
//   locale: {
//     isRtl: vue.Ref<boolean>;
//     rtl: vue.Ref<Record<string, boolean>>;
//     rtlClasses: vue.Ref<string>;
//     name: string;
//     messages: vue.Ref<LocaleMessages>;
//     current: vue.Ref<string>;
//     fallback: vue.Ref<string>;
//     t: (key: string, ...params: unknown[]) => string;
//     n: (value: number) => string;
//     provide: (props: LocaleOptions) => LocaleInstance;
//   };
//   date: Record<string, any>;
// };
