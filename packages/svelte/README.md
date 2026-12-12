# @zealakit/pattern-input-svelte

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md) · [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.vi-VN.md) · [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.zh-CN.md) · [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ru-RU.md) · [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.es-ES.md) · [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ja-JP.md) · [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.lo-LA.md) · [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.fr-FR.md) · [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.de-DE.md)

Factories, actions, and components for number, masked, and one-time-code fields in Svelte 5.

> **Note**
> Pattern Input is a focused, headless set of primitives for number, masked, and one-time-code fields. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Date pickers, currency conversion, phone-number metadata, and a validation engine are not implemented.
>
> Pattern Input is not a replacement for a full UI library or design system. Use it when you need accessible input-field behavior without adopting a large kit, or when your current library's fields are hard to restyle.

## Quick Install & Usage

```bash
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine
```

```svelte
<script lang="ts">
  import { NumberInput } from "@zealakit/pattern-input-svelte";

  let amount = $state<number | null>(null);
</script>

<NumberInput bind:value={amount} id="price" options={{ maximumFractionDigits: 2 }} />
```

---

### 👉 [Read full documentation](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md)

---

## License

MIT. See [LICENSE](https://github.com/zealakit/pattern-input/blob/main/LICENSE).
