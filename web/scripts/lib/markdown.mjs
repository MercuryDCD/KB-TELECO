import path from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeSanitize from "rehype-sanitize";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { all } from "lowlight";
import { SKIP, visit } from "unist-util-visit";
import {
  CALLOUT_LABELS,
  CALLOUT_PREFIX_RE,
  SANITIZE_SCHEMA,
  WIKILINK_OR_EMBED_RE,
} from "./constants.mjs";
import { formatCodeBlock, normalizeLanguageTag } from "./codeFormatter.mjs";
import { minizincLanguage } from "./minizincHighlight.mjs";
import {
  capitalizeFirst,
  extractTextFromAst,
  normalizeWikilinkTarget,
  slugifyHeading,
} from "./utils.mjs";

const HIGHLIGHT_LANGUAGES = {
  ...all,
  minizinc: minizincLanguage,
};

function remarkFormatCodeBlocks() {
  return async (tree) => {
    const targets = [];
    visit(tree, "code", (node) => {
      if (node.lang === "mermaid") return;
      targets.push(node);
    });

    await Promise.all(
      targets.map(async (node) => {
        const formatted = await formatCodeBlock(node.value, node.lang);
        node.value = formatted.code;
        node.lang = formatted.lang;
      })
    );
  };
}

function remarkObsidianSyntax({ knownSlugs, assetNames, outgoingCollector }) {
  return (tree) => {
    // 1. Convert ```mermaid code fences into .mermaid-host nodes
    visit(tree, "code", (node, index, parent) => {
      if (!parent || index === undefined) return;
      if (node.lang === "mermaid") {
        parent.children[index] = {
          type: "paragraph",
          data: {
            hName: "div",
            hProperties: {
              className: ["mermaid-host"],
              dataDiagram: node.value,
            },
          },
          children: [],
        };
      }
    });

    // 2. Convert Obsidian callouts (> [!type] Title)
    visit(tree, "blockquote", (node, index, parent) => {
      if (!parent || index === undefined || !node.children?.length) return;
      const first = node.children[0];
      if (first.type !== "paragraph" || !first.children?.length) return;
      const firstText = first.children[0];
      if (firstText.type !== "text") return;

      const lines = firstText.value.split(/\r?\n/);
      const match = CALLOUT_PREFIX_RE.exec(lines[0]);
      if (!match) return;

      const rawType = match[1].toLowerCase();
      const calloutType = CALLOUT_LABELS[rawType] ? rawType : "note";
      const titleFirstChunk = match[2] || "";

      const titleChildren = [];
      const bodyFirstParaChildren = [];
      let seenNewline = false;

      if (titleFirstChunk) {
        titleChildren.push({ type: "text", value: titleFirstChunk });
      }
      if (lines.length > 1) {
        seenNewline = true;
        const remainder = lines.slice(1).join("\n");
        if (remainder) bodyFirstParaChildren.push({ type: "text", value: remainder });
      }

      for (let i = 1; i < first.children.length; i++) {
        const child = first.children[i];
        if (!seenNewline && child.type === "text" && child.value.includes("\n")) {
          const idx = child.value.indexOf("\n");
          const before = child.value.slice(0, idx);
          const after = child.value.slice(idx + 1);
          if (before) titleChildren.push({ type: "text", value: before });
          if (after) bodyFirstParaChildren.push({ type: "text", value: after });
          seenNewline = true;
        } else if (!seenNewline) {
          titleChildren.push(child);
        } else {
          bodyFirstParaChildren.push(child);
        }
      }

      if (titleChildren.length === 0) {
        titleChildren.push({
          type: "text",
          value: CALLOUT_LABELS[calloutType] || "Note",
        });
      }

      const bodyBlocks = [];
      if (bodyFirstParaChildren.length > 0) {
        bodyBlocks.push({ type: "paragraph", children: bodyFirstParaChildren });
      }
      bodyBlocks.push(...node.children.slice(1));

      parent.children[index] = {
        type: "blockquote",
        data: {
          hName: "aside",
          hProperties: {
            className: ["callout", `callout-${calloutType}`],
            dataCallout: calloutType,
          },
        },
        children: [
          {
            type: "paragraph",
            data: {
              hName: "div",
              hProperties: { className: ["callout-title"] },
            },
            children: titleChildren,
          },
          {
            type: "blockquote",
            data: {
              hName: "div",
              hProperties: { className: ["callout-body"] },
            },
            children: bodyBlocks,
          },
        ],
      };
    });

    // 3. Transform [[wikilinks]] and ![[embeds]] inside text nodes (skipping code/math)
    visit(tree, "text", (node, index, parent) => {
      if (!parent || index === undefined) return;
      if (parent.type === "code" || parent.type === "inlineCode") return;
      if (!node.value.includes("[[")) return;

      const nextNodes = [];
      let lastIdx = 0;
      WIKILINK_OR_EMBED_RE.lastIndex = 0;
      let match;

      while ((match = WIKILINK_OR_EMBED_RE.exec(node.value)) !== null) {
        if (match.index > lastIdx) {
          nextNodes.push({ type: "text", value: node.value.slice(lastIdx, match.index) });
        }
        const isEmbed = match[1] === "!";
        const rawInner = match[2];
        const parsed = normalizeWikilinkTarget(rawInner);

        if (isEmbed && parsed.target.includes(".")) {
          const fileName = path.basename(parsed.target);
          const resolvedSrc = assetNames.has(fileName)
            ? `./assets/${fileName}`
            : `./assets/${parsed.target}`;
          nextNodes.push({
            type: "image",
            url: resolvedSrc,
            alt: parsed.alias || fileName.replace(/\.[^.]+$/, "").replace(/-/g, " "),
          });
        } else {
          const targetInfo = knownSlugs.get(parsed.slug);
          const label =
            parsed.alias || targetInfo?.title || capitalizeFirst(parsed.target.replace(/-/g, " "));
          if (targetInfo) {
            if (targetInfo.kind === "concept") {
              outgoingCollector.add(parsed.slug);
            }
            const baseHref =
              targetInfo.kind === "map" ? `#/map/${parsed.slug}` : `#/note/${parsed.slug}`;
            const hashSlug = parsed.hash ? slugifyHeading(parsed.hash) : "";
            nextNodes.push({
              type: "link",
              url: baseHref,
              data: {
                hProperties: {
                  className: ["wikilink"],
                  dataSlug: parsed.slug,
                  ...(hashSlug ? { dataHash: hashSlug } : {}),
                },
              },
              children: [{ type: "text", value: label }],
            });
          } else {
            nextNodes.push({
              type: "emphasis",
              data: {
                hName: "span",
                hProperties: { className: ["wikilink-muted"] },
              },
              children: [{ type: "text", value: label }],
            });
          }
        }
        lastIdx = match.index + match[0].length;
      }

      if (nextNodes.length > 0) {
        if (lastIdx < node.value.length) {
          nextNodes.push({ type: "text", value: node.value.slice(lastIdx) });
        }
        parent.children.splice(index, 1, ...nextNodes);
        return index + nextNodes.length;
      }
    });
  };
}

