import {
  createNumberController,
  getNumberInputProps,
  resolveNumberOptions,
} from "@zealakit/pattern-input";
import { createFieldStore } from "./create-field.js";

export type NumberInputOptions = Parameters<typeof createNumberController>[0];

export function createNumberInput(getOptions: () => NumberInputOptions) {
  const initialOptions = getOptions();
  let resolved = resolveNumberOptions(initialOptions);
  const controller = createNumberController(initialOptions);
  const base = createFieldStore(controller, getOptions);

  return {
    ...base,
    sync(): void {
      const next = getOptions();
      const nextResolved = resolveNumberOptions(next);
      controller.setOptions(next);
      resolved = nextResolved;
    },
    value: () => controller.value,
    formattedValue: () => controller.formattedValue,
    status: () => controller.status,
    getInputProps(extra: Record<string, unknown> = {}) {
      return {
        ...getNumberInputProps(controller.getState(), resolved),
        ...extra,
      };
    },
    setOptions(options: NumberInputOptions): void {
      const nextResolved = resolveNumberOptions(options);
      controller.setOptions(options);
      resolved = nextResolved;
    },
    setValue: (value: number | null) => controller.setValue(value),
    clear: () => controller.clear(),
    focus: (node?: HTMLInputElement) => (node ?? base.getNode())?.focus(),
    undo: () => controller.undo(),
    redo: () => controller.redo(),
  };
}
