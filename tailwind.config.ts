import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  // ① クラスを検出するファイルを列挙
  content: [
    './src/components/**/*.{vue,js,ts}',
    './src/layouts/**/*.vue',
    './src/pages/**/*.vue',
    './src/error.vue',
  ],

  // ② 必要な Core Plugin だけを safelist（配列指定で残したもの以外は全部 OFF）
  corePlugins: [
    'width',
    'maxWidth',
    'minWidth',
    // 'space', // 要素間の均一な余白 (space-x-*, space-y-*)
    // 'margin',
    // 'padding',

    // group-hoverなどの効果を実現するために必要
    //     (これらを有効にすることで group-hover:opacity-100 などが使える)
    // 'opacity',
    // 'transform', // scale, rotate, translateなど
    // 'transitionProperty', // transition-*
    // 'blur',

    // 要素間の区切り線 (divide-*)
    // 'divideWidth',
    // 'divideColor',
    // 'divideStyle',

    // その他、よく使われる便利なプラグイン
    // 'backgroundColor', // bg-*
    // 'borderColor', // border-*
    // 'borderRadius', // rounded-*
    // 'borderWidth', // border-2 など
    // 'textColor', // text-*
    'cursor', // cursor-pointer など
  ],

  // ③ 動的生成でコンパイル時に拾えないクラスは safelist に書く。外部プラグインで動的生成されるものなど
  //    例: w-[calc(100%-2rem)] など
  safelist: [
    // 'w-[calc(100%-2rem)]' のように [] を含むクラスは
    // /^w-\[.*\]$/ と正規表現で safelist しておくと楽
  ],

  // ④ テーマ拡張は自由に
  theme: {
    /** VuetifyのBreakpointと揃える */
    screens: {
      sm: '600px', // 600 px 以上
      md: '960px', // 960 px 以上
      lg: '1264px', // 1264 px 以上
      xl: '1903px', // 1903 px 以上
      // 2xl は使わないなら省略可
    },
    extend: {
      spacing: {
        // 幅スケール用にカスタム値を増やしたい場合
        '128': '32rem',
      },
    },
  },
}
