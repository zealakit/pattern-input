import {
  createOtpController,
  getOtpGroupProps,
  getOtpHiddenInputProps,
  getOtpSlotProps,
  resolveOtpOptions,
} from "@zealakit/pattern-input";
import {
  attachOtpGroup,
  createOtpSlotRegistry,
} from "@zealakit/pattern-input/attach";
import { createFieldStore } from "./create-field.js";

export type OtpInputOptions = Parameters<typeof createOtpController>[0];

export function createOtpInput(getOptions: () => OtpInputOptions) {
  const initialOptions = getOptions();
  let resolved = resolveOtpOptions(initialOptions);
  const controller = createOtpController(initialOptions);
  const base = createFieldStore(controller, getOptions);
  const registry = createOtpSlotRegistry();

  return {
    ...base,
    sync(): void {
      const next = getOptions();
      const nextResolved = resolveOtpOptions(next);
      controller.setOptions(next);
      resolved = nextResolved;
    },
    /** Slots register here by index; see `otpSlotAction`. */
    registry,
    value: () => controller.value,
    formattedValue: () => controller.formattedValue,
    status: () => controller.status,
    /** Character currently in slot `index` (server render only). */
    slotValue: (index: number) => controller.getState().slots[index] ?? "",
    getGroupProps() {
      return getOtpGroupProps(controller.getState(), resolved);
    },
    getSlotProps(index: number) {
      return getOtpSlotProps(controller.getState(), resolved, index);
    },
    getHiddenInputProps() {
      return getOtpHiddenInputProps(controller.getState(), resolved);
    },
    attach(node: HTMLElement): () => void {
      return attachOtpGroup(node, controller, registry);
    },
    setOptions(options: OtpInputOptions): void {
      const nextResolved = resolveOtpOptions(options);
      controller.setOptions(options);
      resolved = nextResolved;
    },
    setValue: (value: string) => controller.setValue(value),
    clear: () => controller.clear(),
    focus: () => {
      const slots = registry.getSlots();
      const target =
        slots[controller.getState().activeIndex] ?? slots.find(Boolean);
      target?.focus();
    },
    undo: () => controller.undo(),
    redo: () => controller.redo(),
  };
}
