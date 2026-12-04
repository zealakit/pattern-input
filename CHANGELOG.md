# Changelog

All notable changes to this project are documented here. Every package shares one version;
`@zealakit/pattern-input` is a required peer dependency of each adapter.

## Unreleased (engine)

No version is set and nothing here is published (D23).

### Breaking

- **`@zealakit/pattern-input` and `@zealakit/ui-engine` (`^1.0.0-beta.1`) are required peers for every adapter.** Install them next
  to the package: `npm i @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine`.
- The controllers use the engine's composition guard and IME gate (E2/E30/E31) instead of their own
  copies. Behaviour is unchanged.

### Fixed

- The Svelte invalid-field example updates `aria-invalid` after blur (it used to spread a one-time
  props snapshot).
- Firefox's `insertText` (`beforeinput` with `inputType: "insertCompositionText"`, followed by a
  non-composing `input` event) no longer inserts the code twice: the IME gate ignores the trailing
  input after a composition ends, so all OTP cells keep the typed digits.
