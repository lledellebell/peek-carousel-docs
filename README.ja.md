# PeekCarousel

**Stack · Radial · Classic · Fan shape** の4つのレイアウトを、同じJavaScript
APIで使えるカードカルーセルです。前後のカードを見せながら、CSSで見た目を
調整できます。TypeScriptの型定義も付属しています。

[![npm version](https://img.shields.io/npm/v/peek-carousel.svg?color=2458e8)](https://www.npmjs.com/package/peek-carousel)
[![TypeScript types](https://img.shields.io/npm/types/peek-carousel.svg?color=2458e8)](./docs/integrations.md)
[![license](https://badgen.net/badge/license/Application%20use/blue)](./LICENSE)

[English](./README.en.md) · [한국어](./README.md) ·
[デモ](https://lledellebell.github.io/peek-carousel/examples/example-built.ja.html)
· [クイックスタート](#クイックスタート) ·
[API（英語）](./docs/en/reference.md#api-and-lifecycle) ·
[リリース](https://github.com/lledellebell/peek-carousel-docs/releases/latest)

[![カードギャラリーとレイアウト切り替えを備えたPeekCarouselのプレビュー](https://lledellebell.github.io/peek-carousel/public/assets/share_image.png)](https://lledellebell.github.io/peek-carousel/examples/example-built.ja.html)

デモで4つのレイアウトを比較できます。

- **操作**：タッチ・ドラッグ・キーボード操作と自動再生に対応。
- **カスタマイズ**：CSSテーマとTypeScriptの型定義を提供。
- **依存関係**：ランタイム依存はありません。

<a id="インストール"></a>

## ✓ インストール

```shell
npm install peek-carousel@latest
```

<a id="クイックスタート"></a>

## ✓ クイックスタート

トラック内にカードを配置し、コンテナの高さを指定します。
以下はCSSのimportに対応したバンドラーを使う例です。

### 1. HTML

画像ファイルを用意せず、テキストカードで始められます。

```html
<div
  id="gallery-carousel"
  class="peek-carousel gallery-carousel"
  role="region"
  aria-label="カードギャラリー"
>
  <div class="peek-carousel__track">
    <div class="peek-carousel__item">
      <div class="peek-carousel__figure">1枚目のカード</div>
    </div>
    <div class="peek-carousel__item">
      <div class="peek-carousel__figure">2枚目のカード</div>
    </div>
    <div class="peek-carousel__item">
      <div class="peek-carousel__figure">3枚目のカード</div>
    </div>
  </div>
</div>
```

### 2. CSS

コンテナの高さを指定します。

```css
.gallery-carousel {
  width: 100%;
  height: 520px;
  overflow: hidden;
}

.gallery-carousel .peek-carousel__figure {
  display: grid;
  place-items: center;
  background: #eef2ff;
  color: #172554;
}
```

### 3. JavaScript

マークアップをDOMに追加してから初期化します。

```javascript
import PeekCarousel from 'peek-carousel';
import 'peek-carousel/dist/peek-carousel.css';

const carousel = new PeekCarousel('#gallery-carousel', {
  startIndex: 0, // 既定値は1：2枚目のスライド
  layoutMode: 'stack', // 'stack' | 'radial' | 'classic' | 'fan'
  autoRotate: false,
  enableKeyboard: false, // 既定値はtrue：カルーセル内のショートカット
  enableWheel: false, // 既定値はtrue：トラック上のホイール操作
});

// アンマウント時にcarousel.destroy()を呼び出す
```

この例は1枚目から開始し、ページのスクロールを優先して、カルーセル内の
ショートカットを無効にします。生成されるボタンはキーボードで操作できます。
既定値とショートカットの設定は
[設定オプション（英語）](./docs/en/reference.md#configuration-options)を参照してください。

### 組み込み時の注意

- **高さ**：スライドを表示するにはコンテナの高さが必要です。
- **初期化**：DOMの準備後、コンテナごとに有効なインスタンスを1つだけ作成します。
- **破棄**：DOMを削除・置換する前に`destroy()`を呼び出します。イベントリスナーや
  タイマーなどは解除されますが、生成されたボタンや変更されたDOM属性は残ります。
  同じコンテナを再初期化すると、前のインスタンスによるDOMの変更を片付けてから、
  新しいインスタンスを構成します。

[全オプション・API・アクセシビリティ・トラブルシューティング（英語）](./docs/en/reference.md)
·
[TypeScript・フレームワーク・サーバー言語との連携（英語）](./docs/integrations.md)

<a id="レイアウトの選択"></a>

## ✓ レイアウトの選択

| レイアウト | オプション値 | 表現と用途                                                 |
| ---------- | ------------ | ---------------------------------------------------------- |
| Stack      | `'stack'`    | 中央のカードに注目させ、前後を重ねて見せるメインギャラリー |
| Radial     | `'radial'`   | 円形に配置したカードが回転するショーケース                 |
| Classic    | `'classic'`  | 横に並んだスライドが移動する画像ギャラリー                 |
| Fan shape  | `'fan'`      | 最大5枚を扇状に広げるカードコレクション                    |

どのレイアウトも循環移動に対応し、同じ公開APIを使います。
デモで同じコンテンツを表示して比較できます。

<a id="スタイルの変更"></a>

## ✓ スタイルの変更

ライブラリのCSSの後にアプリのスタイルを読み込み、コンテナに変数を指定します。
JavaScriptの再初期化は不要です。

```css
.gallery-carousel {
  --peek-carousel-card-radius: 24px;
  --peek-carousel-button-background: #ffffff;
  --peek-carousel-indicator-active-color: #2563eb;
}
```

[CSS変数と動的な変更（英語）](./docs/en/reference.md#multiple-carousels-and-styling)
·
[カスタムテーマの例](https://lledellebell.github.io/peek-carousel/examples/custom-theme.ja.html)

<a id="実行できるサンプル"></a>

## ✓ 実行できるサンプル

| 環境       | サンプル                                                                                                           | 確認できる内容                              |
| ---------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| Vanilla JS | [商品カードギャラリー](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/vanilla)     | HTML・CSS・初期化・破棄                     |
| TypeScript | [Fanカードコレクション](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/typescript) | オプションの型・DOMの確認                   |
| React      | [ポートフォリオギャラリー](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/react)   | ref・effect・Strict Mode・再マウント        |
| Next.js    | [App Routerギャラリー](https://github.com/lledellebell/peek-carousel-docs/tree/main/examples/starters/next)        | Client Component・サーバーレンダリング・CSS |

[実行コマンドと検証範囲（英語）](./docs/integrations.md#runnable-starters)を参照してください。
各サンプルはnpmパッケージを利用し、外部の画像・Webフォント・解析サーバーなしで
実行できます。別途フレームワーク用ラッパーを導入する必要はありません。

<a id="ブラウザー対応"></a>

## ✓ ブラウザー対応

対応目標は **iOS/iPadOS Safari 15.0以降**です。iOS 15の実機検証はまだ
行っていません。自動WebKitテストは実機検証の代わりにはなりません。

<a id="以前のバージョンからの移行"></a>

## ✓ 以前のバージョンからの移行

[移行ガイド](./CHANGELOG.md#upgrading-to-200)で、
公開エントリーポイント・入力処理・ライフサイクルの確認事項と2.0.0の利用条件を
確認してください。npmパッケージとプレビューは別々に公開されるため、最新の
プレビューとインストール済みバージョンではデザインが異なる場合があります。

<a id="サポートとライセンス"></a>

## ✓ サポートとライセンス

**商用アプリ・Webサイトでの利用とカスタマイズが可能です。** アプリのソース公開や
画面上のロゴ表示は不要です。配布時には必要な著作権・ライセンス・出典の表示を
維持してください。新条件の対象となるライブラリやテンプレート自体の単独再配布には
書面による許可が必要です。既存のMITライセンスに基づく権利は維持されます。
オープンソースライセンスではありません。
[アプリ利用条件](./LICENSE)と[著作権の案内](./COPYRIGHT.md)を確認してください。

- [バグ報告](https://github.com/lledellebell/peek-carousel-docs/issues)
- [質問・機能提案](https://github.com/lledellebell/peek-carousel-docs/discussions)
- [脆弱性の報告](https://github.com/lledellebell/peek-carousel-docs/blob/main/SECURITY.md)
- [著作権・利用条件](./COPYRIGHT.md) · [アプリ利用条件](./LICENSE)
- [既存のMITライセンス対象資料](./LICENSE-MIT) ·
  [第三者の資料](./THIRD_PARTY_NOTICES.md)

このリポジトリは利用ドキュメント・変更案内・サポートを提供します。ライブラリはnpmからインストールしてください。

## ドキュメントの統計

[![README views](https://hits.sh/github.com/lledellebell/peek-carousel-docs.svg?label=README%20views&color=2458e8)](https://hits.sh/github.com/lledellebell/peek-carousel-docs/)

表示回数はバッジへのリクエスト数であり、ユニーク訪問者数ではありません。画像キャッシュの影響を受ける場合があります。
