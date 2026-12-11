# Zealakit Pattern Input

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Headless behavioral primitives for number, masked, and one-time-code input fields in Vanilla TypeScript, React, Vue, and Svelte.

Status: **`1.0.0-beta.4` — all three fields (number, masked, OTP) work across every adapter.**

> **Note**
> Pattern Input is a focused, headless set of primitives for number, masked, and one-time-code fields. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Date pickers, currency conversion, phone-number metadata, and a validation engine are not implemented.
>
> Pattern Input is not a replacement for a full UI library or design system. Use it when you need accessible input-field behavior without adopting a large kit, or when your current library's fields are hard to restyle.

## Installation

```bash
# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine

# Framework adapters (3-piece install: core + adapter + engine)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vanilla @zealakit/ui-engine
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vue @zealakit/ui-engine
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine
```

## Documentation

- **Full Overview:**
  - [English](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.de-DE.md)
- **Core (`@zealakit/pattern-input`):**
  - [English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.de-DE.md)
- **Vanilla (`@zealakit/pattern-input-vanilla`):**
  - [English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.de-DE.md)
- **React (`@zealakit/pattern-input-react`):**
  - [English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.de-DE.md)
- **Vue (`@zealakit/pattern-input-vue`):**
  - [English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.de-DE.md)
- **Svelte (`@zealakit/pattern-input-svelte`):**
  - [English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.de-DE.md)

## License

MIT © Zealakit
