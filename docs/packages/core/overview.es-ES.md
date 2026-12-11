# @zealakit/pattern-input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Núcleo headless independiente de frameworks para Pattern Input. Expone dos entradas públicas: la superficie pura `.` y los helpers de enlace DOM en `./attach`.

> **Note**
> Este paquete no incluye CSS, clases ni motor de validación. Usa `@zealakit/pattern-input` directamente para máquinas de estado headless, o combínalo con un adaptador de framework.

## Install

```bash
# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine

# Or with a framework adapter (example: React)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
```

`@zealakit/ui-engine` (`^1.0.0-beta.2`) es una dependencia peer obligatoria.

## Status

- Entradas: `.` (reducers puros, parsers, prop getters, controlador) y `./attach` (helpers de enlace DOM) — implementadas y cubiertas por la suite de pruebas de core.
- Comprobaciones: `tsconfig.pure.json` demuestra que la entrada pura permanece libre de DOM.

## License

MIT © Zealakit
