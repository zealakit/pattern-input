# Zealakit Pattern Input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Primitives ພຶດຕິກຳແບບ headless ສຳລັບຊ່ອງປ້ອນຂໍ້ມູນ number, masked ແລະ one-time-code ໃນ Vanilla TypeScript, React, Vue ແລະ Svelte.

- **Core** — `@zealakit/pattern-input`, kernel ຮ່ວມສຳລັບການ parse, format, ສະຖານະ caret ແລະ ການຜູກ DOM `./attach`.
- **Adapters** — ໜຶ່ງແພັກເກດຕໍ່ໜຶ່ງ framework, ເປີດເຜີຍ contract prop-getter ດຽວກັນ.
- **SSR-safe** — ການ import ແພັກເກດຈະບໍ່ແຕະຕ້ອງ browser globals ເລີຍ.

Pattern Input ຈັດການການ format, caret ແລະ selection, ການນຳທາງດ້ວຍແປ້ນພິມ, ການ paste ຈາກ clipboard, ການປະສົມ IME ແລະ ຄຸນສົມບັດ ARIA. ມັນບໍ່ໄດ້ສົ່ງ style ແລະ ບໍ່ມີ validation engine: ທ່ານເປັນເຈົ້າຂອງ element, CSS ແລະ ກົດເກນເອງ.

> **Note**
> Pattern Input ແມ່ນຊຸດ primitive ແບບ headless ທີ່ສຸມໃສ່ຊ່ອງ number, masked ແລະ one-time-code. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບລັກສະນະໄດ້ເຕັມທີ່. ຕົວເລືອກວັນທີ, ການແປງສະກຸນເງິນ, metadata ເບີໂທລະສັບ ແລະ validation engine ບໍ່ໄດ້ຖືກພັດທະນາໄວ້.
>
> Pattern Input ບໍ່ໄດ້ມາແທນທີ່ UI library ຫຼື design system ທີ່ສົມບູນ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການພຶດຕິກຳຊ່ອງປ້ອນຂໍ້ມູນທີ່ເຂົ້າເຖິງໄດ້ງ່າຍໂດຍບໍ່ຕ້ອງໃຊ້ kit ຂະໜາດໃຫຍ່, ຫຼື ເມື່ອຊ່ອງຂອງ library ປັດຈຸບັນປັບ style ຍາກ.

## Which field to use

| Field | ເໝາະສຳລັບ | ປະເພດຜົນລັບ | ຄຸນສົມບັດຫຼັກ |
| --- | --- | --- | --- |
| Number | ລາຄາ, ຈຳນວນ, ທົດສະນິຍົມ, ເປີເຊັນ | `number \| null` | ຕົວຂັ້ນຕາມ locale, ປຸ່ມເພີ່ມ/ຫຼຸດ, ການປັດເສດ, ຈຳກັດ min/max |
| Masked | ເລກພາສີ, ເບີໂທ, ເລກບັດ, license key | `string` (ຄ່າດິບບໍ່ມີຕົວອັກສອນຄົງທີ່) | ຫຼາຍ mask ໃຫ້ເລືອກ, `selectMask`, token ກຳນົດເອງ, `showLiterals` |
| OTP | ລະຫັດ 2FA, ຢືນຢັນ SMS, PIN | `string` (ລະຫັດທີ່ລວມແລ້ວ) | ໂຟກັສແຕ່ລະຊ່ອງ / roving `tabindex`, ແຈກຢາຍເມື່ອ paste, hidden form input |

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/pattern-input` | Headless Core | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.lo-LA.md) |
| `@zealakit/pattern-input-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.lo-LA.md) |
| `@zealakit/pattern-input-react` | React 18 / 19 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.lo-LA.md) |
| `@zealakit/pattern-input-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.lo-LA.md) |
| `@zealakit/pattern-input-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.lo-LA.md) |

