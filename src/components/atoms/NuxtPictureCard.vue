<script setup lang="ts">
/**
 * NuxtPictureCard Component
 *
 * このコンポーネントは画像表示のための機能強化されたラッパーです。
 * レスポンシブ対応や、アスペクト比の自動計算、コンテンツオーバーレイなどの機能を提供します。
 *
 * 使い方： https://master.d3tk5lcqfwsknb.amplifyapp.com/posts/69f59bfd-8b49-4a6e-bc4f-e6e1d7e0f7b3/
 */

/* アスペクト比の自動計算のためのJSONデータ
imagekitで書き出された、画像の比率計算結果が入っているjsonファイルがあることが前提となります
https://github.com/strategics-management/imagekit/pkgs/npm/imagekit
 */
import aspectRatiosJson from '~/../imagekit-result.json'

/* props定義 */
/**
 * コンポーネントのプロパティ定義
 * @typedef {Object} Props
 * @property {string} src - 画像ソースパス（必須）
 * @property {string} [quality='100'] - 画像品質（1-100）
 * @property {string} [sizes=''] - srcset用のsizes属性
 * @property {string} [width='100%'] - 画像の幅
 * @property {string} [widths=''] - レスポンシブ幅設定（例: "xs:72px md:90px"）
 * @property {string} [height=''] - 画像の高さ
 * @property {string} [maxWidth=''] - 最大幅
 * @property {string} [maxWidths=''] - レスポンシブ最大幅設定
 * @property {string} [maxHeight=''] - 最大高さ
 * @property {Record<string, unknown>} [imgAttrs] - img要素に渡す追加属性
 * @property {string} [contentClass=''] - コンテンツエリアのクラス
 * @property {string} [contentStyle=''] - コンテンツエリアのスタイル
 * @property {string} [format='webp'] - 画像フォーマット
 * @property {'lazy' | 'eager'} [loading='lazy'] - 画像ロード方法
 * @property {string} [preset=''] - Nuxt Image用プリセット
 * @property {string} [aspectRatio=''] - アスペクト比（例: "16/9"）
 * @property {Record<string, unknown>} [modifiers] - Nuxt Image用修飾子
 * @property {string} [background=''] - 背景色
 * @property {string} [densities=''] - 画像密度（例: "1x 2x"）
 * @property {string} [fit=''] - 画像フィット方法
 * @property {string} [alt=''] - 代替テキスト
 * @property {Function} [load] - 画像ロード完了時のコールバック
 */
export interface Props {
  src: string
  quality?: string
  sizes?: string
  width?: string
  widths?: string
  height?: string
  maxWidth?: string
  maxWidths?: string
  maxHeight?: string
  imgAttrs?: Record<string, unknown>
  contentClass?: string
  contentStyle?: string
  format?: string
  loading?: 'lazy' | 'eager'
  preset?: string
  aspectRatio?: string
  modifiers?: Record<string, unknown>
  background?: string
  densities?: string
  fit?: string
  alt?: string
  load?: () => void
}
const props = withDefaults(defineProps<Props>(), {
  src: '',
  quality: '100',
  sizes: '',
  width: '100%',
  widths: '',
  height: '',
  maxWidth: '',
  maxWidths: '',
  maxHeight: '',
  imgAttrs: () => ({}),
  contentClass: '',
  contentStyle: '',
  format: 'webp',
  loading: 'lazy',
  preset: '',
  aspectRatio: '',
  modifiers: () => ({}),
  background: '',
  densities: '',
  fit: '',
  alt: '',
  load: () => {},
})

/* レスポンシブブレイクポイント設定 */
/**
 * ブレークポイント定義
 * 各ブレークポイントの最大幅をピクセル単位で定義
 * - xs: モバイル（最大599px）
 * - sm: タブレット縦向き（最大959px）
 * - md: タブレット横向き（最大1263px）
 * - lg: デスクトップ（最大1903px）
 * - xl: 大型ディスプレイ（最大2500px）
 */
const _breakpoints = ref({
  xs: 599,
  sm: 959,
  md: 1263,
  lg: 1903,
  xl: 2500,
})

