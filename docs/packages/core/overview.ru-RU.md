# @zealakit/pattern-input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Независимое от фреймворков headless-ядро Pattern Input. Пакет предоставляет две публичные точки входа — чистую поверхность `.` и вспомогательные функции привязки к DOM в `./attach`.

> **Note**
> Этот пакет не содержит CSS, классов и движка валидации. Используйте `@zealakit/pattern-input` напрямую для headless-конечных автоматов или в паре с адаптером фреймворка.

## Install

```bash
# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine

# Or with a framework adapter (example: React)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
```

`@zealakit/ui-engine` (`^1.0.0-beta.3`) является обязательной peer-зависимостью.

## Status

- Точки входа: `.` (чистые редюсеры, парсеры, prop-геттеры, контроллер) и `./attach` (помощники привязки к DOM) — реализованы и покрыты основным набором тестов.
- Проверки: `tsconfig.pure.json` подтверждает, что чистая точка входа не зависит от DOM.

## License

MIT © Zealakit