function rehypeNormalizeFiguresAndToc({ tocCollector, stripFirstH1 }) {
  return (tree) => {
    visit(tree, "element", (node, index, parent) => {
      if (
        stripFirstH1.active &&
        node.tagName === "h1" &&
        parent?.type === "root" &&
        index !== undefined
      ) {
        stripFirstH1.title = extractTextFromAst(node).trim();
        stripFirstH1.active = false;
        parent.children.splice(index, 1);
        return index;
      }

      if (node.tagName === "a" && node.properties?.dataSlug) {
        node.properties.className = ["wikilink"];
      }

      if (node.tagName === "h2" || node.tagName === "h3") {
        const text = extractTextFromAst(node).trim();
        const id = String(node.properties?.id || slugifyHeading(text));
        if (text) {
          tocCollector.push({
            id,
            text,
            level: node.tagName === "h2" ? 2 : 3,
          });
        }
      }

      if (node.tagName === "img") {
        const src = String(node.properties?.src || "");
        const assetMatch = /(?:^|\/)assets\/(.+)$/.exec(src);
        if (assetMatch) {
          node.properties.src = `./assets/${assetMatch[1]}`;
        }
        node.properties.loading = "lazy";
        node.properties.decoding = "async";
      }

      if (
        node.tagName === "p" &&
        node.children?.length === 1 &&
        node.children[0].type === "element" &&
        node.children[0].tagName === "img"
      ) {
        node.tagName = "figure";
        node.properties = { className: ["kb-figure"] };
      }
    });
  };
}

