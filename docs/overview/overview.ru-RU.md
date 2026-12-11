# Zealakit Pattern Input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Headless-примитивы поведения для полей ввода number, masked и one-time-code в Vanilla TypeScript, React, Vue и Svelte.

- **Core** — `@zealakit/pattern-input`, общее ядро для парсинга, форматирования, состояния каретки и привязки DOM `./attach`.
- **Adapters** — отдельный пакет для каждого фреймворка с единым контрактом prop-getter.
- **SSR-safe** — импорт пакета никогда не обращается к глобальным объектам браузера.

Pattern Input отвечает за форматирование, каретку и выделение, навигацию с клавиатуры, вставку из буфера обмена, IME-композицию и атрибуты ARIA. Библиотека не поставляет стили и движок валидации: элемент, CSS и правила остаются на вашей стороне.

> **Note**
> Pattern Input — это сфокусированный набор headless-примитивов для полей number, masked и one-time-code. Он не содержит CSS и не рендерит стилизованную разметку, оставляя полный контроль над визуалом. Выбор даты, конвертация валют, метаданные телефонных номеров и движок валидации не реализованы.
>
> Pattern Input не заменяет полноценную UI-библиотеку или дизайн-систему. Используйте его, когда нужно доступное поведение полей ввода без подключения крупного UI-кита, либо когда поля текущей библиотеки сложно перестилизовать.

## Which field to use

| Поле | Лучше всего для | Тип вывода | Ключевые возможности |
| --- | --- | --- | --- |
| Number | Цены, количества, десятичные числа, проценты | `number \| null` | Локальные разделители, шаг клавишами, округление, ограничение min/max |
| Masked | ИНН, номера телефонов, номера карт, лицензионные ключи | `string` (сырое значение без литералов) | Несколько масок, `selectMask`, пользовательские токены, `showLiterals` |
| OTP | Коды 2FA, SMS-подтверждение, PIN-коды | `string` (сжатый код) | Фокус по слотам / roving `tabindex`, распределение при вставке, скрытое поле формы |

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/pattern-input` | Headless Core | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.ru-RU.md) |
| `@zealakit/pattern-input-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.ru-RU.md) |
| `@zealakit/pattern-input-react` | React 18 / 19 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.ru-RU.md) |
| `@zealakit/pattern-input-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.ru-RU.md) |
| `@zealakit/pattern-input-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ru-RU.md) |

Установите core, адаптер для вашего фреймворка и `@zealakit/ui-engine` (или только core + `@zealakit/ui-engine` для headless-использования).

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

Текущая версия — `1.0.0-beta.4`. Все три поля (number, masked, OTP) работают в каждом адаптере с единым контрактом prop-getter и векторами соответствия. Пакеты не поставляют стили, не содержат движок валидации и никогда не оборачивают обычный текстовый input.

## Behavior

| Capability | Number | Masked | OTP |
| --- | --- | --- | --- |
| Сохранение каретки при форматировании и вставке | Yes | Yes | Yes |
| Парсинг вставки самим полем | Yes | Yes | Yes |
| IME фиксируется один раз на compositionend | Yes | Yes | Yes |
| Корректный inputmode на мобильных | decimal / numeric | numeric или text | numeric |
| Режимы controlled и uncontrolled | Yes | Yes | Yes |
| Undo / redo с сохранением каретки | Yes | Yes | Yes |
| ARIA (`aria-invalid`, метки, скрытый input) | Yes | Yes | Yes |

## Size

Min+gzip для каждой пары адаптер × поле, измерено через esbuild (`pnpm size`):

| Adapter | Number | Masked | OTP |
| --- | --- | --- | --- |
| vanilla | 8.5 kB | 7.6 kB | 5.6 kB |
| react | 8.7 kB | 7.8 kB | 5.8 kB |
| vue | 8.4 kB | 7.5 kB | 5.6 kB |
| svelte | 8.3 kB | 7.4 kB | 6.9 kB |

## Examples

Каталог [`examples/`](https://github.com/zealakit/pattern-input/tree/main/examples) содержит запускаемые проекты интеграции для Vanilla, React, Vue, Svelte и Next.js. Они демонстрируют:

- Числовой ввод с переключением locale на лету (`de-DE` / `en-US` / `vi-VN`)
- Телефонную маску с выбором страны (`US`, `VN`, `UK`) без сдвига кода при лишних цифрах
- Мультимаску ИНН (CPF 11 цифр / CNPJ 14 цифр) и выбор маски карты по префиксу через `selectMask` (Visa/MC и Amex)
- Пользовательские токены с `showLiterals: "always"`, отправку формы с 6-ячеечным OTP, отклонение в controlled-режиме и валидацию при blur

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Agent Skills

Добавьте навык интеграции для вашего фреймворка в каталог skills вашего агента:

- [Pattern Input React](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-react.md) — компоненты, controlled-состояние, стилизация и правила Next.js.
- [Pattern Input Vue](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vue.md) — компоненты, v-model, composables и правила Nuxt.
- [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md) — компоненты, bind:value, actions и правила SvelteKit.
- [Pattern Input Vanilla](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vanilla.md) — функции create*, host-элементы и правила жизненного цикла.

## License

MIT © Zealakit