/**
 * レスポンシブ値をパースして継承ロジックを適用する関数
 *
 * @param {string} propValue - パースする文字列（例: "xs:72px md:90px"）
 * @param {string} cssProperty - CSSプロパティ名（例: "width"）
 * @returns {Record<string, string>} CSSカスタムプロパティの形式でパースされた値
 *
 * @example
 * // 戻り値の例: { "--xs-width": "72px", "--sm-width": "72px", "--md-width": "90px", "--lg-width": "90px", "--xl-width": "90px" }
 * parseResponsiveValuesWithInheritance("xs:72px md:90px", "width")
 *
 * @description
 * この関数は指定されたブレークポイントの値を解析し、未指定のブレークポイントには
 * 直前のブレークポイントの値を継承させます。例えば "xs:72px md:90px" が指定された場合、
 * sm は xs の値を継承し、lg と xl は md の値を継承します。
 */
const parseResponsiveValuesWithInheritance = (
  propValue: string,
  cssProperty: string,
): Record<string, string> => {
  // ブレークポイントの順序を定義
  const breakpoints = ['xs', 'sm', 'md', 'lg', 'xl']
  // 指定された値をパース
  const parsedValues: Record<string, string> = {}

  // 文字列を分解してオブジェクトに変換
  propValue.split(' ').forEach((item) => {
    const [bp, value] = item.split(':')
    if (bp && value) {
      parsedValues[bp] = value
    }
  })

  // すべてのブレークポイントに値を割り当て（継承ロジック）
  let lastValue: string | null = null
  const styles: Record<string, string> = {}

  for (const bp of breakpoints) {
    if (parsedValues[bp]) {
      lastValue = parsedValues[bp]
    } else if (lastValue) {
      // 指定がない場合、前のブレークポイントの値を継承
      parsedValues[bp] = lastValue
    }

    if (lastValue) {
      styles[`--${bp}-${cssProperty}`] = parsedValues[bp]
    }
  }

  return styles
}

/**
 * コンポーネントのラッパースタイルを計算
 *
 * レスポンシブ対応のためのCSSカスタムプロパティを生成します。
 * widths、maxWidths、width、maxWidth、maxHeight、backgroundの各プロパティに対応し、
 * メディアクエリで使用するためのCSSカスタムプロパティを作成します。
 */
const wrapperStyles = computed(() => {
  const _styles: Record<string, string> = {
    width: '',
    'max-width': '',
    'max-height': '',
    background: '',
  }

  // widthsプロパティの処理
  if (props.widths) {
    const widthStyles = parseResponsiveValuesWithInheritance(
      props.widths,
      'width',
    )
    Object.assign(_styles, widthStyles)
    // widthsが指定されている場合は、width: 100%を上書きしないようにする
    _styles.width = ''
  } else if (props.width) {
    // widthsが指定されていない場合のみ、widthプロパティを使用
    _styles.width = props.width
  }

  // maxWidthsプロパティの処理（継承ロジックを適用）
  if (props.maxWidths) {
    const maxWidthStyles = parseResponsiveValuesWithInheritance(
      props.maxWidths,
      'max-width',
    )
    Object.assign(_styles, maxWidthStyles)
  } else if (props.maxWidth) {
    // maxWidthsが指定されていない場合のみ、maxWidthプロパティを使用
    _styles['max-width'] = props.maxWidth
  }

  // 直接指定された値の処理（widthとmaxWidthは既に処理済み）
  if (props.maxHeight) _styles['max-height'] = props.maxHeight
  if (props.background) _styles.background = props.background

  return _styles
})

/**
 * アスペクト比の計算
 *
 * props.aspectRatioが指定されていない場合、画像ファイル名から自動的にアスペクト比を検索します。
 * アスペクト比は "numerator/denominator" 形式の文字列として返されます。
 */
