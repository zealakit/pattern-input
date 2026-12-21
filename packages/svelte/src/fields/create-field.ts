import { writable } from "svelte/store";
import { attachInput } from "@zealakit/pattern-input/attach";
import type { FieldController } from "@zealakit/pattern-input";

/** Shared factory: a readable store of state plus attach/sync helpers. */
export function createFieldStore<
  TState,
  TEvent extends { readonly type: string },
  TValue,
  TOptions,
>(
  controller: FieldController<TState, TEvent, TValue, TOptions>,
  getOptions: () => Parameters<typeof controller.setOptions>[0],
) {
  const store = writable(controller.getState(), () => {
    store.set(controller.getState());
    return controller.subscribe(() => {
      store.set(controller.getState());
    });
  });

  let attachedNode: HTMLInputElement | null = null;

  return {
    subscribe: store.subscribe,
    sync(): void {
      controller.setOptions(getOptions());
    },
    attach(node: HTMLInputElement): () => void {
      attachedNode = node;
      const detach = attachInput(node, controller);
      return () => {
        if (attachedNode === node) {
          attachedNode = null;
        }
        detach();
      };
    },
    getNode(): HTMLInputElement | null {
      return attachedNode;
    },
    destroy(): void {
      controller.destroy();
    },
  };
}
