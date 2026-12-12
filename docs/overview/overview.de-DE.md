# Zealakit Pattern Input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Headless-Verhaltensprimitive für Number-, Masked- und One-Time-Code-Eingabefelder in Vanilla TypeScript, React, Vue und Svelte.

- **Core** — `@zealakit/pattern-input`, der gemeinsame Kernel für Parsing, Formatierung, Caret-Zustand und die `./attach`-DOM-Bindung.
- **Adapters** — ein Paket pro Framework mit demselben Prop-Getter-Vertrag.
- **SSR-sicher** — der Import eines Pakets greift niemals auf Browser-Globals zu.

Pattern Input übernimmt Formatierung, Caret und Selektion, Tastaturnavigation, Einfügen aus der Zwischenablage, IME-Komposition und ARIA-Attribute. Es liefert weder Styles noch eine Validierungs-Engine: Element, CSS und Regeln bleiben vollständig bei dir.

> **Note**
> Pattern Input ist eine fokussierte, headless Sammlung von Primitiven für Number-, Masked- und One-Time-Code-Felder. Es liefert kein CSS und rendert kein gestyltes Markup, sodass du die volle Kontrolle über das Erscheinungsbild behältst. Datumsauswahl, Währungsumrechnung, Telefonnummern-Metadaten und eine Validierungs-Engine sind nicht implementiert.
>
> Pattern Input ist kein Ersatz für eine vollständige UI-Bibliothek oder ein Design-System. Nutze es, wenn du barrierefreies Eingabeverhalten ohne ein großes Kit benötigst oder wenn sich die Felder deiner aktuellen Bibliothek schwer umstylen lassen.

## Which field to use

| Feld | Geeignet für | Ausgabetyp | Hauptfunktionen |
| --- | --- | --- | --- |
| Number | Preise, Mengen, Dezimalzahlen, Prozentwerte | `number \| null` | Locale-Trennzeichen, Schritt-Tasten, Rundung, min/max-Begrenzung |
| Masked | Steuernummern, Telefonnummern, Kartennummern, Lizenzschlüssel | `string` (Rohwert ohne Literale) | Multi-Masken-Alternativen, `selectMask`, eigene Tokens, `showLiterals` |
| OTP | 2FA-Codes, SMS-Verifizierung, PINs | `string` (kompaktierter Code) | Fokus pro Feld / roving `tabindex`, Einfüge-Verteilung, verstecktes Formularfeld |

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/pattern-input` | Headless Core | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.de-DE.md) |
| `@zealakit/pattern-input-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.de-DE.md) |
| `@zealakit/pattern-input-react` | React 18 / 19 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.de-DE.md) |
| `@zealakit/pattern-input-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.de-DE.md) |
| `@zealakit/pattern-input-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.de-DE.md) |

Installiere Core, einen Adapter für dein Framework und `@zealakit/ui-engine` (oder nur Core + `@zealakit/ui-engine` für Headless-Nutzung).

## Installation

```bash
# React
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine

# Vue
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vue @zealakit/ui-engine

# Svelte
pnpm add @zealakit/pattern-input @zealakit/pattern-input-svelte @zealakit/ui-engine

# Vanilla
pnpm add @zealakit/pattern-input @zealakit/pattern-input-vanilla @zealakit/ui-engine

# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine
```

## Status

Dies ist `1.0.0-beta.5`. Alle drei Felder (Number, Masked, OTP) funktionieren in jedem Adapter mit demselben Prop-Getter-Vertrag und identischen Konformitätsvektoren. Die Pakete liefern keine Styles, keine Validierungs-Engine und umschließen niemals ein normales Text-Input.

## Behavior

| Capability | Number | Masked | OTP |
| --- | --- | --- | --- |
| Caret bleibt nach Formatierung und Einfügen erhalten | Yes | Yes | Yes |
| Einfügen wird vom Feld geparst | Yes | Yes | Yes |
| IME übernimmt genau einmal bei compositionend | Yes | Yes | Yes |
| Korrektes mobiles inputmode | decimal / numeric | numeric oder text | numeric |
| Controlled- und Uncontrolled-Modi | Yes | Yes | Yes |
| Undo / Redo mit Caret-Position | Yes | Yes | Yes |
| ARIA (`aria-invalid`, Labels, Hidden Input) | Yes | Yes | Yes |

## Size

Min+gzip pro Adapter × Feld, gemessen mit esbuild (`pnpm size`):

| Adapter | Number | Masked | OTP |
| --- | --- | --- | --- |
| vanilla | 8.5 kB | 7.6 kB | 5.6 kB |
| react | 8.7 kB | 7.8 kB | 5.8 kB |
| vue | 8.4 kB | 7.5 kB | 5.6 kB |
| svelte | 8.3 kB | 7.4 kB | 6.9 kB |

## Examples

Der Ordner [`examples/`](https://github.com/zealakit/pattern-input/tree/main/examples) enthält ausführbare Integrationsprojekte für Vanilla, React, Vue, Svelte und Next.js. Sie zeigen:

- Zahleneingabe mit Live-Locale-Wechsel (`de-DE` / `en-US` / `vi-VN`)
- Länderspezifische Telefonmaske (`US`, `VN`, `UK`) ohne Ziffernverschiebung bei Überlauf
- Multi-Masken-Steuer-ID (CPF 11-stellig / CNPJ 14-stellig) und präfixgesteuerte `selectMask`-Zahlungskarte (Visa/MC vs. Amex)
- Eigene Tokens mit `showLiterals: "always"`, 6-Feld-OTP-Formularversand, Ablehnung im Controlled-Modus und Blur-Validierung

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Agent Skills

Füge den Integrations-Skill für dein Framework zum Skills-Verzeichnis deines Agents hinzu:

- [Pattern Input React](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-react.md) — Komponenten, Controlled State, Styling und Next.js-Regeln.
- [Pattern Input Vue](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vue.md) — Komponenten, v-model State, Composables und Nuxt-Regeln.
- [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md) — Komponenten, bind:value State, Actions und SvelteKit-Regeln.
- [Pattern Input Vanilla](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vanilla.md) — create*-Funktionen, Host-Elemente und Lifecycle-Regeln.

## License

MIT © Zealakit
