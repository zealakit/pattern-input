# @zealakit/pattern-input-svelte

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Factories, Actions und Komponenten für Number-, Masked- und One-Time-Code-Felder in Svelte 5.

> **Note**
> Dieses Paket liefert kein CSS, keine Klassen und keine Validierungs-Engine. Es verknüpft Verhalten mit Elementen, die dir gehören; du behältst die volle Kontrolle über Styling und Regeln.

## Install

```bash
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine
```

`@zealakit/pattern-input` und `@zealakit/ui-engine` (`^1.0.0-beta.2`) sind erforderliche Peer-Dependencies.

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

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `locale` | `string` | `"en-US"` (`.`, `,`) | Locale, die einmalig zum Auflösen von Dezimal- und Gruppentrennzeichen über `Intl.NumberFormat` verwendet wird. |
| `decimalSeparator` | `string` | Aus `locale` | Explizites Dezimaltrennzeichen (überschreibt `locale`). |
| `groupSeparator` | `string` | Aus `locale` | Gruppierungstrennzeichen. `""` übergeben, um Gruppierung zu deaktivieren. |
| `minimumFractionDigits` | `number` | `0` | Minimale Nachkommastellen beim Commit. |
| `maximumFractionDigits` | `number` | `20` | Maximale Nachkommastellen bei der Eingabe oder Rundung beim Commit. |
| `rounding` | `"truncate" \| "round-half-up" \| "round-half-even"` | `"round-half-up"` | Rundungsmodus beim Commit, wenn `value` `maximumFractionDigits` überschreitet. |
| `min` | `number` | `—` | Minimal zulässiger Zahlenwert. |
| `max` | `number` | `—` | Maximal zulässiger Zahlenwert. |
| `step` | `number` | `1` | Schrittweite für `ArrowUp` / `ArrowDown`. |
| `largeStep` | `number` | `step * 10` | Große Schrittweite für `PageUp` / `PageDown`. |
| `allowNegative` | `boolean` | `min === undefined \| min < 0` | Ob negative Zahlen und `-` akzeptiert werden. |
| `clampBehavior` | `"blur" \| "none"` | `"blur"` | `"blur"` klemmt beim Commit auf `[min, max]`; `"none"` behält den Wert und markiert `invalid`. |
| `validate` | `(value, ctx) => boolean \| string \| undefined` | `—` | Validierungs-Callback beim Commit (`false` oder String setzt `invalid`). |
| `invalid` | `boolean` | `false` | Erzwingt `aria-invalid="true"` von außen. |
| `describedBy` | `string` | `—` | Weitergeleitet an `aria-describedby`. |
| `required` | `boolean` | `false` | Weitergeleitet als `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | Deaktiviert die Eingabeinteraktion. |
| `readOnly` | `boolean` | `false` | Verhindert Änderungen bei erlaubtem Fokus und Markieren. |
| `value` | `number \| null` | `—` | Kontrollierter Wert (auch `null` aktiviert den Controlled-Modus). |
| `defaultValue` | `number \| null` | `null` | Anfangswert für den Uncontrolled-Modus. |
| `onValueChange` | `(change: ValueChange<number \| null>) => void` | `—` | Aufgerufen mit `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Aufgerufen bei Übergängen von `status`. |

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

| Token | Entspricht | Beispiel |
| --- | --- | --- |
| `9` | Einzelne ASCII-Ziffer `[0-9]` | `"999-999"` |
| `a` | Einzelner ASCII-Buchstabe `[A-Za-z]` | `"aaa-999"` |
| `*` | Einzelnes alphanumerisches Zeichen `[A-Za-z0-9]` | `"****"` |
| `\x` | Maskiertes Literalzeichen (`\9`, `\a`, `\*`, `\[`, `\{`, `\\`) | `"\9-999"` |
| `[...]` | Optionaler Abschnitt; Auslassen verhindert `complete` nicht | `"(999) 999-9999[ x999]"` |
| `{n}`, `{n,m}`, `{n,}` | Wiederholt vorangehendes Token (`{n,}` auf 64 Slots begrenzt) | `"9{4}-9{2,4}"` |
| Eigener Schlüssel | Einzelzeichen in `tokens` mit `{ test, transform? }` | `"AA-9999-HH"` |

### MaskedOptions

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `mask` | `string \| readonly string[]` | **required** | Muster-String oder geordnetes Array alternativer Muster. |
| `tokens` | `Record<string, MaskTokenDefinition>` | `{}` | Eigene Einzelzeichen-Token-Definitionen (`{ test: RegExp, transform?: "upper" \| "lower" }`). |
| `selectMask` | `(raw: string, alternatives: readonly string[]) => number` | `—` | 0-basierter Selektor für Array-`mask`. Ungültige Indizes fallen auf den ersten Treffer zurück. |
| `showLiterals` | `"filled" \| "always"` | `"filled"` | `"always"` zeigt die vollständige Maskenvorlage mit `placeholderChar`. |
| `placeholderChar` | `string` | `"_"` | Platzhalterzeichen für leere Slots bei `showLiterals: "always"`. |
| `inputMode` | `"text" \| "numeric"` | Auto | Standardmäßig `"numeric"`, wenn alle Slots nur Ziffern akzeptieren. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Validierungs-Callback beim Commit (`ctx` enthält `status` und `formattedValue`). |
| `invalid` | `boolean` | `false` | Erzwingt `aria-invalid="true"` von außen. |
| `describedBy` | `string` | `—` | Weitergeleitet an `aria-describedby`. |
| `required` | `boolean` | `false` | Weitergeleitet als `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | Deaktiviert die Eingabeinteraktion. |
| `readOnly` | `boolean` | `false` | Verhindert Änderungen bei erlaubtem Fokus und Markieren. |
| `value` | `string` | `—` | Kontrollierter Rohwert (ohne Literale). |
| `defaultValue` | `string` | `""` | Anfangs-Rohwert für den Uncontrolled-Modus. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | Aufgerufen mit `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Aufgerufen bei Übergängen von `status`. |

