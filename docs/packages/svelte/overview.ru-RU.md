# @zealakit/pattern-input-svelte

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Фабрики, actions и компоненты для полей number, masked и one-time-code в Svelte 5.

> **Note**
> Этот пакет не содержит CSS, классов и движка валидации. Он подключает поведение к элементам, которыми вы владеете; стили и правила остаются под вашим полным контролем.

## Install

```bash
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine
```

`@zealakit/pattern-input` и `@zealakit/ui-engine` (`^1.0.0-beta.3`) являются обязательными peer-зависимостями.

## Number input

### Quick start

```svelte
<script lang="ts">
  import { NumberInput, createNumberInput, fieldAction } from "@zealakit/pattern-input-svelte";

  let amount = $state<number | null>(null);
  const field = createNumberInput(() => ({ maximumFractionDigits: 2 }));
  $effect.pre(() => { field.sync(); });
  const props = $derived.by(() => { void $field; return field.getInputProps({ id: "price" }); });
</script>

<NumberInput bind:value={amount} id="price-comp" options={{ maximumFractionDigits: 2 }} />
<input {...props} use:fieldAction={field} />
```

### NumberOptions

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `locale` | `string` | `"en-US"` (`.`, `,`) | Локаль, используемая один раз для получения разделителей через `Intl.NumberFormat`. |
| `decimalSeparator` | `string` | Из `locale` | Явный символ десятичного разделителя (переопределяет `locale`). |
| `groupSeparator` | `string` | Из `locale` | Символ разделителя разрядов. Передайте `""` для отключения. |
| `minimumFractionDigits` | `number` | `0` | Минимальное количество знаков после запятой при фиксации. |
| `maximumFractionDigits` | `number` | `20` | Максимум знаков после запятой при вводе или округлении при фиксации. |
| `rounding` | `"truncate" \| "round-half-up" \| "round-half-even"` | `"round-half-up"` | Режим округления при фиксации, если `value` превышает `maximumFractionDigits`. |
| `min` | `number` | `—` | Минимально допустимое числовое значение. |
| `max` | `number` | `—` | Максимально допустимое числовое значение. |
| `step` | `number` | `1` | Шаг изменения для `ArrowUp` / `ArrowDown`. |
| `largeStep` | `number` | `step * 10` | Большой шаг для `PageUp` / `PageDown`. |
| `allowNegative` | `boolean` | `min === undefined \| min < 0` | Разрешены ли отрицательные числа и клавиша `-`. |
| `clampBehavior` | `"blur" \| "none"` | `"blur"` | `"blur"` ограничивает `[min, max]` при фиксации; `"none"` сохраняет значение и ставит `invalid`. |
| `validate` | `(value, ctx) => boolean \| string \| undefined` | `—` | Пользовательский колбэк валидации при фиксации (`false` или строка ставят `invalid`). |
| `invalid` | `boolean` | `false` | Принудительно устанавливает `aria-invalid="true"` извне. |
| `describedBy` | `string` | `—` | Передаётся в `aria-describedby`. |
| `required` | `boolean` | `false` | Передаётся в `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | Отключает взаимодействие с полем. |
| `readOnly` | `boolean` | `false` | Запрещает редактирование, сохраняя фокус и выделение. |
| `value` | `number \| null` | `—` | Значение в controlled-режиме (даже `null` включает controlled). |
| `defaultValue` | `number \| null` | `null` | Начальное значение для uncontrolled-режима. |
| `onValueChange` | `(change: ValueChange<number \| null>) => void` | `—` | Вызывается с `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Вызывается при изменении `status`. |

## Masked input

### Quick start

```svelte
<script lang="ts">
  import { MaskedInput, createMaskedInput, fieldAction } from "@zealakit/pattern-input-svelte";

  let tax = $state("");
  const card = createMaskedInput(() => ({
    mask: ["9999 9999 9999 9999", "9999 999999 99999"],
    selectMask: (raw) => (/^3[47]/.test(raw) ? 1 : 0),
  }));
  $effect.pre(() => { card.sync(); });
  const cardProps = $derived.by(() => { void $card; return card.getInputProps({ id: "card" }); });
</script>

<MaskedInput bind:value={tax} id="tax" options={{ mask: "999.999.999-99" }} />
<input {...cardProps} use:fieldAction={card} />
```

### Mask pattern syntax

