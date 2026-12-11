# @zealakit/pattern-input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

フレームワーク非依存の Pattern Input 用ヘッドレスカーネルです。純粋な `.` サーフェスと `./attach` の DOM アタッチヘルパーという 2 つの公開エントリーを提供します。

> **Note**
> このパッケージには CSS、クラス名、バリデーションエンジンは含まれません。ヘッドレスなステートマシンとして `@zealakit/pattern-input` を直接使うか、フレームワークアダプターと組み合わせて使用してください。

## Install

```bash
# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine

# Or with a framework adapter (example: React)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
```

`@zealakit/ui-engine`（`^1.0.0-beta.2`）が必須の peer dependency です。

## Status

- エントリー：`.`（純粋な reducer、パーサー、prop getter、コントローラー）および `./attach`（DOM アタッチヘルパー）— 実装済みでコアテストスイートにより検証されています。
- チェック：`tsconfig.pure.json` により純粋なエントリーが DOM 非依存であることを保証しています。

## License

MIT © Zealakit