function rehypeEnhanceCodeBlocks() {
  return (tree) => {
    const wrappedPres = new WeakSet();
    visit(tree, "element", (node, index, parent) => {
      if (!parent || index === undefined || node.tagName !== "pre") return;
      if (wrappedPres.has(node)) return SKIP;

      const codeChild = node.children?.find(
        (c) => c.type === "element" && c.tagName === "code"
      );
      if (!codeChild) return;

      const classes = Array.isArray(codeChild.properties?.className)
        ? codeChild.properties.className.map(String)
        : [];
      const langClass = classes.find((c) => c.startsWith("language-"));
      const rawLang = langClass ? langClass.slice("language-".length) : "";
      const { lang, label } = normalizeLanguageTag(rawLang);

      const rawText = extractTextFromAst(codeChild).replace(/\n$/, "");
      const lineCount = rawText ? rawText.split("\n").length : 1;
      const isMultiLine = lineCount > 1;
      const lineLabel = lineCount === 1 ? "1 line" : `${lineCount} lines`;

      wrappedPres.add(node);

      const bodyChildren = [];
      if (isMultiLine) {
        const lineNodes = [];
        for (let i = 1; i <= lineCount; i++) {
          lineNodes.push({
            type: "element",
            tagName: "span",
            properties: {},
            children: [{ type: "text", value: String(i) }],
          });
        }
        bodyChildren.push({
          type: "element",
          tagName: "div",
          properties: { className: ["code-gutter"], ariaHidden: "true" },
          children: lineNodes,
        });
      }
      bodyChildren.push(node);

      const figureClasses = ["kb-code-block"];
      if (!isMultiLine) figureClasses.push("is-single-line");

      parent.children[index] = {
        type: "element",
        tagName: "figure",
        properties: {
          className: figureClasses,
          dataLang: lang,
          dataLines: String(lineCount),
        },
        children: [
          {
            type: "element",
            tagName: "figcaption",
            properties: { className: ["code-header"] },
            children: [
              {
                type: "element",
                tagName: "div",
                properties: { className: ["code-header-meta"] },
                children: [
                  {
                    type: "element",
                    tagName: "span",
                    properties: { className: ["code-lang-dot"], ariaHidden: "true" },
                    children: [],
                  },
                  {
                    type: "element",
                    tagName: "span",
                    properties: { className: ["code-lang-label"] },
                    children: [{ type: "text", value: label }],
                  },
                  {
                    type: "element",
                    tagName: "span",
                    properties: { className: ["code-line-count"] },
                    children: [{ type: "text", value: lineLabel }],
                  },
                ],
              },
              {
                type: "element",
                tagName: "div",
                properties: { className: ["code-header-actions"] },
                children: [
                  {
                    type: "element",
                    tagName: "button",
                    properties: {
                      type: "button",
                      className: ["code-wrap-btn"],
                      ariaPressed: "false",
                      title: "Toggle line wrapping",
                    },
                    children: [{ type: "text", value: "Wrap" }],
                  },
                  {
                    type: "element",
                    tagName: "button",
                    properties: {
                      type: "button",
                      className: ["code-copy-btn"],
                      title: "Copy code to clipboard",
                    },
                    children: [{ type: "text", value: "Copy" }],
                  },
                ],
              },
            ],
          },
          {
            type: "element",
            tagName: "div",
            properties: { className: ["code-body"] },
            children: bodyChildren,
          },
        ],
      };

      return SKIP;
    });
  };
}

export async function renderMarkdown(body, { knownSlugs, assetNames }) {
  const outgoingCollector = new Set();
  const tocCollector = [];
  const stripFirstH1 = { active: true, title: "" };

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkObsidianSyntax, { knownSlugs, assetNames, outgoingCollector })
    .use(remarkFormatCodeBlocks)
    .use(remarkRehype)
    .use(rehypeSanitize, SANITIZE_SCHEMA)
    .use(rehypeKatex, { strict: false })
    .use(rehypeHighlight, {
      languages: HIGHLIGHT_LANGUAGES,
      detect: false,
      ignoreMissing: true,
    })
    .use(rehypeSlug)
    .use(rehypeNormalizeFiguresAndToc, { tocCollector, stripFirstH1 })
    .use(rehypeEnhanceCodeBlocks)
    .use(rehypeStringify)
    .process(body);

  return {
    html: String(file),
    titleFromH1: stripFirstH1.title,
    toc: tocCollector,
    outgoingLinks: [...outgoingCollector],
  };
}
