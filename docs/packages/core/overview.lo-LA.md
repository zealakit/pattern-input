# @zealakit/pattern-input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Kernel ແບບ headless ທີ່ບໍ່ຂຶ້ນກັບ framework ສຳລັບ Pattern Input. ມັນເປີດເຜີຍສອງ entry ສາທາລະນະ — ພື້ນຜິວ `.` ທີ່ບໍລິສຸດ ແລະ ຕົວຊ່ວຍເຊື່ອມ DOM ທີ່ `./attach`.

> **Note**
> ແພັກເກດນີ້ບໍ່ໄດ້ສົ່ງ CSS, ບໍ່ມີ class ແລະ ບໍ່ມີ validation engine. ໃຊ້ `@zealakit/pattern-input` ໂດຍກົງສຳລັບ headless state machines, ຫຼື ຈັບຄູ່ກັບ framework adapter.

## Install

```bash
# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine

# Or with a framework adapter (example: React)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
```

`@zealakit/ui-engine` (`^1.0.0-beta.3`) ແມ່ນ peer dependency ທີ່ຈຳເປັນ.

## Status

- Entries: `.` (pure reducers, parsers, prop getters, controller) ແລະ `./attach` (DOM attach helpers) — ພັດທະນາສຳເລັດແລ້ວ ແລະ ກວມເອົາໂດຍຊຸດທົດສອບ core.
- Checks: `tsconfig.pure.json` ພິສູດວ່າ pure entry ບໍ່ຂຶ້ນກັບ DOM.

## License

MIT © Zealakit
