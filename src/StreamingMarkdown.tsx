import React, { useMemo, useState } from "react";
import { highlightCode, parseMarkdownBlocks, type Block } from "./markdown.js";

const colors: Record<string, string> = {
  keyword: "#c792ea",
  string: "#c3e88d",
  comment: "#697098",
  number: "#f78c6c",
  plain: "inherit",
};

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const tokens = useMemo(() => highlightCode(code), [code]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div>
      <div>
        <span>{language}</span>
        <button type="button" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
      </div>
      <pre>
        <code>
          {tokens.map((token, index) => (
            <span key={index} style={{ color: colors[token.kind] }}>{token.text}</span>
          ))}
        </code>
      </pre>
    </div>
  );
}

function renderBlock(block: Block, index: number) {
  switch (block.type) {
    case "heading": {
      const level = Math.min(6, Math.max(1, block.level));
      const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
      return <Tag key={index}>{block.text}</Tag>;
    }
    case "code":
      return <CodeBlock key={index} language={block.language} code={block.code} />;
    case "list":
      return (
        <ul key={index}>
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case "blockquote":
      return <blockquote key={index}>{block.text}</blockquote>;
    default:
      return <p key={index}>{block.text}</p>;
  }
}

export function StreamingMarkdown({ text }: { text: string }) {
  const blocks = useMemo(() => parseMarkdownBlocks(text), [text]);
  return <div>{blocks.map(renderBlock)}</div>;
}
