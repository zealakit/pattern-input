# @zealakit/pattern-input-svelte

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Fábricas, actions y componentes para campos number, masked y one-time-code en Svelte 5.

> **Note**
> Este paquete no incluye CSS, clases ni motor de validación. Adjunta comportamiento a elementos de tu propiedad; mantienes el control total de los estilos y las reglas.

## Install

```bash
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine
```

`@zealakit/pattern-input` y `@zealakit/ui-engine` (`^1.0.0-beta.3`) son dependencias peer obligatorias.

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

| Opción | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `locale` | `string` | `"en-US"` (`.`, `,`) | Locale usado una vez para resolver separadores decimal y de miles vía `Intl.NumberFormat`. |
| `decimalSeparator` | `string` | De `locale` | Carácter separador decimal explícito (sobrescribe `locale`). |
| `groupSeparator` | `string` | De `locale` | Carácter separador de miles. Pasa `""` para desactivarlo. |
| `minimumFractionDigits` | `number` | `0` | Mínimo de decimales rellenados al confirmar. |
| `maximumFractionDigits` | `number` | `20` | Máximo de decimales aceptados al escribir o redondeados al confirmar. |
| `rounding` | `"truncate" \| "round-half-up" \| "round-half-even"` | `"round-half-up"` | Modo de redondeo al confirmar cuando `value` excede `maximumFractionDigits`. |
| `min` | `number` | `—` | Valor numérico mínimo permitido. |
| `max` | `number` | `—` | Valor numérico máximo permitido. |
| `step` | `number` | `1` | Paso de incremento/decremento para `ArrowUp` / `ArrowDown`. |
| `largeStep` | `number` | `step * 10` | Paso grande para `PageUp` / `PageDown`. |
| `allowNegative` | `boolean` | `min === undefined \| min < 0` | Indica si se aceptan números negativos y la tecla `-`. |
| `clampBehavior` | `"blur" \| "none"` | `"blur"` | `"blur"` ajusta a `[min, max]` al confirmar; `"none"` conserva el valor y marca `invalid`. |
| `validate` | `(value, ctx) => boolean \| string \| undefined` | `—` | Callback de validación al confirmar (`false` o texto marca `invalid`). |
| `invalid` | `boolean` | `false` | Fuerza `aria-invalid="true"` externamente. |
| `describedBy` | `string` | `—` | Reenviado a `aria-describedby`. |
| `required` | `boolean` | `false` | Reenviado como `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | Deshabilita la interacción del input. |
| `readOnly` | `boolean` | `false` | Impide ediciones permitiendo foco y selección. |
| `value` | `number \| null` | `—` | Valor controlado (incluso `null` activa el modo controlled). |
| `defaultValue` | `number \| null` | `null` | Valor inicial para el modo uncontrolled. |
| `onValueChange` | `(change: ValueChange<number \| null>) => void` | `—` | Llamado con `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Llamado cuando `status` cambia. |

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

| Token | Coincide con | Ejemplo |
| --- | --- | --- |
| `9` | Un dígito ASCII `[0-9]` | `"999-999"` |
| `a` | Una letra ASCII `[A-Za-z]` | `"aaa-999"` |
| `*` | Un alfanumérico `[A-Za-z0-9]` | `"****"` |
| `\x` | Carácter literal escapado (`\9`, `\a`, `\*`, `\[`, `\{`, `\\`) | `"\9-999"` |
| `[...]` | Sección opcional; omitirla no impide `complete` | `"(999) 999-9999[ x999]"` |
| `{n}`, `{n,m}`, `{n,}` | Repite el token anterior (`{n,}` limitado a 64 posiciones) | `"9{4}-9{2,4}"` |
| Clave personalizada | Carácter definido en `tokens` con `{ test, transform? }` | `"AA-9999-HH"` |

### MaskedOptions

| Opción | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `mask` | `string \| readonly string[]` | **required** | Patrón de texto o arreglo ordenado de patrones alternativos. |
| `tokens` | `Record<string, MaskTokenDefinition>` | `{}` | Definiciones personalizadas de un carácter (`{ test: RegExp, transform?: "upper" \| "lower" }`). |
| `selectMask` | `(raw: string, alternatives: readonly string[]) => number` | `—` | Selector base 0 para arreglo `mask`. Fuera de rango vuelve a la primera coincidencia. |
| `showLiterals` | `"filled" \| "always"` | `"filled"` | `"always"` muestra la plantilla completa usando `placeholderChar`. |
| `placeholderChar` | `string` | `"_"` | Carácter marcador para posiciones vacías cuando `showLiterals: "always"`. |
| `inputMode` | `"text" \| "numeric"` | Auto | Por defecto `"numeric"` cuando todas las posiciones aceptan solo dígitos. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Callback de validación al confirmar (`ctx` incluye `status` y `formattedValue`). |
| `invalid` | `boolean` | `false` | Fuerza `aria-invalid="true"` externamente. |
| `describedBy` | `string` | `—` | Reenviado a `aria-describedby`. |
| `required` | `boolean` | `false` | Reenviado como `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | Deshabilita la interacción del input. |
| `readOnly` | `boolean` | `false` | Impide ediciones permitiendo foco y selección. |
| `value` | `string` | `—` | Valor bruto controlado (sin literales). |
| `defaultValue` | `string` | `""` | Valor bruto inicial para modo uncontrolled. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | Llamado con `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Llamado cuando `status` cambia. |

