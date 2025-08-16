import { createConfigForNuxt } from '@nuxt/eslint-config/flat'
import tseslint from '@typescript-eslint/eslint-plugin' // ← 追加
import vue from 'eslint-plugin-vue'
import vueParser from 'vue-eslint-parser'

export default createConfigForNuxt().append({
  ignores: ['**/coverage', '.vscode/**', 'cypress/*', 'src/models/**'],
  files: ['**/*.vue', '**/*.ts'],
  // テンプレート(.vueファイル)に関するルールを解析するためにparser必要。
  languageOptions: {
    parser: vueParser,
    parserOptions: {
      parser: { ts: '@typescript-eslint/parser' },
      project: ['./tsconfig.json'], // ← 追加（型情報必須）
      ecmaVersion: 'latest',
      sourceType: 'module',
      ecmaFeatures: {
        jsx: true,
      },
      extraFileExtensions: ['.vue'],
    },
  },
  // eslint-plugin-vueのルールを読み込める状態に。
  plugins: {
    vue,
    '@typescript-eslint': tseslint, // ← 追加
  },
  rules: {
    '@typescript-eslint/explicit-function-return-type': [
      'warn',
      {
        allowExpressions: true, // const fn = () => … は推論 OK
        allowTypedFunctionExpressions: true,
        allowHigherOrderFunctions: true,
      },
    ],
    semi: ['error', 'never'], // セミコロンなし
    curly: ['error', 'multi-line'], // if () xxx を許容
    // consoleの使用を許可
    'no-console': 'off',
    // v-htmlの使用を許容
    'vue/no-v-html': 'off',
    // 1行あたりの属性要素数制限をオフ
    'vue/max-attributes-per-line': 'off',
    // <div />を強制
    'vue/html-self-closing': ['error', { html: { void: 'always' } }],
    // <p>aaa</p>を許容
    'vue/singleline-html-element-content-newline': 'off',
    // アロー関数の括弧を強制 (item) => {}
    'arrow-parens': ['error', 'always'],
    // テンプレートリテラルの使用を推奨 `text ${value}`
    'prefer-template': 'error',
    // 関数の括弧前のスペースに関するルール
    'space-before-function-paren': [
      'error',
      {
        anonymous: 'always', // 無名関数: function () {}
        named: 'never', // 名前付き関数: function xxx() {}
        asyncArrow: 'always', // アロー関数: async () => {}
      },
    ],
    // ref.valueの書き忘れ防止
    'vue/no-ref-as-operand': 'error',
    // ref.valueの書き忘れ防止(vue/no-ref-as-operandのみだと別ファイルの変数をチェックしない)
    // '@typescript-eslint/strict-boolean-expressions': [
    //   'error',
    //   // ① if(x)がobject, null, undefinedなどの場合エラー
    //   // ② boolean | undefinedなどプリミティブ型に結合しているパターンのundefined、nullはOK
    //   {
    //     allowNullableObject: false, // オブジェクトは全部 NG
    //     allowNullableBoolean: true,
    //     allowNullableString: true,
    //     allowNullableNumber: true,
    //   },
    // ],
    // propsの破壊的代入を警告(リアクティブ性を守るため)
    'vue/no-setup-props-destructure': 'error',
    // propsを直接書き換え禁止
    'vue/no-mutating-props': 'error',
    // コーポネント名を単一語を許容
    'vue/multi-word-component-names': 'off',
    // 定義漏れエミットを検出
    'vue/require-explicit-emits': 'error',
  },
})
