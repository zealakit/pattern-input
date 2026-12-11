# @zealakit/pattern-input-svelte

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Factories, actions ແລະ components ສຳລັບຊ່ອງ number, masked ແລະ one-time-code ໃນ Svelte 5.

> **Note**
> ແພັກເກດນີ້ບໍ່ໄດ້ສົ່ງ CSS, ບໍ່ມີ class ແລະ ບໍ່ມີ validation engine. ມັນເຊື່ອມຕໍ່ພຶດຕິກຳໃສ່ element ທີ່ທ່ານເປັນເຈົ້າຂອງ; ທ່ານຄວບຄຸມ styling ແລະ ກົດເກນໄດ້ເຕັມທີ່.

## Install

```bash
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine
```

`@zealakit/pattern-input` ແລະ `@zealakit/ui-engine` (`^1.0.0-beta.2`) ແມ່ນ peer dependencies ທີ່ຈຳເປັນ.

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

| ຕົວເລືອກ | ປະເພດ | ຄ່າເລີ່ມຕົ້ນ | ຄຳອະທິບາຍ |
| --- | --- | --- | --- |
| `locale` | `string` | `"en-US"` (`.`, `,`) | Locale ທີ່ໃຊ້ຄັ້ງດຽວເພື່ອກຳນົດຕົວຂັ້ນທົດສະນິຍົມ ແລະ ຫຼັກພັນຜ່ານ `Intl.NumberFormat`. |
| `decimalSeparator` | `string` | ຈາກ `locale` | ຕົວອັກສອນຂັ້ນທົດສະນິຍົມແບບຊັດເຈນ (ແທນທີ່ `locale`). |
| `groupSeparator` | `string` | ຈາກ `locale` | ຕົວຂັ້ນກຸ່ມຕົວເລກ. ສົ່ງ `""` ເພື່ອປິດການຂັ້ນ. |
| `minimumFractionDigits` | `number` | `0` | ຈຳນວນຫຼັກທົດສະນິຍົມຂັ້ນຕ່ຳທີ່ຕື່ມເມື່ອ commit. |
| `maximumFractionDigits` | `number` | `20` | ຈຳນວນຫຼັກທົດສະນິຍົມສູງສຸດທີ່ຮັບຂະນະພິມ ຫຼື ປັດເສດເມື່ອ commit. |
| `rounding` | `"truncate" \| "round-half-up" \| "round-half-even"` | `"round-half-up"` | ຮູບແບບການປັດເສດເມື່ອ commit ຖ້າ `value` ເກີນ `maximumFractionDigits`. |
| `min` | `number` | `—` | ຄ່າຕົວເລກຕ່ຳສຸດທີ່ອະນຸຍາດ. |
| `max` | `number` | `—` | ຄ່າຕົວເລກສູງສຸດທີ່ອະນຸຍາດ. |
| `step` | `number` | `1` | ຂັ້ນເພີ່ມ/ຫຼຸດສຳລັບ `ArrowUp` / `ArrowDown`. |
| `largeStep` | `number` | `step * 10` | ຂັ້ນໃຫຍ່ສຳລັບ `PageUp` / `PageDown`. |
| `allowNegative` | `boolean` | `min === undefined \| min < 0` | ຮັບຄ່າລົບ ແລະ ປຸ່ມ `-` ຫຼື ບໍ່. |
| `clampBehavior` | `"blur" \| "none"` | `"blur"` | `"blur"` ບີບຄ່າເຂົ້າ `[min, max]` ເມື່ອ commit; `"none"` ຮັກສາຄ່າເດີມ ແລະ ໝາຍເປັນ `invalid`. |
| `validate` | `(value, ctx) => boolean \| string \| undefined` | `—` | Callback ກວດສອບເມື່ອ commit (`false` ຫຼື string ຈະຕັ້ງເປັນ `invalid`). |
| `invalid` | `boolean` | `false` | ບັງຄັບ `aria-invalid="true"` ຈາກພາຍນອກ. |
| `describedBy` | `string` | `—` | ສົ່ງຕໍ່ໄປຫາ `aria-describedby`. |
| `required` | `boolean` | `false` | ສົ່ງຕໍ່ເປັນ `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | ປິດການໂຕ້ຕອບ input. |
| `readOnly` | `boolean` | `false` | ປ້ອງກັນການແກ້ໄຂ ແຕ່ຍັງໃຫ້ focus ແລະ ເລືອກຂໍ້ຄວາມໄດ້. |
| `value` | `number \| null` | `—` | ຄ່າໃນ controlled mode (ແມ່ນແຕ່ `null` ກໍເປີດ controlled mode). |
| `defaultValue` | `number \| null` | `null` | ຄ່າເລີ່ມຕົ້ນສຳລັບ uncontrolled mode. |
| `onValueChange` | `(change: ValueChange<number \| null>) => void` | `—` | ເອີ້ນດ້ວຍ `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | ເອີ້ນເມື່ອ `status` ປ່ຽນແປງ. |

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

