# Changelog

All notable changes to this project are documented here. Every package shares one version;
`@zealakit/pattern-input` is a required peer dependency of each adapter.

## 1.0.0-beta.4

### Fixed

- **Unicode, autofill & RTL OTP:** Aligned Unicode code point handling, improved autofill fallback, tightened numeric/masked input bounds, fixed RTL OTP navigation, and hardened Svelte lifecycle cleanup.

### Changed

- **Engine peer updated to `@zealakit/ui-engine@^1.0.0-beta.2`** across all 5 packages (`core`, `vanilla`, `react`, `vue`, `svelte`).
- **DevDependency upgrades:** upgraded `@types/node` (`^26.6.11`), `oxlint` (`1.96.0`), `oxfmt` (`0.81.0`), `@types/react` (`^19.3.3`), `@sveltejs/package` (`^3.0.3`), `svelte` (`^5.60.2`), `svelte-check` (`^4.7.9`), and `vue` (`^3.5.47`), and exposed `customElements` in `packages/svelte/tests/setup.ts` for Svelte `5.60.2`.

## 1.0.0-beta.3 (engine)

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
