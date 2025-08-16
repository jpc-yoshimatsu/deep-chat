# Nuxt3 Private Template

このリポジトリは、Nuxt3プロジェクトのプライベートテンプレートです。
Githubの「Private Template Repository」として運用されており、組織やチームで新規プロジェクトを素早く立ち上げるためのベースとなります。

---

## 🛠 技術スタック

### **フロントエンド**

- **Nuxt 3** - Vue.jsベースのフルスタックフレームワーク（SSR/SSG対応）
- **Vue 3** - Composition API を活用したモダンなVue開発
- **TypeScript** - 厳格モードで型安全性を確保
- **Vuetify 3** - マテリアルデザインUIコンポーネント
- **Tailwind CSS** - Vuetifyの補完的なユーティリティファースト CSS

### **状態管理・データ**

- **Pinia** - Vue 3公式の状態管理ライブラリ
- **Day.js** - 軽量な日付ライブラリ（日本語ロケール対応）

### **画像・フォント**

- **Nuxt Image** - 最適化された画像配信（IPXプロバイダー）
- **Google Fonts** - Noto Sans JP、Lato（スワップ表示対応）
- **Adobe Fonts** - TypeKit対応（FOUT対策含む）
- **Iconify** - カスタムアイコンセット

### **SEO・Analytics**

- **Nuxt Sitemap** - サイトマップ自動生成
- **Google Analytics 4** - アクセス解析
- **メタタグ管理** - OGP、構造化データ対応

### **開発・品質管理**

- **ESLint** - コード品質管理
- **Volta** - Node.jsバージョン管理（20.19.0固定）
- **社内専用パッケージ** - `@strategics-management/*`

---

## 🏗 アーキテクチャ・設計思想

### **ディレクトリ構造（Atomic Design）**

```
src/
├── components/
│   ├── atoms/          # 基本UIコンポーネント（ボタン、アイコン等）
│   └── organisms/      # 複合レイアウト（ヘッダー、フッター等）
├── pages/              # ページコンポーネント（ファイルベースルーティング）
├── layouts/            # レイアウト定義（デフォルト、エラー等）
├── composables/        # 再利用可能なロジック
│   ├── mixins/         # 共通関数（メタ、バリデーション等）
│   └── store/          # Pinia状態管理
├── plugins/            # Nuxtプラグイン（Vuetify、Adobe Fonts等）
├── assets/style/       # SCSS（Vuetifyカスタマイズ含む）
└── utils/              # ユーティリティ（アイコン、デフォルト値等）
```

### **スタイリング戦略**

- **Vuetify 3** - メインUIフレームワーク（テーマ、コンポーネント）
- **Tailwind CSS** - 補完的使用（幅調整、カーソル設定に限定）
- **SCSS** - Vuetifyテーマカスタマイズ
- **レスポンシブ** - Vuetifyブレイクポイントで統一

### **パフォーマンス最適化**

- **SSR/SSG** - サーバーサイドレンダリング・静的サイト生成
- **コンポーネント自動インポート** - 必要なもののみバンドル
- **画像最適化** - WebP対応、レスポンシブ画像
- **フォント最適化** - preconnect、スワップ表示

---

## 📋 テンプレートから新規リポジトリを作成する手順

1. **GithubのGUIからテンプレートを利用**

   - このリポジトリのページ右上にある「Use this template」ボタンをクリックしてください。
   - 「Include all branches」はチェック不要です。
   - Owner（所有者）と新しいリポジトリ名を入力し、**公開範囲は必ず「Private」**に設定してください。
   - 「Create repository」ボタンを押して新しいリポジトリを作成します。

2. **ローカルPCにクローン**

   - 作成した新しいリポジトリのページに移動し、`gh`コマンド（GitHub CLI）を使ってローカルにコピーします。
   - コマンドは新しく作成されたリポジトリのGithubページ上(GUI)の「Code」ボタンから「GithubCLI」を選択してコマンドをコピーしてlocalで実行してください
   - 例：
     ```sh
     gh repo clone <Owner>/<NewRepositoryName>
     ```

3. **初期設定**

   - `package.json`の`name`や`repository`など、プロジェクト固有の情報を必要に応じて書き換えてください。
   - 例：
     - `name`: 新しいプロジェクト名に変更
     - `repository.url`: 新しいリポジトリのURLに変更

4. **環境変数の設定**

   - ルートディレクトリにある`example.env`ファイルを`.env`にリネームし、必要な環境変数を定義してください。

