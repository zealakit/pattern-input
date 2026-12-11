# @zealakit/pattern-input-vue

[English](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Composables et composants avec render-function pour les champs number, masked et one-time-code dans Vue 3.5+.

> **Note**
> Ce paquet ne fournit aucun CSS, aucune classe et aucun moteur de validation. Il attache le comportement aux éléments qui vous appartiennent ; vous gardez le contrôle total du style et des règles.

## Install

```bash
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vue @zealakit/ui-engine
```

`@zealakit/pattern-input` et `@zealakit/ui-engine` (`^1.0.0-beta.2`) sont des peer dependencies requises.

## Number input

### Quick start

```vue
<script setup lang="ts">
import { ref } from "vue";
import { NumberInput, useNumberInput } from "@zealakit/pattern-input-vue";

const amount = ref<number | null>(null);
const field = useNumberInput(() => ({ maximumFractionDigits: 2 }));
</script>

<template>
  <NumberInput v-model="amount" id="price" placeholder="1,234.56" :options="{ min: 0 }" />
  <input v-bind="field.getInputProps({ id: 'price-hook' })" :ref="field.inputRef" />
</template>
```

### NumberOptions

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `locale` | `string` | `"en-US"` (`.`, `,`) | Locale utilisée une fois pour résoudre les séparateurs via `Intl.NumberFormat`. |
| `decimalSeparator` | `string` | Depuis `locale` | Séparateur décimal explicite (remplace `locale`). |
| `groupSeparator` | `string` | Depuis `locale` | Séparateur de milliers. Passez `""` pour désactiver le groupement. |
| `minimumFractionDigits` | `number` | `0` | Nombre minimal de décimales complétées à la validation. |
| `maximumFractionDigits` | `number` | `20` | Nombre maximal de décimales acceptées à la saisie ou arrondies à la validation. |
| `rounding` | `"truncate" \| "round-half-up" \| "round-half-even"` | `"round-half-up"` | Mode d'arrondi à la validation quand `value` dépasse `maximumFractionDigits`. |
| `min` | `number` | `—` | Valeur numérique minimale autorisée. |
| `max` | `number` | `—` | Valeur numérique maximale autorisée. |
| `step` | `number` | `1` | Pas d'incrément/décrément pour `ArrowUp` / `ArrowDown`. |
| `largeStep` | `number` | `step * 10` | Grand pas pour `PageUp` / `PageDown`. |
| `allowNegative` | `boolean` | `min === undefined \| min < 0` | Indique si les nombres négatifs et la touche `-` sont acceptés. |
| `clampBehavior` | `"blur" \| "none"` | `"blur"` | `"blur"` borne à `[min, max]` à la validation ; `"none"` garde la valeur et marque `invalid`. |
| `validate` | `(value, ctx) => boolean \| string \| undefined` | `—` | Callback de validation exécuté à la validation (`false` ou chaîne marque `invalid`). |
| `invalid` | `boolean` | `false` | Force `aria-invalid="true"` depuis l'extérieur. |
| `describedBy` | `string` | `—` | Transmis à `aria-describedby`. |
| `required` | `boolean` | `false` | Transmis comme `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | Désactive l'interaction du champ. |
| `readOnly` | `boolean` | `false` | Empêche la modification tout en autorisant le focus et la sélection. |
| `value` | `number \| null` | `—` | Valeur contrôlée (même `null` active le mode controlled). |
| `defaultValue` | `number \| null` | `null` | Valeur initiale pour le mode uncontrolled. |
| `onValueChange` | `(change: ValueChange<number \| null>) => void` | `—` | Appelé avec `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Appelé lors des transitions de `status`. |

## Masked input

### Quick start

```vue
<script setup lang="ts">
import { ref } from "vue";
import { MaskedInput, useMaskedInput } from "@zealakit/pattern-input-vue";

const tax = ref("");
const card = useMaskedInput(() => ({
  mask: ["9999 9999 9999 9999", "9999 999999 99999"],
  selectMask: (raw) => (/^3[47]/.test(raw) ? 1 : 0),
}));
</script>

<template>
  <MaskedInput v-model="tax" id="tax" :options="{ mask: '999.999.999-99' }" />
  <input v-bind="card.getInputProps({ id: 'card' })" :ref="card.inputRef" />
</template>
```

### Mask pattern syntax

| Jeton | Correspond à | Exemple |
| --- | --- | --- |
| `9` | Un chiffre ASCII `[0-9]` | `"999-999"` |
| `a` | Une lettre ASCII `[A-Za-z]` | `"aaa-999"` |
| `*` | Un alphanumérique `[A-Za-z0-9]` | `"****"` |
| `\x` | Caractère littéral échappé (`\9`, `\a`, `\*`, `\[`, `\{`, `\\`) | `"\9-999"` |
| `[...]` | Section optionnelle ; l'omettre n'empêche pas `complete` | `"(999) 999-9999[ x999]"` |
| `{n}`, `{n,m}`, `{n,}` | Répète le jeton précédent (`{n,}` limité à 64 emplacements) | `"9{4}-9{2,4}"` |
| Clé personnalisée | Caractère défini dans `tokens` avec `{ test, transform? }` | `"AA-9999-HH"` |

### MaskedOptions

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `mask` | `string \| readonly string[]` | **required** | Motif ou tableau ordonné de motifs alternatifs. |
| `tokens` | `Record<string, MaskTokenDefinition>` | `{}` | Définitions de jetons personnalisés (`{ test: RegExp, transform?: "upper" \| "lower" }`). |
| `selectMask` | `(raw: string, alternatives: readonly string[]) => number` | `—` | Sélecteur base 0 pour tableau `mask`. Hors limites, revient à la première correspondance. |
| `showLiterals` | `"filled" \| "always"` | `"filled"` | `"always"` affiche tout le modèle de masque avec `placeholderChar`. |
| `placeholderChar` | `string` | `"_"` | Caractère de substitution affiché pour les emplacements vides avec `showLiterals: "always"`. |
| `inputMode` | `"text" \| "numeric"` | Auto | Par défaut `"numeric"` lorsque chaque emplacement n'accepte que des chiffres. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Callback de validation à la confirmation (`ctx` inclut `status` et `formattedValue`). |
| `invalid` | `boolean` | `false` | Force `aria-invalid="true"` depuis l'extérieur. |
| `describedBy` | `string` | `—` | Transmis à `aria-describedby`. |
| `required` | `boolean` | `false` | Transmis comme `aria-required` / `required`. |
| `disabled` | `boolean` | `false` | Désactive l'interaction du champ. |
| `readOnly` | `boolean` | `false` | Empêche la modification tout en autorisant le focus et la sélection. |
| `value` | `string` | `—` | Valeur brute contrôlée (sans littéraux). |
| `defaultValue` | `string` | `""` | Valeur brute initiale pour le mode uncontrolled. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | Appelé avec `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Appelé lors des transitions de `status`. |

### Phone, multi-mask, and custom token recipes

Choisissez la bonne stratégie de motif pour chaque format réel. Évitez de mélanger des motifs téléphoniques ambigus comme `["(999) 999-9999", "+9 (999) 999-9999"]` sur un même champ : saisir un 11e chiffre décale l'indicatif régional dans l'indicatif pays. Changez plutôt un seul `mask` exact selon le pays sélectionné.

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

```vue
<script setup lang="ts">
import { ref } from "vue";
import { InputOTP } from "@zealakit/pattern-input-vue";

const code = ref("");
</script>

<template>
  <InputOTP v-model="code" :max-length="6" name="code" label="Verification code">
    <InputOTP.Group>
      <InputOTP.Slot :index="0" />
      <InputOTP.Slot :index="1" />
      <InputOTP.Slot :index="2" />
    </InputOTP.Group>
    <InputOTP.Separator>-</InputOTP.Separator>
    <InputOTP.Group>
      <InputOTP.Slot :index="3" />
      <InputOTP.Slot :index="4" />
      <InputOTP.Slot :index="5" />
    </InputOTP.Group>
  </InputOTP>
</template>
```

### OtpOptions

| Option | Type | Défaut | Description |
| --- | --- | --- | --- |
| `length` / `maxLength` | `number` | **required** | Nombre de cases OTP (`1..32`). Les composants utilisent `maxLength` ; les fabriques utilisent `length`. |
| `type` | `"numeric" \| "alphanumeric"` | `"numeric"` | Classe de caractères autorisée par case. |
| `transform` | `"upper" \| "lower"` | `—` | Transformation de casse quand `type: "alphanumeric"`. |
| `autocomplete` | `"one-time-code" \| "off"` | `"one-time-code"` | Appliqué à la case 0 pour le remplissage automatique SMS/OS. |
| `name` | `string` | `—` | Nom du champ de formulaire pour l'`<input>` caché agrégé. |
| `label` | `string` | `—` | `aria-label` accessible du groupe. |
| `labelledBy` | `string` | `—` | `aria-labelledby` accessible du groupe. |
| `describedBy` | `string` | `—` | Transmis à `aria-describedby` du groupe. |
| `slotLabel` | `(index: number, length: number) => string` | `Character i of n` | Générateur de libellé accessible par case. |
| `validate` | `(raw, ctx) => boolean \| string \| undefined` | `—` | Callback de validation exécuté à la confirmation. |
| `invalid` | `boolean` | `false` | Marque le groupe et les cases `aria-invalid="true"`. |
| `disabled` | `boolean` | `false` | Désactive toutes les cases de saisie. |
| `required` | `boolean` | `false` | Marque les cases comme requises. |
| `value` | `string` | `—` | Chaîne OTP contrôlée. |
| `defaultValue` | `string` | `""` | Chaîne OTP initiale pour le mode uncontrolled. |
| `onValueChange` | `(change: ValueChange<string>) => void` | `—` | Appelé avec `{ value, formattedValue, status, reason }`. |
| `onStatusChange` | `(status: FieldStatus) => void` | `—` | Appelé lors des transitions de `status`. |

## Controlled mode and validation

Passez `value` et `onValueChange` pour contrôler un champ. `onValueChange` reçoit `{ value, formattedValue, status, reason }`, où `reason` vaut `"input" | "paste" | "delete" | "step" | "commit" | "reset" | "undo" | "redo" | "programmatic"`. Ne pas mettre à jour `value` rejette la modification et conserve le texte et le curseur approuvés.

`status` vaut `"empty" | "incomplete" | "complete" | "invalid"`. Les saisies incomplètes ne sont jamais marquées invalid ; `validate` s'exécute à la confirmation (`Enter` ou blur), et retourner `false` ou une chaîne définit `status = "invalid"` et `aria-invalid="true"`. Associez `describedBy` à l'id d'un élément d'erreur pour annoncer les messages.

## Contract and lifecycle

Chaque composable retourne `state` réactif, `value()`, `formattedValue()`, `status()`, `inputRef`, `getInputProps(extra?)` (ou `getGroupProps()`, `getSlotProps(i)`, `getHiddenInputProps()`), `setValue`, `clear`, `focus`, `undo` et `redo`. `<NumberInput>`, `<MaskedInput>` et `<InputOTP>` supportent `v-model` et les attributs HTML transmis directement. `CONTRACT_VERSION`, `GETTER_NAMES`, `INSTANCE_API`, `PatternInputError`, `MaskPatternError` et les types utilitaires sont exportés.

## Nuxt

Toutes les importations sont compatibles SSR (aucune variable globale du navigateur au niveau supérieur du module). Encapsulez les démos interactives côté client ou utilisez `<script setup>` afin que la notation par point (`InputOTP.Slot`) compile proprement.

## Styling hooks

| Sélecteur / Attribut | Où | Rôle |
| --- | --- | --- |
| `input[aria-invalid="true"]` | Number, Masked, cases OTP | Présent uniquement quand `status === "invalid"` ou `invalid: true` (jamais pour incomplete). |
| `input:disabled` | Number, Masked, cases OTP | Appliqué quand `disabled: true`. |
| `input[readonly]` | Number, Masked | Appliqué quand `readOnly: true`. |
| `[role="group"]` | Racine OTP | Conteneur accessible pour une disposition flex/grid horizontale. |
| `:focus-visible` | Tous les champs | À utiliser pour des anneaux de focus accessibles. |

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

Ajoutez la skill d'intégration pour les agents de code IA : [Pattern Input Vue](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vue.md).

## License

MIT © Zealakit
