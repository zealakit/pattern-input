import type {
  EditableMap,
  FieldStatus,
  KeyInput,
  KeyPlatform,
  StickySelection,
} from "../shared/index.js";
import type { FieldBinding } from "./binding.js";

export type ChangeReason =
  | "input"
  | "paste"
  | "delete"
  | "step"
  | "commit"
  | "reset"
  | "undo"
  | "redo"
  | "programmatic";

export type ValueChange<TValue> = {
  readonly value: TValue;
  readonly formattedValue: string;
  readonly status: FieldStatus;
  readonly reason: ChangeReason;
};

/** What a DOM binding needs to paint the element. */
export type FieldView = {
  readonly text: string;
  readonly map: EditableMap;
  readonly selection: StickySelection;
};

export type FieldControllerOptions<TValue, TOptions> = TOptions & {
  /** Present (even as `null` for number) ⇒ controlled mode. */
  readonly value?: TValue;
  readonly defaultValue?: TValue;
  readonly onValueChange?: (change: ValueChange<TValue>) => void;
  readonly onStatusChange?: (status: FieldStatus) => void;
  /** Log once when switching from controlled to uncontrolled. */
  readonly devWarnings?: boolean;
  /** Injected clock so history merging stays deterministic in tests. */
  readonly now?: () => number;
};

export type FieldController<TState, TEvent, TValue, TOptions> = {
  getState(): TState;
  getView(): FieldView;
  subscribe(listener: () => void): () => void;
  dispatch(event: TEvent): void;
  handleKey(key: KeyInput, platform?: KeyPlatform): boolean;
  setOptions(options: FieldControllerOptions<TValue, TOptions>): void;
  setValue(value: TValue): void;
  clear(): void;
  focus(): void;
  undo(): boolean;
  redo(): boolean;
  destroy(): void;
  readonly value: TValue;
  readonly formattedValue: string;
  readonly status: FieldStatus;
  readonly controlled: boolean;
};

export type PatternInputErrorCode =
  | "CONTROLLED_WITHOUT_HANDLER"
  | "UNSUPPORTED_ELEMENT"
  | "NO_DOM";

export class PatternInputError extends Error {
  readonly code: PatternInputErrorCode;

  constructor(code: PatternInputErrorCode) {
    super(`Pattern input error: ${code}`);
    this.name = "PatternInputError";
    this.code = code;
  }
}

const HISTORY_LIMIT = 100;
const MERGE_WINDOW_MS = 1000;

function isControlled<TValue, TOptions>(
  options: FieldControllerOptions<TValue, TOptions>,
): boolean {
  return "value" in options && options.value !== undefined;
}

function hasHandler<TValue, TOptions>(
  options: FieldControllerOptions<TValue, TOptions>,
): boolean {
  return (
    typeof options.onValueChange === "function" ||
    (options as { readonly readOnly?: boolean }).readOnly === true
  );
}

function reasonFor(event: { readonly type: string }): ChangeReason {
  switch (event.type) {
    case "paste":
      return "paste";
    case "delete":
      return "delete";
    case "step":
      return "step";
    case "commit":
      return "commit";
    case "reset":
      return "reset";
    case "setValue":
      return "programmatic";
    default:
      return "input";
  }
}

/**
 * One DOM-free controller for every field kind: modes, change proposals,
 * bounded history, and a stable `getState()` for `useSyncExternalStore`.
 */
export function createFieldController<
  TState,
  TEvent extends { readonly type: string },
  TValue,
  TOptions,
  TResolved,
