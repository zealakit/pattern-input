# Zealakit Pattern Input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Primitives comportementales headless pour les champs de saisie number, masked et one-time-code en Vanilla TypeScript, React, Vue et Svelte.

- **Core** — `@zealakit/pattern-input`, le noyau partagé pour l'analyse, le formatage, l'état du curseur et la liaison DOM `./attach`.
- **Adapters** — un paquet par framework, exposant le même contrat prop-getter.
- **SSR-safe** — l'importation d'un paquet n'accède jamais aux variables globales du navigateur.

Pattern Input gère le formatage, le curseur et la sélection, la navigation au clavier, le collage depuis le presse-papiers, la composition IME et les attributs ARIA. Il ne fournit aucun style ni moteur de validation : vous gardez la maîtrise de l'élément, du CSS et des règles.

> **Note**
> Pattern Input est un ensemble ciblé de primitives headless pour les champs number, masked et one-time-code. Il ne fournit aucun CSS et ne rend aucun balisage stylé, vous laissant le contrôle total du rendu visuel. Les sélecteurs de date, la conversion de devises, les métadonnées téléphoniques et le moteur de validation ne sont pas implémentés.
>
> Pattern Input ne remplace pas une bibliothèque UI complète ni un design system. Utilisez-le lorsque vous avez besoin d'un comportement de champ accessible sans adopter un kit volumineux, ou lorsque les champs de votre bibliothèque actuelle sont difficiles à restyler.

## Which field to use

| Champ | Idéal pour | Type de sortie | Fonctionnalités clés |
| --- | --- | --- | --- |
| Number | Prix, quantités, décimaux, pourcentages | `number \| null` | Séparateurs selon la locale, touches de pas, arrondi, bornes min/max |
| Masked | Numéros fiscaux, téléphones, cartes, clés de licence | `string` (brut sans littéraux) | Masques multiples, `selectMask`, jetons personnalisés, `showLiterals` |
| OTP | Codes 2FA, vérification SMS, PIN | `string` (code compacté) | Focus par case / roving `tabindex`, répartition au collage, champ caché de formulaire |

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/pattern-input` | Headless Core | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.fr-FR.md) |
| `@zealakit/pattern-input-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.fr-FR.md) |
| `@zealakit/pattern-input-react` | React 18 / 19 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.fr-FR.md) |
| `@zealakit/pattern-input-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.fr-FR.md) |
| `@zealakit/pattern-input-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.fr-FR.md) |

Installez core, un adaptateur pour votre framework et `@zealakit/ui-engine` (ou uniquement core + `@zealakit/ui-engine` pour un usage headless).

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

Ceci est la version `1.0.0-beta.5`. Les trois champs (number, masked, OTP) fonctionnent dans chaque adaptateur avec le même contrat prop-getter et les mêmes vecteurs de conformité. Les paquets ne livrent aucun style, aucun moteur de validation et n'enveloppent jamais un champ texte standard.

## Behavior

| Capability | Number | Masked | OTP |
| --- | --- | --- | --- |
| Le curseur survit au formatage et au collage | Yes | Yes | Yes |
| Collage analysé par le champ | Yes | Yes | Yes |
| L'IME valide une seule fois à compositionend | Yes | Yes | Yes |
| inputmode mobile adapté | decimal / numeric | numeric ou text | numeric |
| Modes controlled et uncontrolled | Yes | Yes | Yes |
| Undo / redo avec position du curseur | Yes | Yes | Yes |
| ARIA (`aria-invalid`, libellés, champ caché) | Yes | Yes | Yes |

## Size

Min+gzip par adaptateur × champ, mesuré avec esbuild (`pnpm size`) :

| Adapter | Number | Masked | OTP |
| --- | --- | --- | --- |
| vanilla | 8.5 kB | 7.6 kB | 5.6 kB |
| react | 8.7 kB | 7.8 kB | 5.8 kB |
| vue | 8.4 kB | 7.5 kB | 5.6 kB |
| svelte | 8.3 kB | 7.4 kB | 6.9 kB |

## Examples

Le dossier [`examples/`](https://github.com/zealakit/pattern-input/tree/main/examples) contient des projets d'intégration exécutables pour Vanilla, React, Vue, Svelte et Next.js. Ils illustrent :

- Saisie numérique avec changement de locale en direct (`de-DE` / `en-US` / `vi-VN`)
- Masque téléphonique par pays (`US`, `VN`, `UK`) sans décalage de chiffres en cas de dépassement
- Identifiant fiscal multi-masques (CPF 11 chiffres / CNPJ 14 chiffres) et carte bancaire avec `selectMask` par préfixe (Visa/MC vs Amex)
- Jetons personnalisés avec `showLiterals: "always"`, soumission de formulaire OTP à 6 cases, rejet en mode controlled et validation au blur

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Agent Skills

Ajoutez la skill d'intégration de votre framework au répertoire skills de votre agent :

- [Pattern Input React](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-react.md) — composants, état controlled, style et règles Next.js.
- [Pattern Input Vue](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vue.md) — composants, état v-model, composables et règles Nuxt.
- [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md) — composants, état bind:value, actions et règles SvelteKit.
- [Pattern Input Vanilla](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vanilla.md) — fonctions create*, éléments hôtes et règles de cycle de vie.

## License

MIT © Zealakit
