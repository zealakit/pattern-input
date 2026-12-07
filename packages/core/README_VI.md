# @zealakit/pattern-input

[English](https://github.com/zealakit/pattern-input/blob/main/packages/core/README.md) | [Tiếng Việt](https://github.com/zealakit/pattern-input/blob/main/packages/core/README_VI.md) | [中文](https://github.com/zealakit/pattern-input/blob/main/packages/core/README_CN.md)

![Zealakit Pattern Input cover](https://github.com/zealakit/pattern-input/blob/main/assets/images/pattern-input-cover.jpg?raw=true)

Kernel headless độc lập framework của Pattern Input. Package expose hai entry công khai — bề mặt `.` thuần và các helper gắn DOM tại `./attach`.

> **Note**
> Package này không ship CSS, không class và không có validation engine. Dùng trực tiếp `@zealakit/pattern-input` cho state machine headless, hoặc kết hợp với một adapter framework.

## Install

```bash
# Headless core only
pnpm add @zealakit/pattern-input @zealakit/ui-engine

# Or with a framework adapter (example: React)
pnpm add @zealakit/pattern-input @zealakit/pattern-input-react @zealakit/ui-engine
```

`@zealakit/ui-engine` (`^1.0.0-beta.2`) là peer dependency bắt buộc.

## Status

- Entry: `.` (reducer thuần, parser, prop getter, controller) và `./attach` (helper gắn DOM) — đã hoàn thiện và có bộ test core đầy đủ.
- Kiểm tra: `tsconfig.pure.json` chứng minh entry thuần không phụ thuộc DOM.

## License

MIT © Zealakit