>(
  binding: FieldBinding<TState, TEvent, TValue, TOptions, TResolved>,
  initialOptions: FieldControllerOptions<TValue, TOptions>,
): FieldController<TState, TEvent, TValue, TOptions> {
  if (isControlled(initialOptions) && !hasHandler(initialOptions)) {
    throw new PatternInputError("CONTROLLED_WITHOUT_HANDLER");
  }

  let options = initialOptions;
  let resolved = binding.resolve(options);
  let controlled = isControlled(options);
  const initialValue = controlled
    ? (options.value as TValue)
    : options.defaultValue;
  let approved = binding.create(resolved, initialValue);
  let pending: {
    state: TState;
    reason: ChangeReason;
    isInsert?: boolean;
    offset?: number;
    time?: number;
  } | null = null;
  let destroyed = false;
  let warned = false;
  let mergeAnchor: { offset: number; time: number } | null = null;

  const listeners = new Set<() => void>();
  const past: TState[] = [];
  const future: TState[] = [];

  function notify(): void {
    for (const listener of listeners) {
      listener();
    }
  }

  /** True when `next` differs from `previous` in value or status. */
  function changedFrom(previous: TState, next: TState): boolean {
    return (
      !binding.sameValue(binding.valueOf(next), binding.valueOf(previous)) ||
      binding.statusOf(next) !== binding.statusOf(previous)
    );
  }

  /** Report a value/status change (an approved state or a controlled proposal). */
  function emit(
    state: TState,
    reason: ChangeReason,
    previousStatus: FieldStatus,
  ): void {
    const status = binding.statusOf(state);
    options.onValueChange?.({
      value: binding.valueOf(state),
      formattedValue: binding.formattedValue(state),
      status,
      reason,
    });
    if (status !== previousStatus) {
      options.onStatusChange?.(status);
    }
  }

  function pushHistory(previous: TState): void {
    past.push(previous);
    if (past.length > HISTORY_LIMIT) {
      past.shift();
    }
    future.length = 0;
  }

  function dispatch(event: TEvent): void {
    if (destroyed) {
      return;
    }
    const reason = reasonFor(event);
    const next = binding.reduce(approved, event, resolved);
    if (next === approved) {
      return;
    }

    const valueChanged = changedFrom(approved, next);

    // Focus, caret and selection changes are local UI state: adopt them
    // immediately in both modes and never emit a value change (FR-8).
    if (!valueChanged) {
      approved = next;
      notify();
      return;
    }

    const previousStatus = binding.statusOf(approved);
    const now = options.now?.() ?? Date.now();
    const isInsert = event.type === "insert";
    const offset = binding.selectionOf(approved).focus.offset;

    if (controlled) {
      pending = { state: next, reason, isInsert, offset, time: now };
      emit(next, reason, previousStatus);
      return;
    }

    const merges =
      isInsert &&
      mergeAnchor !== null &&
      now - mergeAnchor.time <= MERGE_WINDOW_MS &&
      mergeAnchor.offset === offset;

    if (!merges) {
      pushHistory(approved);
    }
    mergeAnchor = isInsert
      ? { offset: binding.selectionOf(next).focus.offset, time: now }
      : null;

    approved = next;
    emit(next, reason, previousStatus);
    notify();
  }

  function setOptions(
    nextOptions: FieldControllerOptions<TValue, TOptions>,
  ): void {
    if (isControlled(nextOptions) && !hasHandler(nextOptions)) {
      throw new PatternInputError("CONTROLLED_WITHOUT_HANDLER");
    }

    const nextControlled = isControlled(nextOptions);
    const nextResolved = binding.resolve(nextOptions);
    const wasControlled = controlled;
    const previousResolved = resolved;

    /** Repaint when changed options (mask, locale, ...) alter the text. */
    function reformat(): void {
      if (
        binding.format(approved, nextResolved).text ===
        binding.format(approved, previousResolved).text
      ) {
        return;
      }
      const rebuilt = binding.create(nextResolved, binding.valueOf(approved));
      approved =
        (approved as { readonly focused?: boolean }).focused === true
          ? binding.reduce(
              rebuilt,
              { type: "focus" } as unknown as TEvent,
              nextResolved,
            )
          : rebuilt;
      mergeAnchor = null;
      notify();
    }

    options = nextOptions;
    resolved = nextResolved;

    if (!nextControlled) {
      if (wasControlled && nextOptions.devWarnings && !warned) {
        warned = true;
        const globalConsole = (
          globalThis as {
            console?: { warn?: (message: string) => void };
          }
        ).console;
        globalConsole?.warn?.(
          "[pattern-input] switching to uncontrolled keeps the last approved value",
        );
      }
      controlled = false;
      pending = null;
      reformat();
      return;
    }

    controlled = true;

    if (!wasControlled) {
      const value = nextOptions.value as TValue;
      pending = null;
      approved = binding.create(resolved, value);
      mergeAnchor = null;
      notify();
      return;
    }

    const nextValue = nextOptions.value as TValue;

    if (pending) {
      if (binding.sameValue(nextValue, binding.valueOf(pending.state))) {
        const previousApproved = approved;
        if (pending.reason === "undo") {
          past.pop();
          future.push(previousApproved);
          mergeAnchor = null;
        } else if (pending.reason === "redo") {
          future.pop();
          past.push(previousApproved);
          mergeAnchor = null;
        } else {
          const isInsert = pending.isInsert === true;
          const time = pending.time ?? 0;
          const merges =
            isInsert &&
            mergeAnchor !== null &&
            time - mergeAnchor.time <= MERGE_WINDOW_MS &&
            mergeAnchor.offset === pending.offset;
          if (!merges) {
            pushHistory(previousApproved);
          }
          mergeAnchor = isInsert
            ? { offset: binding.selectionOf(pending.state).focus.offset, time }
            : null;
        }
        approved = pending.state;
        pending = null;
        notify();
        return;
      }
      if (binding.sameValue(nextValue, binding.valueOf(approved))) {
        // Rejected proposal: keep the approved state (and its caret).
        pending = null;
        reformat();
        return;
      }
    }

    if (!binding.sameValue(nextValue, binding.valueOf(approved))) {
      const nextApproved = binding.create(resolved, nextValue);
      if (
        binding.sameValue(
          binding.valueOf(nextApproved),
          binding.valueOf(approved),
        )
      ) {
        if (!pending) {
          reformat();
        }
        return;
      }
      approved = nextApproved;
      pending = null;
      mergeAnchor = null;
      notify();
      return;
    }
    if (!pending) {
      reformat();
    }
  }

  function setValue(value: TValue): void {
    if (destroyed) {
      return;
    }
    const previousStatus = binding.statusOf(approved);
    const next = binding.create(resolved, value);
    const changed = changedFrom(approved, next);
    if (controlled) {
      pending = { state: next, reason: "programmatic" };
      if (changed) {
        emit(next, "programmatic", previousStatus);
      }
      return;
    }
    pushHistory(approved);
    mergeAnchor = null;
    approved = next;
    if (changed) {
      emit(next, "programmatic", previousStatus);
    }
    notify();
  }

  function clear(): void {
    setValue(binding.emptyValue);
  }

  function focus(): void {
    dispatch({ type: "focus" } as unknown as TEvent);
  }

  function undo(): boolean {
    if (past.length === 0) {
      return false;
    }
    const previousStatus = binding.statusOf(approved);
    const target = past[past.length - 1];
    const changed = changedFrom(approved, target);
    if (controlled) {
      pending = { state: target, reason: "undo" };
      if (changed) {
        emit(target, "undo", previousStatus);
      }
      return true;
    }
    past.pop();
    future.push(approved);
    mergeAnchor = null;
    approved = target;
    if (changed) {
      emit(target, "undo", previousStatus);
    }
    notify();
    return true;
  }

  function redo(): boolean {
    if (future.length === 0) {
      return false;
    }
    const previousStatus = binding.statusOf(approved);
    const target = future[future.length - 1];
    const changed = changedFrom(approved, target);
    if (controlled) {
      pending = { state: target, reason: "redo" };
      if (changed) {
        emit(target, "redo", previousStatus);
      }
      return true;
    }
    future.pop();
    past.push(approved);
    mergeAnchor = null;
    approved = target;
    if (changed) {
      emit(target, "redo", previousStatus);
    }
    notify();
    return true;
  }

  function handleKey(key: KeyInput, platform?: KeyPlatform): boolean {
    const event = binding.keyToEvent(key, approved, resolved, platform);
    if (event === null) {
      return false;
    }
    dispatch(event);
    return true;
  }

  return {
    getState: () => approved,
    getView() {
      const formatted = binding.format(approved, resolved);
      return {
        text: formatted.text,
        map: formatted.map,
        selection: binding.selectionOf(approved),
      };
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    dispatch,
    handleKey,
    setOptions,
    setValue,
    clear,
    focus,
    undo,
    redo,
    destroy() {
      destroyed = true;
      listeners.clear();
      past.length = 0;
      future.length = 0;
      pending = null;
    },
    get value() {
      return binding.valueOf(approved);
    },
    get formattedValue() {
      return binding.formattedValue(approved);
    },
    get status() {
      return binding.statusOf(approved);
    },
    get controlled() {
      return controlled;
    },
  };
}
