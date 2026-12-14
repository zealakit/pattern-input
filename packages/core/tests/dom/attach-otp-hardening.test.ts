import assert from "node:assert/strict";
import { test } from "node:test";
import { createOtpController } from "../../dist/index.js";
import { attachOtpGroup, createOtpSlotRegistry } from "../../dist/dom/index.js";

test("hardening P1.1: dynamic OTP slot removal/replacement removes all 7 listeners and avoids per-keydown getComputedStyle", () => {
  const group = document.createElement("div");
  const slot0a = document.createElement("input");
  const slot0b = document.createElement("input");
  const slot1 = document.createElement("input");
  group.append(slot0a, slot1);
  document.body.append(group);

  let addedOnSlot0a = 0;
  let removedOnSlot0a = 0;
  const origAdd = slot0a.addEventListener.bind(slot0a);
  const origRemove = slot0a.removeEventListener.bind(slot0a);
  slot0a.addEventListener = ((
    type: string,
    listener: EventListenerOrEventListenerObject,
    opts?: boolean | AddEventListenerOptions,
  ) => {
    addedOnSlot0a += 1;
    return origAdd(type, listener, opts);
  }) as typeof slot0a.addEventListener;
  slot0a.removeEventListener = ((
    type: string,
    listener: EventListenerOrEventListenerObject,
    opts?: boolean | EventListenerOptions,
  ) => {
    removedOnSlot0a += 1;
    return origRemove(type, listener, opts);
  }) as typeof slot0a.removeEventListener;

  const controller = createOtpController({
    length: 2,
    onValueChange: () => {},
  });
  const registry = createOtpSlotRegistry();
  const ref0 = registry.refFor(0);
  const ref1 = registry.refFor(1);
  ref0(slot0a);
  ref1(slot1);

  const detach = attachOtpGroup(group, controller, registry);
  assert.ok(
    addedOnSlot0a >= 7,
    `expected >= 7 listeners, got ${addedOnSlot0a}`,
  );
  assert.equal(removedOnSlot0a, 0);

  // Replace slot0a with slot0b
  group.replaceChild(slot0b, slot0a);
  ref0(slot0b);
  assert.equal(
    removedOnSlot0a,
    addedOnSlot0a,
    `expected all ${addedOnSlot0a} listeners removed when slot0a is replaced`,
  );

  // Verify getComputedStyle is not called per keydown
  const origGetComputedStyle = globalThis.getComputedStyle;
  let styleCalls = 0;
  globalThis.getComputedStyle = ((el: Element, pseudo?: string | null) => {
    styleCalls += 1;
    return origGetComputedStyle(el, pseudo);
  }) as typeof globalThis.getComputedStyle;

  try {
    slot0b.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }),
    );
    slot0b.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }),
    );
    assert.equal(
      styleCalls,
      0,
      "keydown must not call getComputedStyle on every keystroke",
    );
  } finally {
    globalThis.getComputedStyle = origGetComputedStyle;
  }

  detach();
  group.remove();
});
