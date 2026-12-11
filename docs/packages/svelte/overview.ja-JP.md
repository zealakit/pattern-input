# @zealakit/pattern-input-svelte

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Svelte 5 向けの number、masked、one-time-code フィールド用ファクトリー、アクション、コンポーネントです。

> **Note**
> このパッケージには CSS、クラス名、バリデーションエンジンは含まれません。あなたが所有する要素に振る舞いをアタッチし、スタイリングとルールは完全にあなた側で制御します。

## Install

```bash
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine
```

`@zealakit/pattern-input` と `@zealakit/ui-engine`（`^1.0.0-beta.3`）が必須の peer dependency です。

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

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `locale` | `string` | `"en-US"` (`.`, `,`) | `Intl.NumberFormat` で小数点と桁区切り文字を解決するために 1 度使用されるロケール。 |
| `decimalSeparator` | `string` | `locale` に準拠 | 明示的な小数点文字（`locale` を上書き）。 |
| `groupSeparator` | `string` | `locale` に準拠 | 桁区切り文字。`""` を渡すと無効化。 |
| `minimumFractionDigits` | `number` | `0` | コミット時にパディングされる最小小数桁数。 |
| `maximumFractionDigits` | `number` | `20` | 入力中に許容する、またはコミット時に丸める最大小数桁数。 |
| `rounding` | `"truncate" \| "round-half-up" \| "round-half-even"` | `"round-half-up"` | `value` が `maximumFractionDigits` を超えた場合のコミット時の丸めモード。 |
| `min` | `number` | `—` | 許容される最小数値。 |
| `max` | `number` | `—` | 許容される最大数値。 |
| `step` | `number` | `1` | `ArrowUp` / `ArrowDown` の増減ステップ。 |
| `largeStep` | `number` | `step * 10` | `PageUp` / `PageDown` の大きなステップ。 |
| `allowNegative` | `boolean` | `min === undefined \| min < 0` | 負の数と `-` キーを受け付けるかどうか。 |
| `clampBehavior` | `"blur" \| "none"` | `"blur"` | `"blur"` はコミット時に `[min, max]` へクランプ；`"none"` は値を保持して `invalid` に設定。 |
| `validate` | `(value, ctx) => boolean \| string \| undefined` | `—` | コミット時に実行されるバリデーションコールバック（`false` または文字列で `invalid`）。 |
| `invalid` | `boolean` | `false` | 外部から強制的に `aria-invalid="true"` を設定。 |
| `describedBy` | `string` | `—` | `aria-describedby` に転送。 |
| `required` | `boolean` | `false` | `aria-required` / `required` として転送。 |
| `disabled` | `boolean` | `false` | 入力操作を無効化。 |
| `readOnly` | `boolean` | `false` | フォーカスと選択を許可しつつ編集を防止。 |
| `value` | `number \| null` | `—` | controlled モードの値（`null` でも controlled モードが有効）。 |
| `defaultValue` | `number \| null` | `null` | uncontrolled モードの初期値。 |
| `onValueChange` | `(change: ValueChange<number \| null>) => void` | `—` | `{ value, formattedValue, status, reason }` で呼び出し。 |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | `status` 遷移時に呼び出し。 |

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

| トークン | 一致対象 | 例 |
| --- | --- | --- |
| `9` | 単一の ASCII 数字 `[0-9]` | `"999-999"` |
| `a` | 単一の ASCII 英字 `[A-Za-z]` | `"aaa-999"` |
| `*` | 単一の英数字 `[A-Za-z0-9]` | `"****"` |
| `\x` | エスケープされたリテラル文字（`\9`, `\a`, `\*`, `\[`, `\{`, `\\`） | `"\9-999"` |
| `[...]` | 省略可能セクション；省略しても `complete` になる | `"(999) 999-9999[ x999]"` |
| `{n}`, `{n,m}`, `{n,}` | 直前のトークンを繰り返し（`{n,}` は最大 64 スロット） | `"9{4}-9{2,4}"` |
| カスタムキー | `tokens` で `{ test, transform? }` として定義した 1 文字 | `"AA-9999-HH"` |

### MaskedOptions

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `mask` | `string \| readonly string[]` | **required** | パターン文字列または代替パターンの配列。 |
| `tokens` | `Record<string, MaskTokenDefinition>` | `{}` | カスタム 1 文字トークン定義（`{ test: RegExp, transform?: "upper" \| "lower" }`）。 |
| `selectMask` | `(raw: string, alternatives: readonly string[]) => number` | `—` | 配列 `mask` 用の 0 始まりインデックスセレクター。範囲外は最初の一致にフォールバック。 |
| `showLiterals` | `"filled" \| "always"` | `"filled"` | `"always"` は `placeholderChar` でマスク全体のテンプレートを表示。 |
| `placeholderChar` | `string` | `"_"` | `showLiterals: "always"` 時に未入力スロットへ表示する 1 文字プレースホルダー。 |
| `inputMode` | `"text" \| "numeric"` | 自動 | 全スロットが数字のみを受け付ける場合はデフォルトで `"numeric"`。 |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | コミット時に実行されるバリデーションコールバック（`ctx` に `status` と `formattedValue` を含む）。 |
| `invalid` | `boolean` | `false` | 外部から強制的に `aria-invalid="true"` を設定。 |
| `describedBy` | `string` | `—` | `aria-describedby` に転送。 |
| `required` | `boolean` | `false` | `aria-required` / `required` として転送。 |
| `disabled` | `boolean` | `false` | 入力操作を無効化。 |
| `readOnly` | `boolean` | `false` | フォーカスと選択を許可しつつ編集を防止。 |
| `value` | `string` | `—` | controlled の生値（リテラル除く）。 |
| `defaultValue` | `string` | `""` | uncontrolled モードの初期生値。 |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | `{ value, formattedValue, status, reason }` で呼び出し。 |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | `status` 遷移時に呼び出し。 |

