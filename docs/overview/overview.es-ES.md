# Zealakit Pattern Input

[English](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/pattern-input/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Primitivas de comportamiento headless para campos de entrada number, masked y one-time-code en Vanilla TypeScript, React, Vue y Svelte.

- **Core** — `@zealakit/pattern-input`, el núcleo compartido para parseo, formateo, estado del cursor y el enlace DOM `./attach`.
- **Adapters** — un paquete por framework, con el mismo contrato prop-getter.
- **SSR-safe** — importar un paquete nunca accede a variables globales del navegador.

Pattern Input gestiona el formateo, el cursor y la selección, la navegación por teclado, el pegado desde el portapapeles, la composición IME y los atributos ARIA. No incluye estilos ni motor de validación: tú controlas el elemento, el CSS y las reglas.

> **Note**
> Pattern Input es un conjunto enfocado y headless de primitivas para campos number, masked y one-time-code. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total de la apariencia. Los selectores de fecha, la conversión de divisas, los metadatos de números telefónicos y el motor de validación no están implementados.
>
> Pattern Input no sustituye a una biblioteca de UI completa ni a un sistema de diseño. Úsalo cuando necesites comportamiento de campos accesible sin adoptar un kit grande, o cuando los campos de tu biblioteca actual sean difíciles de reestilar.

## Which field to use

| Campo | Ideal para | Tipo de salida | Funciones clave |
| --- | --- | --- | --- |
| Number | Precios, cantidades, decimales, porcentajes | `number \| null` | Separadores por locale, teclas de paso, redondeo, límites min/max |
| Masked | NIF/CIF, teléfonos, tarjetas, claves de licencia | `string` (valor sin literales) | Múltiples máscaras, `selectMask`, tokens personalizados, `showLiterals` |
| OTP | Códigos 2FA, verificación SMS, PINs | `string` (código compactado) | Foco por casilla / roving `tabindex`, distribución al pegar, input oculto de formulario |

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/pattern-input` | Headless Core | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/core/overview.es-ES.md) |
| `@zealakit/pattern-input-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vanilla/overview.es-ES.md) |
| `@zealakit/pattern-input-react` | React 18 / 19 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/react/overview.es-ES.md) |
| `@zealakit/pattern-input-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/vue/overview.es-ES.md) |
| `@zealakit/pattern-input-svelte` | Svelte 5 | [Overview](https://github.com/zealakit/pattern-input/blob/main/docs/packages/svelte/overview.es-ES.md) |

Instala core, un adaptador para tu framework y `@zealakit/ui-engine` (o solo core + `@zealakit/ui-engine` para uso headless).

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

Esta es la versión `1.0.0-beta.4`. Los tres campos (number, masked, OTP) funcionan en cada adaptador, con el mismo contrato prop-getter y vectores de conformidad. Los paquetes no incluyen estilos, ni motor de validación, y nunca envuelven un input de texto plano.

## Behavior

| Capability | Number | Masked | OTP |
| --- | --- | --- | --- |
| El cursor sobrevive al formateo y pegado | Yes | Yes | Yes |
| El pegado es procesado por el campo | Yes | Yes | Yes |
| IME confirma una sola vez en compositionend | Yes | Yes | Yes |
| inputmode correcto en móvil | decimal / numeric | numeric o text | numeric |
| Modos controlled y uncontrolled | Yes | Yes | Yes |
| Undo / redo con posición del cursor | Yes | Yes | Yes |
| ARIA (`aria-invalid`, etiquetas, input oculto) | Yes | Yes | Yes |

## Size

Min+gzip por adaptador × campo, medido con esbuild (`pnpm size`):

| Adapter | Number | Masked | OTP |
| --- | --- | --- | --- |
| vanilla | 8.5 kB | 7.6 kB | 5.6 kB |
| react | 8.7 kB | 7.8 kB | 5.8 kB |
| vue | 8.4 kB | 7.5 kB | 5.6 kB |
| svelte | 8.3 kB | 7.4 kB | 6.9 kB |

## Examples

La carpeta [`examples/`](https://github.com/zealakit/pattern-input/tree/main/examples) contiene proyectos de integración ejecutables para Vanilla, React, Vue, Svelte y Next.js. Demuestran:

- Entrada numérica con cambio de locale en vivo (`de-DE` / `en-US` / `vi-VN`)
- Máscara telefónica por país (`US`, `VN`, `UK`) sin desplazamiento de dígitos al exceder
- Identificador fiscal multimáscara (CPF 11 dígitos / CNPJ 14 dígitos) y tarjeta de pago con `selectMask` por prefijo (Visa/MC vs Amex)
- Tokens personalizados con `showLiterals: "always"`, envío de formulario OTP de 6 casillas, rechazo en modo controlled y validación en blur

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs
```

## Agent Skills

Añade la skill de integración de tu framework al directorio skills de tu agente:

- [Pattern Input React](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-react.md) — componentes, estado controlled, estilos y reglas de Next.js.
- [Pattern Input Vue](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vue.md) — componentes, v-model, composables y reglas de Nuxt.
- [Pattern Input Svelte](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-svelte.md) — componentes, bind:value, actions y reglas de SvelteKit.
- [Pattern Input Vanilla](https://github.com/zealakit/pattern-input/blob/main/skills/pattern-input-vanilla.md) — funciones create*, elementos anfitrión y reglas de ciclo de vida.

## License

MIT © Zealakit
