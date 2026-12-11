# @zealakit/pattern-input-vue

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.en-US.md) · [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.vi-VN.md) · [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.zh-CN.md) · [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.ru-RU.md) · [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.es-ES.md) · [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.ja-JP.md) · [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.lo-LA.md) · [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.fr-FR.md) · [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.de-DE.md)

Composables and render-function components for number, masked, and one-time-code fields in Vue 3.5+.

> **Note**
> Pattern Input is a focused, headless set of primitives for number, masked, and one-time-code fields. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Date pickers, currency conversion, phone-number metadata, and a validation engine are not implemented.
>
> Pattern Input is not a replacement for a full UI library or design system. Use it when you need accessible input-field behavior without adopting a large kit, or when your current library's fields are hard to restyle.

## Quick Install & Usage

```bash
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vue @zealakit/ui-engine
```

```vue
<script setup lang="ts">
import { ref } from "vue";
import { NumberInput } from "@zealakit/pattern-input-vue";

const amount = ref<number | null>(null);
</script>

<template>
  <NumberInput v-model="amount" id="price" placeholder="1,234.56" :options="{ min: 0 }" />
</template>
```

---

### 👉 [Read full documentation](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.en-US.md)

---

## License

MIT. See [LICENSE](https://github.com/zealakit/pattern-input/blob/main/LICENSE).
