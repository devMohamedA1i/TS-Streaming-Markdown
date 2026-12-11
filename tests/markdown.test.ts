import { describe, expect, it } from "vitest";
import { highlightCode, parseMarkdownBlocks } from "../src/markdown";

describe("parseMarkdownBlocks", () => {
  it("parses headings, lists, and fences", () => {
    const blocks = parseMarkdownBlocks("# Title\n\n- one\n- two\n\n```ts\nconst x = 1;\n```");
    expect(blocks.map((b) => b.type)).toEqual(["heading", "list", "code"]);
  });

  it("keeps an unclosed fence as code while streaming", () => {
    const blocks = parseMarkdownBlocks("```py\nprint(1)");
    expect(blocks[0]).toEqual({ type: "code", language: "py", code: "print(1)" });
  });

  it("highlights keywords and strings", () => {
    const tokens = highlightCode("const x = 'hi'; // note");
    expect(tokens.some((t) => t.kind === "keyword" && t.text === "const")).toBe(true);
    expect(tokens.some((t) => t.kind === "string")).toBe(true);
    expect(tokens.some((t) => t.kind === "comment")).toBe(true);
  });
});