### Phone, multi-mask, and custom token recipes

各フォーマットに適したパターン戦略を使ってください。`["(999) 999-9999", "+9 (999) 999-9999"]` のような曖昧な桁数の電話番号パターンを 1 つの input に混在させると、11 桁目の入力時に市外局番が国番号へずれてしまいます。選択された国ごとに単一の正確な `mask` を切り替えてください。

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

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `length` / `maxLength` | `number` | **required** | OTP スロット数（`1..32`）。コンポーネントは `maxLength`、ファクトリーは `length` を使用。 |
| `type` | `"numeric" \| "alphanumeric"` | `"numeric"` | 各スロットで許可する文字種。 |
| `transform` | `"upper" \| "lower"` | `—` | `type: "alphanumeric"` 時の大文字・小文字変換。 |
| `autocomplete` | `"one-time-code" \| "off"` | `"one-time-code"` | SMS/OS 自動入力のためスロット 0 に適用。 |
| `name` | `string` | `—` | 集約用 hidden `<input>` のフォームフィールド名。 |
| `label` | `string` | `—` | グループのアクセシブルな `aria-label`。 |
| `labelledBy` | `string` | `—` | グループのアクセシブルな `aria-labelledby`。 |
| `describedBy` | `string` | `—` | グループの `aria-describedby` に転送。 |
| `slotLabel` | `(index: number, length: number) => string` | `Character i of n` | 各スロットのアクセシブルラベル生成関数。 |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | コミット時に実行されるバリデーションコールバック。 |
| `invalid` | `boolean` | `false` | グループとスロットに `aria-invalid="true"` を設定。 |
| `disabled` | `boolean` | `false` | すべてのスロット入力を無効化。 |
| `required` | `boolean` | `false` | スロットを必須に設定。 |
| `value` | `string` | `—` | controlled モードの OTP 文字列。 |
| `defaultValue` | `string` | `""` | uncontrolled モードの初期 OTP 文字列。 |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | `{ value, formattedValue, status, reason }` で呼び出し。 |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | `status` 遷移時に呼び出し。 |

## Controlled mode and validation

フィールドを制御するには `value` と `onValueChange` を渡します。`onValueChange` は `{ value, formattedValue, status, reason }` を受け取ります（`reason` は `"input" | "paste" | "delete" | "step" | "commit" | "reset" | "undo" | "redo" | "programmatic"`）。`value` を更新しない場合、変更は拒否され承認済みのテキストとキャレットが維持されます。

`status` は `"empty" | "incomplete" | "complete" | "invalid"` です。未完了の入力は invalid とみなされません；`validate` はコミット時（`Enter` または blur）に実行され、`false` または文字列を返すと `status = "invalid"` と `aria-invalid="true"` が設定されます。エラー要素の id と `describedBy` を組み合わせてメッセージを読み上げさせてください。

## Contract and lifecycle

各ファクトリーは Svelte store に加えて `value()`、`formattedValue()`、`status()`、`getInputProps(extra?)`（または `getGroupProps()`、`getSlotProps(i)`、`getHiddenInputProps()`）、`setValue`、`clear`、`focus`、`undo`、`redo`、`setOptions`、`sync()`、`attach(node)` を返します。`<NumberInput>`、`<MaskedInput>`、`<InputOTP>` は `bind:value` と直接の HTML 属性をサポートします。`CONTRACT_VERSION`、`GETTER_NAMES`、`INSTANCE_API`、`PatternInputError`、`MaskPatternError` およびユーティリティ型がエクスポートされます。

## SvelteKit

すべてのインポートは SSR セーフです。ファクトリーを使用する場合は `$effect.pre` 内で `field.sync()` を呼び出し、リアクティブな `aria-invalid` の更新が DOM に届くよう `getInputProps()` を `$derived.by(() => { void $field; return field.getInputProps(); })` でラップしてください。

## Styling hooks

| セレクター / 属性 | 対象 | 目的 |
| --- | --- | --- |
| `input[aria-invalid="true"]` | Number、Masked、OTP スロット | `status === "invalid"` または `invalid: true` の場合のみ付与（incomplete では付与されません）。 |
| `input:disabled` | Number、Masked、OTP スロット | `disabled: true` の場合に適用。 |
| `input[readonly]` | Number、Masked | `readOnly: true` の場合に適用。 |
| `[role="group"]` | OTP ルート | 横並び flex/grid レイアウト用のアクセシブルなコンテナ。 |
| `:focus-visible` | すべての入力欄 | アクセシブルなフォーカスリングに使用。 |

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

AI コーディングエージェント向けの統合スキルを追加してください：[Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md)。

## License

MIT © Zealakit
