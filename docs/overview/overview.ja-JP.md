# Zealakit Pattern Input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Vanilla TypeScript、React、Vue、Svelte 向けの number、masked、one-time-code（OTP）入力フィールド用ヘッドレス動作プリミティブです。

- **Core** — `@zealakit/pattern-input`：パース、フォーマット、キャレット状態、`./attach` DOM バインディングを担う共有カーネル。
- **Adapters** — フレームワークごとに 1 パッケージを提供し、共通の prop-getter 契約を公開します。
- **SSR セーフ** — パッケージのインポート時にブラウザグローバルへ一切アクセスしません。

Pattern Input はフォーマット、キャレットと選択範囲、キーボード操作、クリップボードの貼り付け、IME 変換、ARIA 属性を処理します。スタイルやバリデーションエンジンは同梱せず、要素・CSS・ルールはすべて利用者が管理します。

> **Note**
> Pattern Input は number、masked、one-time-code フィールドに特化したヘッドレスプリミティブ集です。CSS を含まずスタイル付きマークアップも描画しないため、見た目を完全に制御できます。日付ピッカー、通貨換算、電話番号メタデータ、バリデーションエンジンは実装していません。
>
> Pattern Input はフル機能の UI ライブラリやデザインシステムの代替ではありません。大きなキットを導入せずにアクセシブルな入力フィールドの振る舞いが必要な場合や、既存ライブラリの入力欄が再スタイルしにくい場合に使用してください。

## Which field to use

| フィールド | 用途 | 出力型 | 主な機能 |
| --- | --- | --- | --- |
| Number | 価格、数量、小数、パーセンテージ | `number \| null` | ロケール区切り文字、ステップキー、丸め処理、min/max 制限 |
| Masked | 納税者番号、電話番号、カード番号、ライセンスキー | `string`（リテラルを除いた生値） | マルチマスク切り替え、`selectMask`、カスタムトークン、`showLiterals` |
| OTP | 2FA コード、SMS 認証、PIN | `string`（結合されたコード） | スロット単位のフォーカス・roving `tabindex`、貼り付け分配、フォーム用 hidden input |

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/pattern-input` | Headless Core | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ja-JP.md) |
| `@zealakit/pattern-input-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.ja-JP.md) |
| `@zealakit/pattern-input-react` | React 18 / 19 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.ja-JP.md) |
| `@zealakit/pattern-input-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.ja-JP.md) |
| `@zealakit/pattern-input-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ja-JP.md) |

core、お使いのフレームワーク用アダプター、`@zealakit/ui-engine` をインストールしてください（ヘッドレス利用の場合は core + `@zealakit/ui-engine` のみ）。

## Installation

```bash
# React
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine

# Vue
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vue @zealakit/ui-engine

# Svelte
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine

# Vanilla
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vanilla @zealakit/ui-engine

# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine
```

## Status

現在のバージョンは `1.0.0-beta.5` です。3 種類のフィールド（number、masked、OTP）すべてが全アダプターで動作し、同じ prop-getter 契約と適合性テストベクターを備えています。パッケージはスタイルを含まず、バリデーションエンジンも持たず、通常のテキスト input をラップすることもありません。

## Behavior

| Capability | Number | Masked | OTP |
| --- | --- | --- | --- |
| フォーマットや貼り付け後もキャレット位置を維持 | Yes | Yes | Yes |
| 貼り付け内容をフィールド側でパース | Yes | Yes | Yes |
| IME は compositionend 時に 1 回だけ確定 | Yes | Yes | Yes |
| モバイルで適切な inputmode を設定 | decimal / numeric | numeric または text | numeric |
| controlled モードと uncontrolled モード | Yes | Yes | Yes |
| キャレット位置を保持した Undo / Redo | Yes | Yes | Yes |
| ARIA（`aria-invalid`、ラベル、hidden input） | Yes | Yes | Yes |

## Size

アダプター × フィールドごとの min+gzip サイズ（esbuild 計測、`pnpm size`）：

| Adapter | Number | Masked | OTP |
| --- | --- | --- | --- |
| vanilla | 8.5 kB | 7.6 kB | 5.6 kB |
| react | 8.7 kB | 7.8 kB | 5.8 kB |
| vue | 8.4 kB | 7.5 kB | 5.6 kB |
| svelte | 8.3 kB | 7.4 kB | 6.9 kB |

## Examples

[`examples/`](https://github.com/zealakit/pattern-input/tree/main/examples) フォルダには Vanilla、React、Vue、Svelte、Next.js 向けの実行可能な統合プロジェクトがあります。以下を実演しています：

- リアルタイムのロケール切り替え付き数値入力（`de-DE` / `en-US` / `vi-VN`）
- 国別切り替えの電話番号マスク（`US`、`VN`、`UK`）による桁あふれ時のズレ防止
- マルチマスク納税者番号（CPF 11 桁 / CNPJ 14 桁）およびプレフィックスに応じた `selectMask` カード切り替え（Visa/MC と Amex）
- `showLiterals: "always"` を使ったカスタムトークン、6 桁 OTP フォーム送信、controlled での入力拒否、blur 時バリデーション

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Agent Skills

お使いのフレームワーク向け統合スキルをエージェントの skills ディレクトリに追加してください：

- [Pattern Input React](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-react.md) — コンポーネント、controlled 状態、スタイリング、Next.js ルール。
- [Pattern Input Vue](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vue.md) — コンポーネント、v-model 状態、composable、Nuxt ルール。
- [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md) — コンポーネント、bind:value 状態、action、SvelteKit ルール。
- [Pattern Input Vanilla](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vanilla.md) — create* 関数、ホスト要素、ライフサイクルルール。

## License

MIT © Zealakit