| Token | ກົງກັບ | ຕົວຢ່າງ |
| --- | --- | --- |
| `9` | ຕົວເລກ ASCII ໜຶ່ງຕົວ `[0-9]` | `"999-999"` |
| `a` | ຕົວອັກສອນ ASCII ໜຶ່ງຕົວ `[A-Za-z]` | `"aaa-999"` |
| `*` | ຕົວອັກສອນ ຫຼື ຕົວເລກໜຶ່ງຕົວ `[A-Za-z0-9]` | `"****"` |
| `\x` | ຕົວອັກສອນຄົງທີ່ທີ່ escape (`\9`, `\a`, `\*`, `\[`, `\{`, `\\`) | `"\9-999"` |
| `[...]` | ສ່ວນເສີມ; ການຂ້າມບໍ່ຂັດຂວາງ `complete` | `"(999) 999-9999[ x999]"` |
| `{n}`, `{n,m}`, `{n,}` | ຊ້ຳ token ກ່ອນໜ້າ (`{n,}` ຈຳກັດທີ່ 64 ຊ່ອງ) | `"9{4}-9{2,4}"` |
| Custom key | ຕົວອັກສອນດຽວທີ່ກຳນົດໃນ `tokens` ດ້ວຍ `{ test, transform? }` | `"AA-9999-HH"` |

### MaskedOptions

| ຕົວເລືອກ | ປະເພດ | ຄ່າເລີ່ມຕົ້ນ | ຄຳອະທິບາຍ |
| --- | --- | --- | --- |
| `mask` | `string \| readonly string[]` | **required** | ຂໍ້ຄວາມ pattern ຫຼື ອາເຣຂອງ pattern ທາງເລືອກ. |
| `tokens` | `Record<string, MaskTokenDefinition>` | `{}` | ນິຍາມ token ຕົວອັກສອນດຽວ (`{ test: RegExp, transform?: "upper" \| "lower" }`). |
| `selectMask` | `(raw: string, alternatives: readonly string[]) => number` | `—` | ຕົວເລືອກ index ເລີ່ມຈາກ 0 ສຳລັບອາເຣ `mask`. ຄ່ານອກຂອບເຂດຈະກັບໄປຫາອັນທຳອິດທີ່ກົງ. |
| `showLiterals` | `"filled" \| "always"` | `"filled"` | `"always"` ສະແດງແມ່ແບບ mask ເຕັມດ້ວຍ `placeholderChar`. |
| `placeholderChar` | `string` | `"_"` | ຕົວອັກສອນແທນທີ່ສຳລັບຊ່ອງວ່າງເມື່ອ `showLiterals: "always"`. |
| `inputMode` | `"text" \| "numeric"` | ອັດຕະໂນມັດ | ຄ່າເລີ່ມຕົ້ນ `"numeric"` ເມື່ອທຸກຊ່ອງຮັບສະເພາະຕົວເລກ. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Callback ກວດສອບເມື່ອ commit (`ctx` ມີ `status` ແລະ `formattedValue`). |
| `invalid` | `boolean` | `false` | ບັງຄັບ `aria-invalid="true"` ຈາກພາຍນອກ. |
| `describedBy` | `string` | `—` | ສົ່ງຕໍ່ໄປຫາ `aria-describedby`. |
| `required` | `boolean` | `false` | ສົ່ງຕໍ່ເປັນ `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | ປິດການໂຕ້ຕອບ input. |
| `readOnly` | `boolean` | `false` | ປ້ອງກັນການແກ້ໄຂ ແຕ່ຍັງໃຫ້ focus ແລະ ເລືອກຂໍ້ຄວາມໄດ້. |
| `value` | `string` | `—` | ຄ່າດິບໃນ controlled mode (ບໍ່ມີຕົວອັກສອນຄົງທີ່). |
| `defaultValue` | `string` | `""` | ຄ່າດິບເລີ່ມຕົ້ນສຳລັບ uncontrolled mode. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | ເອີ້ນດ້ວຍ `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | ເອີ້ນເມື່ອ `status` ປ່ຽນແປງ. |