ຕິດຕັ້ງ core, ໜຶ່ງ adapter ສຳລັບ framework ຂອງທ່ານ ແລະ `@zealakit/ui-engine` (ຫຼື ພຽງແຕ່ core + `@zealakit/ui-engine` ສຳລັບການໃຊ້ແບບ headless).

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

ນີ້ແມ່ນ `1.0.0-beta.5`. ທັງສາມຊ່ອງ (number, masked, OTP) ເຮັດວຽກໃນທຸກ adapter ດ້ວຍ contract prop-getter ແລະ conformance vectors ດຽວກັນ. ແພັກເກດບໍ່ໄດ້ສົ່ງ style, ບໍ່ມີ validation engine ແລະ ບໍ່ຫໍ່ plain-text input.

## Behavior

| Capability | Number | Masked | OTP |
| --- | --- | --- | --- |
| Caret ຄົງຢູ່ຫຼັງການ format ແລະ paste | Yes | Yes | Yes |
| ການ paste ຖືກ parse ໂດຍຊ່ອງ | Yes | Yes | Yes |
| IME commit ຄັ້ງດຽວທີ່ compositionend | Yes | Yes | Yes |
| inputmode ຖືກຕ້ອງເທິງມືຖື | decimal / numeric | numeric ຫຼື text | numeric |
| ໂໝດ controlled ແລະ uncontrolled | Yes | Yes | Yes |
| Undo / redo ພ້ອມ caret | Yes | Yes | Yes |
| ARIA (`aria-invalid`, labels, hidden input) | Yes | Yes | Yes |

## Size

Min+gzip ຕໍ່ adapter × field, ວັດແທກດ້ວຍ esbuild (`pnpm size`):

| Adapter | Number | Masked | OTP |
| --- | --- | --- | --- |
| vanilla | 8.5 kB | 7.6 kB | 5.6 kB |
| react | 8.7 kB | 7.8 kB | 5.8 kB |
| vue | 8.4 kB | 7.5 kB | 5.6 kB |
| svelte | 8.3 kB | 7.4 kB | 6.9 kB |

## Examples

ໂຟນເດີ [`examples/`](https://github.com/zealakit/pattern-input/tree/main/examples) ມີໂປຣເຈັກການເຊື່ອມຕໍ່ທີ່ຮັນໄດ້ສຳລັບ Vanilla, React, Vue, Svelte ແລະ Next.js. ພວກມັນສະແດງໃຫ້ເຫັນ:

- ການປ້ອນຕົວເລກພ້ອມປ່ຽນ locale ແບບສົດ (`de-DE` / `en-US` / `vi-VN`)
- ໜ້າກາກເບີໂທຕາມປະເທດ (`US`, `VN`, `UK`) ໂດຍບໍ່ເລື່ອນຕົວເລກເມື່ອເກີນ
- ລະຫັດພາສີຫຼາຍ mask (CPF 11 ຫຼັກ / CNPJ 14 ຫຼັກ) ແລະ ບັດຊຳລະເງິນທີ່ໃຊ້ `selectMask` ຕາມຄຳນຳໜ້າ (Visa/MC ກັບ Amex)
- Token ກຳນົດເອງກັບ `showLiterals: "always"`, ການສົ່ງຟອມ OTP 6 ຊ່ອງ, ການປະຕິເສດໃນ controlled mode ແລະ ການກວດສອບເມື່ອ blur

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Agent Skills

ເພີ່ມ skill ການເຊື່ອມຕໍ່ສຳລັບ framework ຂອງທ່ານໃສ່ໂຟນເດີ skills ຂອງ agent:

- [Pattern Input React](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-react.md) — components, controlled state, styling ແລະ ກົດ Next.js.
- [Pattern Input Vue](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vue.md) — components, v-model state, composables ແລະ ກົດ Nuxt.
- [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md) — components, bind:value state, actions ແລະ ກົດ SvelteKit.
- [Pattern Input Vanilla](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vanilla.md) — ຟັງຊັນ create*, host elements ແລະ ກົດ lifecycle.

## License

MIT © Zealakit
