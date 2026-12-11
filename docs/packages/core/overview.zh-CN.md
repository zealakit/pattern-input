# @zealakit/pattern-input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Pattern Input 的与框架无关的无头内核。它对外暴露两个公共入口——纯 `.` 入口与 `./attach` 的 DOM 绑定辅助入口。

> **Note**
> 本包不提供 CSS、不提供类名，也不内置校验引擎。你可以直接使用 `@zealakit/pattern-input` 的无头状态机，或搭配框架适配器使用。

## Install

```bash
# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine

# Or with a framework adapter (example: React)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
```

`@zealakit/ui-engine`（`^1.0.0-beta.2`）为必需的对等依赖（peer dependency）。

## Status

- 入口：`.`（纯 reducer、解析器、prop getter、控制器）与 `./attach`（DOM 绑定辅助入口）——已实现并由核心测试覆盖。
- 检查：`tsconfig.pure.json` 证明纯入口不依赖 DOM。

## License

MIT © Zealakit