5. **依存パッケージのインストール**

   - 以下のコマンドで依存パッケージをインストールします。

     ```sh
     npm install
     ```

   - **社内専用パッケージの取得について**
     - `package.json`内には`@strategics-management`で始まる社内専用パッケージが含まれています。
     - これらはリポジトリ内の`.npmrc`ファイルによって認証されているため、社内メンバーであれば自動的に取得できます。
     - `.npmrc`ファイルは本来ローカル環境ごとに管理するものですが、`read:packages`権限のみを付与しているため、リポジトリに含めて運用しても問題ないとの判断から本リポジトリには含まれています。

---

## 🚀 開発・ビルド・デプロイ

### **基本コマンド**

```sh
# 開発サーバー起動
npm run dev

# 開発サーバー起動（外部アクセス可能）
npm run dev2

# プロダクションビルド
npm run build

# 静的サイト生成
npm run generate

# プレビュー
npm run preview
```

### **自動生成機能**

- **ImageKit** - 画像最適化（ビルド時自動実行）
- **サイトマップ** - `/sitemap.xml` 自動生成
- **型定義** - TypeScript型の自動生成
- **コンポーネント** - 自動インポート設定

---

## 🔧 Vuetifyカスタマイズ

このテンプレートでは、Vuetifyコンポーネントのデフォルト挙動を拡張・修正することができます。

### コンポーネント挙動の上書き方法

Vuetifyの特定コンポーネントの動作を変更したい場合は、以下の命名規則でプラグインファイルを作成してください：

```
src/plugins/vuetify-v-(コンポーネント名).client.ts
```

**例**:

- `src/plugins/vuetify-v-btn.client.ts` - v-btnコンポーネントの拡張
- `src/plugins/vuetify-v-list-item.client.ts` - v-list-itemコンポーネントの拡張
- `src/plugins/vuetify-v-card.client.ts` - v-cardコンポーネントの拡張

ファイルを配置するだけで、Nuxtが自動的にプラグインとして読み込み、該当コンポーネントに拡張機能が適用されます。

### 既存の拡張例

このテンプレートには、以下の拡張機能が既に実装されています：

- **v-btn**: `exact`プロパティの改良（ハッシュ・クエリパラメータの厳密判定）
- **v-list-item**: `exact`プロパティの改良（ナビゲーションドロワー対応）

---

## 🎨 Tailwind CSS について

このテンプレートでは、Vuetify3に加えて **Tailwind CSS** を導入しています。

### なぜTailwind CSSを追加したか？

Vuetify3は優秀なUIフレームワークですが、細かなスタイリング調整において以下の課題があります：

- **微調整が困難**: 余白やサイズの微調整が限定的
- **レスポンシブ対応**: より柔軟なレスポンシブデザインが必要
- **カスタムレイアウト**: Vuetifyの枠組みを超えたレイアウトが必要

Tailwind CSSを補完的に使用することで、これらの課題を解決できます。

### JITモードによる効率的な運用

Tailwind CSSは **JIT（Just-In-Time）モード** で動作するため、**実際に使用したクラスのみ** がプロダクションビルドに含まれます。

```vue
<!-- 実際に使用したクラスのみCSSが生成される -->
<div class="w-1/2 cursor-pointer">
  <!-- Vuetifyコンポーネントと組み合わせ可能 -->
  <v-btn class="!mb-4">ボタン</v-btn>
</div>
```

**重要**: 使わなければプロダクションのCSSサイズは増加しません！

### 基本的な使い方

```vue
<template>
  <!-- 幅の調整 -->
  <div class="w-1/2 w-full w-64 w-[300px]">
    <!-- Vuetifyコンポーネントと組み合わせ -->
    <v-card class="!mb-4">
      <v-card-text>
        <!-- カーソルの調整 -->
        <button class="cursor-pointer">クリック可能</button>
      </v-card-text>
    </v-card>
  </div>
</template>
```

### 有効化されている機能

現在の設定では、Vuetifyとの競合を避けるため、以下の機能のみ有効化されています：

- **width**: `w-1/2`, `w-full`, `w-64`, `w-[300px]` など
- **cursor**: `cursor-pointer`, `cursor-not-allowed`, `cursor-grab` など

### 設定の変更方法

より多くの機能を使いたい場合は、`tailwind.config.ts` の `corePlugins` 配列を編集してください：

```typescript
// tailwind.config.ts
corePlugins: [
  'width',
  'cursor',
  'margin',        // 余白を追加
  'padding',       // 内側余白を追加
  'backgroundColor', // 背景色を追加
  // 必要な機能をコメントアウトして有効化
],
```