### Phone, multi-mask, and custom token recipes

Wähle für jedes reale Format die passende Musterstrategie. Vermeide mehrdeutige Telefonmuster wie `["(999) 999-9999", "+9 (999) 999-9999"]` in einem einzelnen Feld: Die 11. Ziffer verschiebt sonst die Ortsvorwahl in die Landesvorwahl. Wechsle stattdessen ein einzelnes exaktes `mask` pro gewähltem Land.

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

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `length` / `maxLength` | `number` | **required** | Anzahl der OTP-Slots (`1..32`). Komponenten nutzen `maxLength`; Factories nutzen `length`. |
| `type` | `"numeric" \| "alphanumeric"` | `"numeric"` | Erlaubte Zeichenklasse pro Slot. |
| `transform` | `"upper" \| "lower"` | `—` | Groß-/Kleinschreibung bei `type: "alphanumeric"`. |
| `autocomplete` | `"one-time-code" \| "off"` | `"one-time-code"` | Auf Slot 0 für SMS/OS-Autofill angewendet. |
| `name` | `string` | `—` | Formularfeldname für das versteckte Aggregat-`<input>`. |
| `label` | `string` | `—` | Barrierefreies `aria-label` der Gruppe. |
| `labelledBy` | `string` | `—` | Barrierefreies `aria-labelledby` der Gruppe. |
| `describedBy` | `string` | `—` | Weitergeleitet an `aria-describedby` der Gruppe. |
| `slotLabel` | `(index: number, length: number) => string` | `Character i of n` | Barrierefreier Label-Generator pro Slot. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Validierungs-Callback beim Commit. |
| `invalid` | `boolean` | `false` | Markiert Gruppe und Slots mit `aria-invalid="true"`. |
| `disabled` | `boolean` | `false` | Deaktiviert alle Slot-Eingaben. |
| `required` | `boolean` | `false` | Markiert Slots als erforderlich. |
| `value` | `string` | `—` | Kontrollierter OTP-String. |
| `defaultValue` | `string` | `""` | Anfangs-OTP-String für Uncontrolled-Modus. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | Aufgerufen mit `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Aufgerufen bei Übergängen von `status`. |

## Controlled mode and validation

Übergebe `value` und `onValueChange`, um ein Feld zu kontrollieren. `onValueChange` erhält `{ value, formattedValue, status, reason }`, wobei `reason` `"input" | "paste" | "delete" | "step" | "commit" | "reset" | "undo" | "redo" | "programmatic"` ist. Wird `value` nicht aktualisiert, wird die Änderung abgelehnt und Text sowie Caret bleiben erhalten.

`status` ist `"empty" | "incomplete" | "complete" | "invalid"`. Unvollständige Eingaben werden niemals als invalid markiert; `validate` läuft beim Commit (`Enter` oder Blur), und `false` oder ein String setzt `status = "invalid"` und `aria-invalid="true"`. Kombiniere `describedBy` mit der ID eines Fehlerelements zur Ausgabe.

## Contract and lifecycle

Jede Factory gibt einen Svelte-Store sowie `value()`, `formattedValue()`, `status()`, `getInputProps(extra?)` (oder `getGroupProps()`, `getSlotProps(i)`, `getHiddenInputProps()`), `setValue`, `clear`, `focus`, `undo`, `redo`, `setOptions`, `sync()` und `attach(node)` zurück. `<NumberInput>`, `<MaskedInput>` und `<InputOTP>` unterstützen `bind:value` und direkte HTML-Attribute. `CONTRACT_VERSION`, `GETTER_NAMES`, `INSTANCE_API`, `PatternInputError`, `MaskPatternError` und Utility-Typen werden exportiert.

## SvelteKit

Alle Importe sind SSR-sicher. Rufe `field.sync()` innerhalb von `$effect.pre` auf, wenn du Factories verwendest, und verpacke `getInputProps()` in `$derived.by(() => { void $field; return field.getInputProps(); })`, damit reaktive `aria-invalid`-Updates das DOM erreichen.

## Styling hooks

| Selektor / Attribut | Wo | Zweck |
| --- | --- | --- |
| `input[aria-invalid="true"]` | Number, Masked, OTP-Slots | Nur vorhanden bei `status === "invalid"` oder `invalid: true` (niemals bei incomplete). |
| `input:disabled` | Number, Masked, OTP-Slots | Aktiv bei `disabled: true`. |
| `input[readonly]` | Number, Masked | Aktiv bei `readOnly: true`. |
| `[role="group"]` | OTP-Wurzel | Barrierefreier Container für horizontales Flex/Grid-Layout. |
| `:focus-visible` | Alle Felder | Für barrierefreie Fokus-Ringe verwenden. |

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

Füge den Integrations-Skill für KI-Coding-Agents hinzu: [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md).

## License

MIT © Zealakit