### Phone, multi-mask, and custom token recipes

ໃຊ້ກົນລະຍຸດ pattern ທີ່ຖືກຕ້ອງສຳລັບແຕ່ລະຮູບແບບ. ຫຼີກລ່ຽງການປະສົມຮູບແບບເບີໂທທີ່ສັບສົນເຊັ່ນ `["(999) 999-9999", "+9 (999) 999-9999"]` ໃນ input ດຽວ: ການພິມຕົວເລກທີ 11 ຈະເຮັດໃຫ້ລະຫັດເຂດເລື່ອນເຂົ້າໄປໃນລະຫັດປະເທດ. ໃຫ້ປ່ຽນ `mask` ດຽວທີ່ຊັດເຈນຕາມປະເທດທີ່ເລືອກແທນ.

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

| ຕົວເລືອກ | ປະເພດ | ຄ່າເລີ່ມຕົ້ນ | ຄຳອະທິບາຍ |
| --- | --- | --- | --- |
| `length` / `maxLength` | `number` | **required** | ຈຳນວນຊ່ອງ OTP (`1..32`). Components ໃຊ້ `maxLength`; factories ໃຊ້ `length`. |
| `type` | `"numeric" \| "alphanumeric"` | `"numeric"` | ປະເພດຕົວອັກສອນທີ່ອະນຸຍາດສຳລັບແຕ່ລະຊ່ອງ. |
| `transform` | `"upper" \| "lower"` | `—` | ການປ່ຽນຕົວພິມໃຫຍ່/ນ້ອຍເມື່ອ `type: "alphanumeric"`. |
| `autocomplete` | `"one-time-code" \| "off"` | `"one-time-code"` | ນຳໃຊ້ກັບຊ່ອງ 0 ສຳລັບ SMS/OS autofill. |
| `name` | `string` | `—` | ຊື່ຟອມສຳລັບ hidden `<input>` ລວມ. |
| `label` | `string` | `—` | `aria-label` ຂອງກຸ່ມ. |
| `labelledBy` | `string` | `—` | `aria-labelledby` ຂອງກຸ່ມ. |
| `describedBy` | `string` | `—` | ສົ່ງຕໍ່ໄປຫາ `aria-describedby` ຂອງກຸ່ມ. |
| `slotLabel` | `(index: number, length: number) => string` | `Character i of n` | ຕົວສ້າງປ້າຍຊື່ accessibility ຕໍ່ຊ່ອງ. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Callback ກວດສອບເມື່ອ commit. |
| `invalid` | `boolean` | `false` | ໝາຍກຸ່ມ ແລະ ຊ່ອງດ້ວຍ `aria-invalid="true"`. |
| `disabled` | `boolean` | `false` | ປິດການໃຊ້ງານທຸກຊ່ອງ. |
| `required` | `boolean` | `false` | ໝາຍຊ່ອງວ່າຈຳເປັນຕ້ອງປ້ອນ. |
| `value` | `string` | `—` | ຂໍ້ຄວາມ OTP ໃນ controlled mode. |
| `defaultValue` | `string` | `""` | ຂໍ້ຄວາມ OTP ເລີ່ມຕົ້ນສຳລັບ uncontrolled mode. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | ເອີ້ນດ້ວຍ `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | ເອີ້ນເມື່ອ `status` ປ່ຽນແປງ. |

## Controlled mode and validation

ສົ່ງ `value` ແລະ `onValueChange` ເພື່ອຄວບຄຸມຊ່ອງ. `onValueChange` ໄດ້ຮັບ `{ value, formattedValue, status, reason }`, ໂດຍ `reason` ແມ່ນ `"input" | "paste" | "delete" | "step" | "commit" | "reset" | "undo" | "redo" | "programmatic"`. ການບໍ່ອັບເດດ `value` ຈະປະຕິເສດການປ່ຽນແປງ ແລະ ຮັກສາຂໍ້ຄວາມ ແລະ caret ທີ່ອະນຸມັດໄວ້.

`status` ແມ່ນ `"empty" | "incomplete" | "complete" | "invalid"`. ການປ້ອນທີ່ຍັງບໍ່ຄົບຈະບໍ່ຖືກໝາຍເປັນ invalid; `validate` ຈະແລ່ນເມື່ອ commit (`Enter` ຫຼື blur), ແລະ ການສົ່ງຄືນ `false` ຫຼື string ຈະຕັ້ງ `status = "invalid"` ແລະ `aria-invalid="true"`. ຈັບຄູ່ `describedBy` ກັບ id ຂອງ error element ເພື່ອປະກາດຂໍ້ຄວາມ.

## Contract and lifecycle

ທຸກ factory ສົ່ງຄືນ Svelte store ພ້ອມດ້ວຍ `value()`, `formattedValue()`, `status()`, `getInputProps(extra?)` (ຫຼື `getGroupProps()`, `getSlotProps(i)`, `getHiddenInputProps()`), `setValue`, `clear`, `focus`, `undo`, `redo`, `setOptions`, `sync()` ແລະ `attach(node)`. `<NumberInput>`, `<MaskedInput>` ແລະ `<InputOTP>` ຮອງຮັບ `bind:value` ແລະ HTML attributes ໂດຍກົງ. `CONTRACT_VERSION`, `GETTER_NAMES`, `INSTANCE_API`, `PatternInputError`, `MaskPatternError` ແລະ utility types ຖືກ export.

## SvelteKit

ທຸກການ import ແມ່ນ SSR-safe. ເອີ້ນ `field.sync()` ພາຍໃນ `$effect.pre` ເມື່ອໃຊ້ factories, ແລະ ຫໍ່ `getInputProps()` ໃນ `$derived.by(() => { void $field; return field.getInputProps(); })` ເພື່ອໃຫ້ການອັບເດດ `aria-invalid` ແບບ reactive ສົ່ງເຖິງ DOM.

## Styling hooks

| Selector / Attribute | ບ່ອນໃດ | ຈຸດປະສົງ |
| --- | --- | --- |
| `input[aria-invalid="true"]` | Number, Masked, OTP slots | ປາກົດສະເພາະເມື່ອ `status === "invalid"` ຫຼື `invalid: true` (ບໍ່ແມ່ນຕອນ incomplete). |
| `input:disabled` | Number, Masked, OTP slots | ນຳໃຊ້ເມື່ອ `disabled: true`. |
| `input[readonly]` | Number, Masked | ນຳໃຊ້ເມື່ອ `readOnly: true`. |
| `[role="group"]` | OTP root | ຕົວບັນຈຸ accessibility ສຳລັບຮູບແບບ flex/grid ແນວນອນ. |
| `:focus-visible` | ທຸກ inputs | ໃຊ້ສຳລັບວົງ focus ທີ່ເຂົ້າເຖິງໄດ້. |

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

ເພີ່ມ integration skill ສຳລັບ AI coding agents: [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md).

## License

MIT © Zealakit