### 使い分けの指針

- **基本的なUI**: Vuetify3コンポーネントを使用
- **微調整・カスタマイズ**: Tailwind CSSクラスで補完
- **レスポンシブ調整**: Tailwind CSSの柔軟なブレイクポイント活用

---

## 🎭 Adobe Fonts の設定（オプション）

このテンプレートはAdobe Fontsに対応しています。利用する場合は以下の手順で設定してください。

**前提条件**: Adobe Fontsの有料アカウントが必要です。

1. **Adobe Fontsのプロジェクトページにアクセス**

   - [Adobe Fonts Web Projects](https://fonts.adobe.com/my_fonts#web_projects-section) にアクセスしてログインしてください。

2. **プロジェクトIDを取得**

   - 使用したいプロジェクトの **プロジェクトID（半角英数字7桁）** をコピーしてください。

3. **環境変数に設定**
   - `.env`ファイルの`NUXT_PUBLIC_ADOBE_FONTS_ID`に取得したプロジェクトIDを設定してください：
     ```env
     NUXT_PUBLIC_ADOBE_FONTS_ID="YOUR_PROJECT_ID"
     ```

**設定完了後、開発サーバーを再起動すると、Adobe Fontsが利用可能になります。**

> **パフォーマンス最適化**: このテンプレートは`preconnect`によるパフォーマンス最適化とSSRエラー回避機能を内蔵しており、最適な状態でAdobe Fontsを利用できます。

### AWS Amplifyでのデプロイ時の注意

Adobe Fontsを設定したプロジェクトをAWS Amplifyでデプロイする場合は、**AWS AmplifyのGUI上でも環境変数の設定が必要**です。

1. AWS Amplifyコンソールにアクセス
2. アプリケーションの「Environment variables」設定画面を開く
3. 以下の環境変数を追加：
   ```
   NUXT_PUBLIC_ADOBE_FONTS_ID = YOUR_PROJECT_ID
   ```

この設定を行わないと、本番環境でAdobe Fontsが読み込まれません。

### 補足: FOUT(Flash Of Unstyled Text)対策について

Typekitのスクリプトは、フォントの読み込み状況に応じて、ページの`<html>`要素に以下のクラスを動的に追加・削除します。この便利な仕組みをNuxtのリアクティブな状態管理（`useState`）と組み合わせることで、FOUT（フォント適用前に一瞬だけ代替フォントがちらつく現象）を効果的に制御できます。

- `.wf-loading`: フォントの読み込みが開始された状態。
- `.wf-active`: 全てのフォントが正常に読み込み完了し、ページに適用された状態。
- `.wf-inactive`: フォントの読み込みに失敗した、またはタイムアウトした状態。
- `.wf-<font-family-name>-active`: 特定のフォントファミリーが利用可能になった状態。（例: `wf-source-han-sans-jp-active`）

これらのクラスを直接CSSで利用（例: `html.wf-loading body { opacity: 0; }`）することも可能ですが、Nuxtの`<script setup>`内で状態を扱えると、より複雑なロジック（ローディングアニメーションの表示切替など）を簡単に実装できます。useStateによるリアクティブな状態管理も可能です。詳しくは、[JPCQiitaの実装記事](https://master.d3tk5lcqfwsknb.amplifyapp.com/posts/9dad82bf-46bb-4663-aa13-712aede0d06d/) をご覧ください。

---

## ⚠️ 注意事項

- このテンプレートはPrivate運用が前提です。Publicでの利用は想定していません。
- テンプレートのアップデートや依存パッケージの管理は、組織のルールに従ってください。
- Node.jsバージョンはVoltaで20.19.0に固定されています。
- ESLint設定が適用されているため、コーディング規約に従って開発してください。

---

## 🔒 権限変更やパッケージ公開などを行いたい場合の注意

- このテンプレートを使って作成したプロジェクトで、`gh`コマンドやnpmで`read:packages`以外の操作（例：パッケージ公開や管理権限の操作やhookの設定）を行いたい場合は、**必ず管理者に連絡し、必要な権限を付与してもらってください。**
- その後、**新たにPersonal Access Token（PAT）を作成し、`.npmrc`ファイルを書き換える必要があります。**
- この場合、**.npmrcは必ず`.gitignore`に追加し、絶対にコミットしないでください。**
- 誤ってPATや権限付きの`.npmrc`をコミットした場合は、速やかに管理者へ報告してください。
