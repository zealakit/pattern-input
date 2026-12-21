import {
  createMaskedController,
  getMaskedInputProps,
  resolveMaskedOptions,
} from "@zealakit/pattern-input";
import { createFieldStore } from "./create-field.js";

export type MaskedInputOptions = Parameters<typeof createMaskedController>[0];

export function createMaskedInput(getOptions: () => MaskedInputOptions) {
  const initialOptions = getOptions();
  let resolved = resolveMaskedOptions(initialOptions);
  const controller = createMaskedController(initialOptions);
  const base = createFieldStore(controller, getOptions);

  return {
    ...base,
    sync(): void {
      const next = getOptions();
      const nextResolved = resolveMaskedOptions(next);
      controller.setOptions(next);
      resolved = nextResolved;
    },
    value: () => controller.value,
    formattedValue: () => controller.formattedValue,
    status: () => controller.status,
    getInputProps(extra: Record<string, unknown> = {}) {
      return {
        ...getMaskedInputProps(controller.getState(), resolved),
        ...extra,
      };
    },
    setOptions(options: MaskedInputOptions): void {
      const nextResolved = resolveMaskedOptions(options);
      controller.setOptions(options);
      resolved = nextResolved;
    },
    setValue: (value: string) => controller.setValue(value),
    clear: () => controller.clear(),
    focus: (node?: HTMLInputElement) => (node ?? base.getNode())?.focus(),
    undo: () => controller.undo(),
    redo: () => controller.redo(),
  };
}
