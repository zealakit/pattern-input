# @zealakit/pattern-input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Framework-unabhängiger Headless-Kernel für Pattern Input. Er stellt zwei öffentliche Einstiegspunkte bereit — die reine `.`-Oberfläche und die DOM-Attach-Hilfen unter `./attach`.

> **Note**
> Dieses Paket liefert kein CSS, keine Klassen und keine Validierungs-Engine. Nutze `@zealakit/pattern-input` direkt für Headless-Zustandsautomaten oder kombiniere es mit einem Framework-Adapter.

## Install

```bash
# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine

# Or with a framework adapter (example: React)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
```

`@zealakit/ui-engine` (`^1.0.0-beta.3`) ist eine erforderliche Peer-Dependency.

## Status

- Einstiegspunkte: `.` (reine Reducer, Parser, Prop-Getter, Controller) und `./attach` (DOM-Attach-Hilfen) — implementiert und durch die Core-Testsuite abgedeckt.
- Prüfungen: `tsconfig.pure.json` weist nach, dass der reine Einstiegspunkt DOM-frei bleibt.

## License

MIT © Zealakit
