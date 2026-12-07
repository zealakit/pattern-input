<script lang="ts">
import { onDestroy } from "svelte";
import { fieldAction } from "../actions/field.js";
import {
  createNumberInput,
  type NumberInputOptions,
} from "../fields/number-input.js";

type Props = {
  value?: number | null;
  options?: Record<string, unknown>;
  onchange?: (change: unknown) => void;
  [key: string]: unknown;
};

let { value = $bindable(), options = {}, onchange, ...rest }: Props = $props();

const controlled = $derived(value !== undefined);

const field = createNumberInput(
  () =>
    ({
      ...(options as object),
      ...(controlled ? { value } : {}),
      onValueChange: (change) => {
        if (controlled && !onchange) {
          value = change.value;
        }
        onchange?.(change);
      },
    }) as NumberInputOptions,
);

$effect.pre(() => {
  field.sync();
});

onDestroy(() => {
  field.destroy();
});

// The getter reads controller state imperatively; subscribing to the store
// makes Svelte re-run it (aria-invalid, aria-describedby).
const inputProps = $derived.by(() => {
  void $field;
  return field.getInputProps(rest);
});

// Render the initial text as a value attribute only on the server; on the
// client the DOM binding owns `el.value` (D5).
const serverValue = $derived(
  typeof window === "undefined" ? { value: field.formattedValue() } : {},
);
</script>

<input use:fieldAction={field} {...inputProps} {...serverValue} />