| Токен | Соответствие | Пример |
| --- | --- | --- |
| `9` | Одна ASCII-цифра `[0-9]` | `"999-999"` |
| `a` | Одна ASCII-буква `[A-Za-z]` | `"aaa-999"` |
| `*` | Один буквенно-цифровой символ `[A-Za-z0-9]` | `"****"` |
| `\x` | Экранированный литерал (`\9`, `\a`, `\*`, `\[`, `\{`, `\\`) | `"\9-999"` |
| `[...]` | Необязательная секция; пропуск не мешает статусу `complete` | `"(999) 999-9999[ x999]"` |
| `{n}`, `{n,m}`, `{n,}` | Повтор предыдущего токена (`{n,}` ограничен 64 слотами) | `"9{4}-9{2,4}"` |
| Пользовательский ключ | Один символ из `tokens` с `{ test, transform? }` | `"AA-9999-HH"` |

### MaskedOptions

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `mask` | `string \| readonly string[]` | **required** | Строка шаблона или упорядоченный массив альтернативных шаблонов. |
| `tokens` | `Record<string, MaskTokenDefinition>` | `{}` | Пользовательские определения односимвольных токенов (`{ test: RegExp, transform?: "upper" \| "lower" }`). |
| `selectMask` | `(raw: string, alternatives: readonly string[]) => number` | `—` | Селектор с индексом от 0 для массива `mask`. Выход за пределы откатывается к первому совпадению. |
| `showLiterals` | `"filled" \| "always"` | `"filled"` | `"always"` отображает весь шаблон маски с помощью `placeholderChar`. |
| `placeholderChar` | `string` | `"_"` | Символ-заполнитель для пустых слотов при `showLiterals: "always"`. |
| `inputMode` | `"text" \| "numeric"` | Авто | По умолчанию `"numeric"`, если все слоты принимают только цифры. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Пользовательский колбэк валидации при фиксации (`ctx` содержит `status` и `formattedValue`). |
| `invalid` | `boolean` | `false` | Принудительно устанавливает `aria-invalid="true"` извне. |
| `describedBy` | `string` | `—` | Передаётся в `aria-describedby`. |
| `required` | `boolean` | `false` | Передаётся в `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | Отключает взаимодействие с полем. |
| `readOnly` | `boolean` | `false` | Запрещает редактирование, сохраняя фокус и выделение. |
| `value` | `string` | `—` | Сырое значение в controlled-режиме (без литералов). |
| `defaultValue` | `string` | `""` | Начальное сырое значение для uncontrolled-режима. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | Вызывается с `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Вызывается при изменении `status`. |

### Phone, multi-mask, and custom token recipes

Выбирайте подходящую стратегию шаблона для каждого формата. Не смешивайте неоднозначные телефонные маски одинакового типа вроде `["(999) 999-9999", "+9 (999) 999-9999"]` в одном поле: ввод 11-й цифры сдвинет код региона в код страны. Вместо этого переключайте один точный `mask` для выбранной страны.

```ts
// 1. Phone (single mask per selected country — never stack ambiguous lengths)
const PHONE_MASKS = { US: "(999) 999-9999", VN: "9999 999 999" };

// 2. Multi-mask by length (CPF 11 digits / CNPJ 14 digits)
const taxMask = ["999.999.999-99", "99.999.999/9999-99"];

// 3. Prefix-driven selectMask (Amex 4-6-5 vs Standard 4-4-4-4)
const cardOptions = {
  mask: ["9999 9999 9999 9999", "9999 999999 99999"],
  selectMask: (raw: string) => (/^3[47]/.test(raw) ? 1 : 0),
};

// 4. Always-visible template + custom uppercase tokens
const licenseOptions = {
  mask: "AA-9999-HH",
  tokens: {
    A: { test: /[A-Za-z]/, transform: "upper" as const },
    H: { test: /[0-9A-Fa-f]/, transform: "upper" as const },
  },
  showLiterals: "always" as const,
  placeholderChar: "_",
};
```

## One-time code (OTP)

### Quick start

```svelte
<script lang="ts">
  import { InputOTP } from "@zealakit/pattern-input-svelte";

  let code = $state("");
</script>

<InputOTP maxLength={6} bind:value={code} name="code" label="Verification code">
  <InputOTP.Group>
    <InputOTP.Slot index={0} />
    <InputOTP.Slot index={1} />
    <InputOTP.Slot index={2} />
  </InputOTP.Group>
  <InputOTP.Separator>-</InputOTP.Separator>
  <InputOTP.Group>
    <InputOTP.Slot index={3} />
    <InputOTP.Slot index={4} />
    <InputOTP.Slot index={5} />
  </InputOTP.Group>
</InputOTP>
```

