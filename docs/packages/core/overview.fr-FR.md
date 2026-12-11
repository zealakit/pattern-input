# @zealakit/pattern-input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Noyau headless indépendant des frameworks pour Pattern Input. Il expose deux points d'entrée publics : la surface pure `.` et les utilitaires d'attachement DOM sur `./attach`.

> **Note**
> Ce paquet ne fournit aucun CSS, aucune classe et aucun moteur de validation. Utilisez `@zealakit/pattern-input` directement pour des machines à états headless, ou associez-le à un adaptateur de framework.

## Install

```bash
# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine

# Or with a framework adapter (example: React)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
```

`@zealakit/ui-engine` (`^1.0.0-beta.2`) est une peer dependency requise.

## Status

- Points d'entrée : `.` (réducteurs purs, analyseurs, prop getters, contrôleur) et `./attach` (utilitaires d'attachement DOM) — implémentés et couverts par la suite de tests core.
- Vérifications : `tsconfig.pure.json` prouve que le point d'entrée pur reste sans dépendance au DOM.

## License

MIT © Zealakit