const computedAspectRatio = computed(() => {
  if (!props.aspectRatio) {
    // computedAspectRatio が空で、srcが存在する場合
    const srcString = props.src.replace(/^\//, '')
    // jsonからpathが一致するものを検索してObject取得
    const _resultObject = aspectRatiosJson.find(
      (item) => item.path === srcString,
    )
    return _resultObject ? _resultObject.aspectRatio.toString() : ''
  } else return props.aspectRatio
})

/**
 * 画像ソースURLの計算
 *
 * 相対パスやフルURLを適切に処理し、正しい画像パスを生成します。
 * - フルURLの場合はそのまま使用
 * - 相対パスの場合は '/images/' プレフィックスを追加
 */
const computedSrc = computed(() => {
  // 先頭に「/」ないことが前提のsrcのため、万が一うっかり入れてしまった場合削除
  const _formatSrc = props.src.startsWith('/') ? props.src.slice(1) : props.src
  // WPからの画像取得などはpathが異なるためその対策
  return _formatSrc?.startsWith('https://') ? props.src : `/images/${props.src}`
})

/**
 * アスペクト比に基づくスタイル計算
 *
 * アスペクト比をパディングトップの割合として計算し、画像の縦横比を維持します。
 * CSS-in-JSの手法でpadding-topプロパティを設定することでアスペクト比を制御します。
 */
const aspectRatioSizerStyles = computed(() => {
  let aspectRatioArray
  if (computedAspectRatio.value) {
    const [numerator, denominator] = computedAspectRatio.value
      .split('/')
      .map(Number)
    aspectRatioArray = [numerator, denominator || 1]
  } else aspectRatioArray = [16, 9] // デフォルトは16:9

  const result = (aspectRatioArray[1] / aspectRatioArray[0]) * 100
  return {
    'padding-top': `${result}%`,
  }
})
</script>

<template>
  <div
    class="nuxt-picture-card"
    :class="computedAspectRatio ? 'has-ratio' : ''"
    :style="wrapperStyles"
  >
    <div
      v-if="computedAspectRatio"
      class="aspect-ratio-sizer"
      :style="aspectRatioSizerStyles"
    />
    <nuxt-picture
      :src="computedSrc"
      :format="format"
      :quality="quality"
      :sizes="sizes"
      :width="width"
      :height="height"
      :max-width="maxWidth"
      :max-height="maxHeight"
      :loading="loading"
      :img-attrs="imgAttrs"
      :preset="preset"
      :modifiers="modifiers"
      :densities="densities"
      :fit="fit"
      :alt="alt"
      :load="load"
    />
    <div
      v-if="computedAspectRatio"
      class="content"
      :class="contentClass"
      :style="contentStyle"
    >
      <slot name="content" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
#root .nuxt-picture-card {
  /* 画像の基本スタイル設定 */
  :deep(picture),
  :deep(img) {
    vertical-align: bottom;
    width: 100%;
  }

  /* レスポンシブメディアクエリ
   * 各ブレークポイントごとにCSSカスタムプロパティを使用して幅を設定
   */
  /* xsの場合: (phones, 600px未満) */
  @media screen and (max-width: 599px) {
    width: var(--xs-width);
    max-width: var(--xs-max-width);
  }
  /* smの場合: (縦向きのタブレットと大型のphones, 600px以上) */
  @media screen and (min-width: 600px) {
    width: var(--sm-width);
    max-width: var(--sm-max-width);
  }
  /* mdの場合: (横向きのタブレット, 960px以上) */
  @media screen and (min-width: 960px) {
    width: var(--md-width);
    max-width: var(--md-max-width);
  }
  /* lgの場合: (ラップトップ/desktops, 1264px以上) */
  @media screen and (min-width: 1264px) {
    width: var(--lg-width);
    max-width: var(--lg-max-width);
  }
  /* xlの場合: (大型のラップトップとdesktops, 1904px以上) */
  @media screen and (min-width: 1904px) {
    width: var(--xl-width);
    max-width: var(--xl-max-width);
  }

  /* アスペクト比が指定された場合のスタイル設定 */
  &.has-ratio {
    position: relative;
    display: flex;
    overflow: hidden;

    /* 画像の配置設定 */
    :deep(img) {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      height: auto;
      width: 100%;
    }

    /* コンテンツオーバーレイ用のスタイル */
    .content {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
    }

    /* アスペクト比維持用のスペーサー */
    .aspect-ratio-sizer {
      flex: 1 0 0px;
      transition: padding-top 0.2s cubic-bezier(0.25, 0.8, 0.5, 1);
    }
  }
}
</style>