### Phone, multi-mask, and custom token recipes

Usa la estrategia de patrón adecuada para cada formato real. Evita mezclar patrones telefónicos ambiguos como `["(999) 999-9999", "+9 (999) 999-9999"]` en un solo input: escribir un 11.º dígito desplaza el código de área al código de país. Cambia un único `mask` exacto según el país seleccionado.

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

| Opción | Tipo | Por defecto | Descripción |
| --- | --- | --- | --- |
| `length` / `maxLength` | `number` | **required** | Número de casillas OTP (`1..32`). Componentes usan `maxLength`; fábricas usan `length`. |
| `type` | `"numeric" \| "alphanumeric"` | `"numeric"` | Clase de carácter permitida para cada casilla. |
| `transform` | `"upper" \| "lower"` | `—` | Transformación de mayúsculas/minúsculas cuando `type: "alphanumeric"`. |
| `autocomplete` | `"one-time-code" \| "off"` | `"one-time-code"` | Aplicado a la casilla 0 para autocompletado SMS/OS. |
| `name` | `string` | `—` | Nombre del campo de formulario para el `<input>` oculto agregado. |
| `label` | `string` | `—` | `aria-label` accesible del grupo. |
| `labelledBy` | `string` | `—` | `aria-labelledby` accesible del grupo. |
| `describedBy` | `string` | `—` | Reenviado a `aria-describedby` del grupo. |
| `slotLabel` | `(index: number, length: number) => string` | `Character i of n` | Constructor de etiqueta accesible por casilla. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Callback de validación ejecutado al confirmar. |
| `invalid` | `boolean` | `false` | Marca el grupo y las casillas con `aria-invalid="true"`. |
| `disabled` | `boolean` | `false` | Deshabilita todas las casillas. |
| `required` | `boolean` | `false` | Marca las casillas como obligatorias. |
| `value` | `string` | `—` | Cadena OTP controlada. |
| `defaultValue` | `string` | `""` | Cadena OTP inicial para modo uncontrolled. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | Llamado con `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Llamado cuando `status` cambia. |

## Controlled mode and validation

Pasa `value` y `onValueChange` para controlar un campo. `onValueChange` recibe `{ value, formattedValue, status, reason }`, donde `reason` es `"input" | "paste" | "delete" | "step" | "commit" | "reset" | "undo" | "redo" | "programmatic"`. No actualizar `value` rechaza el cambio y conserva el texto y el cursor aprobados.

`status` es `"empty" | "incomplete" | "complete" | "invalid"`. Las entradas incompletas nunca se marcan como invalid; `validate` se ejecuta al confirmar (`Enter` o blur), y devolver `false` o una cadena establece `status = "invalid"` y `aria-invalid="true"`. Combina `describedBy` con el id de un elemento de error para anunciar mensajes.

## Contract and lifecycle

Cada fábrica devuelve un store de Svelte más `value()`, `formattedValue()`, `status()`, `getInputProps(extra?)` (o `getGroupProps()`, `getSlotProps(i)`, `getHiddenInputProps()`), `setValue`, `clear`, `focus`, `undo`, `redo`, `setOptions`, `sync()` y `attach(node)`. `<NumberInput>`, `<MaskedInput>` y `<InputOTP>` soportan `bind:value` y atributos HTML directos. Se exportan `CONTRACT_VERSION`, `GETTER_NAMES`, `INSTANCE_API`, `PatternInputError`, `MaskPatternError` y tipos de utilidad.

## SvelteKit

Todas las importaciones son seguras para SSR. Llama a `field.sync()` dentro de `$effect.pre` al usar fábricas, y envuelve `getInputProps()` en `$derived.by(() => { void $field; return field.getInputProps(); })` para que las actualizaciones reactivas de `aria-invalid` lleguen al DOM.

## Styling hooks

| Selector / Atributo | Dónde | Propósito |
| --- | --- | --- |
| `input[aria-invalid="true"]` | Number, Masked, casillas OTP | Presente solo cuando `status === "invalid"` o `invalid: true` (nunca para incomplete). |
| `input:disabled` | Number, Masked, casillas OTP | Aplicado cuando `disabled: true`. |
| `input[readonly]` | Number, Masked | Aplicado cuando `readOnly: true`. |
| `[role="group"]` | Raíz OTP | Contenedor accesible para diseño flex/grid horizontal. |
| `:focus-visible` | Todos los inputs | Úsalo para anillos de foco accesibles. |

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

Añade la skill de integración para agentes de IA: [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md).

## License

MIT © Zealakit
