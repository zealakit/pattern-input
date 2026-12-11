# Zealakit Pattern Input

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

[English](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md) · [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.vi-VN.md) · [中文](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.zh-CN.md) · [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ru-RU.md) · [Español](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.es-ES.md) · [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ja-JP.md) · [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.lo-LA.md) · [Français](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.fr-FR.md) · [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.de-DE.md)

Headless behavioral primitives for number, masked, and one-time-code input fields in Vanilla TypeScript, React, Vue, and Svelte.

Status: **`1.0.0-beta.4` — all three fields (number, masked, OTP) work across every adapter.**

> **Note**
> Pattern Input is a focused, headless set of primitives for number, masked, and one-time-code fields. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Date pickers, currency conversion, phone-number metadata, and a validation engine are not implemented.
>
> Pattern Input is not a replacement for a full UI library or design system. Use it when you need accessible input-field behavior without adopting a large kit, or when your current library's fields are hard to restyle.

## Highlights

- **Core**: `@zealakit/pattern-input` provides the shared kernel for parsing, formatting, caret state, and the `./attach` DOM binding.
- **Adapters**: One package per framework (React, Vue, Svelte, Vanilla) exposing the same prop-getter contract.
- **SSR-safe**: Importing any package never touches browser globals.

## Quick Install

```bash
# With a framework adapter (3-piece install: core + adapter + engine)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vanilla @zealakit/ui-engine
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vue @zealakit/ui-engine
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine

# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine
```

## Packages

- [`@zealakit/pattern-input`](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md) — Headless kernel (`.` pure entry and `./attach` DOM binding).
- [`@zealakit/pattern-input-vanilla`](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.en-US.md) — Vanilla JS / TS adapter.
- [`@zealakit/pattern-input-react`](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.en-US.md) — React 18 / 19 adapter.
- [`@zealakit/pattern-input-vue`](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.en-US.md) — Vue 3.5+ adapter.
- [`@zealakit/pattern-input-svelte`](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md) — Svelte 5 adapter.

---

### 👉 [Read full documentation](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md)

---

## License

MIT. See [LICENSE](https://github.com/zealakit/pattern-input/blob/main/LICENSE).
