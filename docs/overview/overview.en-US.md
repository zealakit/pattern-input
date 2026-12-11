# Zealakit Pattern Input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Headless behavioral primitives for number, masked, and one-time-code input fields in Vanilla TypeScript, React, Vue, and Svelte.

- **Core** — `@zealakit/pattern-input`, the shared kernel for parsing, formatting, caret state, and the `./attach` DOM binding.
- **Adapters** — one package per framework, exposing the same prop-getter contract.
- **SSR-safe** — importing a package never touches browser globals.

Pattern Input handles formatting, caret and selection, keyboard navigation, clipboard paste, IME composition, and ARIA attributes. It ships no styles and no validation engine: you own the element, the CSS, and the rules.

> **Note**
> Pattern Input is a focused, headless set of primitives for number, masked, and one-time-code fields. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Date pickers, currency conversion, phone-number metadata, and a validation engine are not implemented.
>
> Pattern Input is not a replacement for a full UI library or design system. Use it when you need accessible input-field behavior without adopting a large kit, or when your current library's fields are hard to restyle.

## Which field to use

| Field | Best for | Output type | Key features |
| --- | --- | --- | --- |
| Number | Prices, quantities, decimals, percentages | `number \| null` | Locale separators, step keys, rounding, min/max clamping |
| Masked | Tax IDs, phone numbers, card numbers, license keys | `string` (raw without literals) | Multi-mask alternatives, `selectMask`, custom tokens, `showLiterals` |
| OTP | 2FA codes, SMS verification, PINs | `string` (compacted code) | Per-slot focus/roving `tabindex`, paste distribution, hidden form input |

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/pattern-input` | Headless Core | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md) |
| `@zealakit/pattern-input-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.en-US.md) |
| `@zealakit/pattern-input-react` | React 18 / 19 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.en-US.md) |
| `@zealakit/pattern-input-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.en-US.md) |
| `@zealakit/pattern-input-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md) |

Install core, one adapter for your framework, and `@zealakit/ui-engine` (or just core + `@zealakit/ui-engine` for headless use).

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

This is `1.0.0-beta.4`. All three fields (number, masked, OTP) work in every adapter, with the same prop-getter contract and conformance vectors. The packages ship no styles, no validation engine, and never wrap a plain-text input.

## Behavior

| Capability | Number | Masked | OTP |
| --- | --- | --- | --- |
| Caret survives formatting and paste | Yes | Yes | Yes |
| Paste parsed by the field | Yes | Yes | Yes |
| IME commits once at compositionend | Yes | Yes | Yes |
| Correct mobile inputmode | decimal / numeric | numeric or text | numeric |
| Controlled and uncontrolled modes | Yes | Yes | Yes |
| Undo / redo with caret | Yes | Yes | Yes |
| ARIA (`aria-invalid`, labels, hidden input) | Yes | Yes | Yes |

## Size

Min+gzip per adapter × field, measured with esbuild (`pnpm size`):

| Adapter | Number | Masked | OTP |
| --- | --- | --- | --- |
| vanilla | 8.5 kB | 7.6 kB | 5.6 kB |
| react | 8.7 kB | 7.8 kB | 5.8 kB |
| vue | 8.4 kB | 7.5 kB | 5.6 kB |
| svelte | 8.3 kB | 7.4 kB | 6.9 kB |

## Examples

The [`examples/`](https://github.com/zealakit/pattern-input/tree/main/examples) folder holds runnable integration projects for Vanilla, React, Vue, Svelte, and Next.js. They demonstrate:

- Number input with live locale switching (`de-DE` / `en-US` / `vi-VN`)
- Country-switched phone mask (`US`, `VN`, `UK`) without digit-shifting overflow
- Multi-mask Tax ID (CPF 11-digit / CNPJ 14-digit) and prefix-driven `selectMask` payment card (Visa/MC vs Amex)
- Custom tokens with `showLiterals: "always"`, 6-box OTP form submission, controlled rejection, and blur validation

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Agent Skills

Add the integration skill for your framework to your agent's skills directory:

- [Pattern Input React](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-react.md) — components, controlled state, styling, and Next.js rules.
- [Pattern Input Vue](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vue.md) — components, v-model state, composables, and Nuxt rules.
- [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md) — components, bind:value state, actions, and SvelteKit rules.
- [Pattern Input Vanilla](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vanilla.md) — create* functions, host elements, and lifecycle rules.

## License

MIT © Zealakit
