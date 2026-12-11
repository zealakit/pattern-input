# @zealakit/pattern-input-react

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.en-US.md) · [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.vi-VN.md) · [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.zh-CN.md) · [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.ru-RU.md) · [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.es-ES.md) · [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.ja-JP.md) · [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.lo-LA.md) · [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.fr-FR.md) · [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.de-DE.md)

Hooks and thin components for number, masked, and one-time-code fields in React 18 and 19.

> **Note**
> Pattern Input is a focused, headless set of primitives for number, masked, and one-time-code fields. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Date pickers, currency conversion, phone-number metadata, and a validation engine are not implemented.
>
> Pattern Input is not a replacement for a full UI library or design system. Use it when you need accessible input-field behavior without adopting a large kit, or when your current library's fields are hard to restyle.

## Quick Install & Usage

```bash
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
```

```tsx
import { NumberInput } from "@zealakit/pattern-input-react";

<NumberInput id="price" placeholder="1,234.56" maximumFractionDigits={2} min={0} />;
```

---

### 👉 [Read full documentation](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.en-US.md)

---

## License

MIT. See [LICENSE](https://github.com/zealakit/pattern-input/blob/main/LICENSE).