### OtpOptions

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `length` / `maxLength` | `number` | **required** | Число слотов OTP (`1..32`). Компоненты используют `maxLength`, фабрики — `length`. |
| `type` | `"numeric" \| "alphanumeric"` | `"numeric"` | Допустимый класс символов для каждого слота. |
| `transform` | `"upper" \| "lower"` | `—` | Преобразование регистра при `type: "alphanumeric"`. |
| `autocomplete` | `"one-time-code" \| "off"` | `"one-time-code"` | Применяется к слоту 0 для автозаполнения SMS/ОС. |
| `name` | `string` | `—` | Имя поля формы для скрытого агрегирующего `<input>`. |
| `label` | `string` | `—` | Атрибут `aria-label` группы. |
| `labelledBy` | `string` | `—` | Атрибут `aria-labelledby` группы. |
| `describedBy` | `string` | `—` | Передаётся в `aria-describedby` группы. |
| `slotLabel` | `(index: number, length: number) => string` | `Character i of n` | Генератор доступной метки для каждого слота. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Пользовательский колбэк валидации при фиксации. |
| `invalid` | `boolean` | `false` | Помечает группу и слоты `aria-invalid="true"`. |
| `disabled` | `boolean` | `false` | Отключает все слоты ввода. |
| `required` | `boolean` | `false` | Помечает слоты как обязательные. |
| `value` | `string` | `—` | Строка OTP в controlled-режиме. |
| `defaultValue` | `string` | `""` | Начальная строка OTP для uncontrolled-режима. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | Вызывается с `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Вызывается при изменении `status`. |

## Controlled mode and validation

Передайте `value` и `onValueChange` для управления полем. `onValueChange` получает `{ value, formattedValue, status, reason }`, где `reason` — `"input" | "paste" | "delete" | "step" | "commit" | "reset" | "undo" | "redo" | "programmatic"`. Если не обновить `value`, изменение отклоняется с сохранением одобренного текста и каретки.

`status` имеет значение `"empty" | "incomplete" | "complete" | "invalid"`. Незаполненные поля никогда не помечаются как invalid; `validate` запускается при фиксации (`Enter` или blur), а возврат `false` или строки устанавливает `status = "invalid"` и `aria-invalid="true"`. Свяжите `describedBy` с id элемента ошибки для озвучивания сообщений.

## Contract and lifecycle

Каждая фабрика возвращает Svelte store и `value()`, `formattedValue()`, `status()`, `getInputProps(extra?)` (или `getGroupProps()`, `getSlotProps(i)`, `getHiddenInputProps()`), `setValue`, `clear`, `focus`, `undo`, `redo`, `setOptions`, `sync()` и `attach(node)`. `<NumberInput>`, `<MaskedInput>` и `<InputOTP>` поддерживают `bind:value` и прямые HTML-атрибуты. Из пакета экспортируются `CONTRACT_VERSION`, `GETTER_NAMES`, `INSTANCE_API`, `PatternInputError`, `MaskPatternError` и вспомогательные типы.

## SvelteKit

Все импорты безопасны для SSR. Вызывайте `field.sync()` внутри `$effect.pre` при использовании фабрик и оборачивайте `getInputProps()` в `$derived.by(() => { void $field; return field.getInputProps(); })`, чтобы реактивные обновления `aria-invalid` доходили до DOM.

## Styling hooks

| Селектор / Атрибут | Где | Назначение |
| --- | --- | --- |
| `input[aria-invalid="true"]` | Number, Masked, слоты OTP | Присутствует только при `status === "invalid"` или `invalid: true` (никогда при incomplete). |
| `input:disabled` | Number, Masked, слоты OTP | Применяется при `disabled: true`. |
| `input[readonly]` | Number, Masked | Применяется при `readOnly: true`. |
| `[role="group"]` | Корень OTP | Доступный контейнер для горизонтальной flex/grid-раскладки. |
| `:focus-visible` | Все поля | Используется для доступного кольца фокуса. |

```css
input {
  font: inherit;
  font-variant-numeric: tabular-nums;
  padding: 0.55rem 0.75rem;
  border: 1.5px solid #94a3b8;
  border-radius: 8px;
}

input:focus-visible {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.16);
  outline: none;
}

input[aria-invalid="true"] {
  border-color: #dc2626;
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.12);
}

[role="group"] {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

[role="group"] input {
  width: 2.625rem;
  height: 3rem;
  padding: 0;
  text-align: center;
  font-weight: 600;
}
```

## Agent Skill

Добавьте навык интеграции для ИИ-агентов: [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md).

## License

MIT © Zealakit
