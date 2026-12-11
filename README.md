# ts-streaming-markdown

Flicker-free incremental Markdown renderer with lightweight syntax highlighting and one-click code copy buttons.

Built in TypeScript for React and local-first web applications—lightweight, strictly typed, and verified with Vitest.

## Problem

Streaming model output arrives as partial Markdown. Rendering only on completion feels slow, while naive re-parsing can jump code fences and lists. This package parses partial documents into stable blocks as text grows.

## Quickstart

1. Install:

```bash
npm install
```

2. Render streamed text:

```tsx
import { StreamingMarkdown } from 'ts-streaming-markdown';

<StreamingMarkdown text={partial} />
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

`parseMarkdownBlocks` emits heading, paragraph, list, blockquote, and code blocks, treating an unclosed fence as code. `highlightCode` tokenizes comments, strings, numbers, and keywords without external grammars. The React component memoizes parsing/highlighting and copies code through the Clipboard API.

## Usage

```tsx
<StreamingMarkdown text={'# Hello\n\n```ts\nconst x = 1;\n```'} />
```

Exports are `StreamingMarkdown`, `parseMarkdownBlocks`, and `highlightCode`.

## License

Apache-2.0. See [LICENSE](LICENSE).
