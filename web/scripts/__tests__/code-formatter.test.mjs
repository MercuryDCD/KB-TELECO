import { describe, expect, it } from "vitest";
import { formatCodeBlock, normalizeLanguageTag } from "../lib/codeFormatter.mjs";
import { renderMarkdown } from "../lib/markdown.mjs";

describe("normalizeLanguageTag", () => {
  it("normalizes common aliases and falls back cleanly", () => {
    expect(normalizeLanguageTag("py")).toEqual({ lang: "python", label: "Python", explicit: true });
    expect(normalizeLanguageTag("SWIPL")).toEqual({ lang: "prolog", label: "Prolog", explicit: true });
    expect(normalizeLanguageTag("mzn")).toEqual({ lang: "minizinc", label: "MiniZinc", explicit: true });
    expect(normalizeLanguageTag("")).toEqual({ lang: "plaintext", label: "Text", explicit: false });
  });
});

describe("formatCodeBlock", () => {
  it("dedents common indentation, trims trailing spaces, and collapses excess blank lines", async () => {
    const raw = "\n\n    alpha = 1   \n\n\n\n    beta = 2\t\n\n";
    const result = await formatCodeBlock(raw, "");
    expect(result.lang).toBe("plaintext");
    expect(result.code).toBe("alpha = 1\n\nbeta = 2");
  });

  it("formats JavaScript and JSON via Prettier and falls back safely on invalid fragments", async () => {
    const jsResult = await formatCodeBlock("const  x={a:1,b:2}\n", "js");
    expect(jsResult.lang).toBe("javascript");
    expect(jsResult.code).toBe("const x = { a: 1, b: 2 };");

    const invalidResult = await formatCodeBlock("  const x = ...   ", "js");
    expect(invalidResult.code).toBe("const x = ...");
  });

  it("normalizes Python comma/header spacing without altering docstrings or comments", async () => {
    const raw = [
      "def solve(a,b) :",
      '    """Keep ,this: untouched"""',
      "    # keep ,this: comment",
      "    return foo(a,b, 'x,y')",
    ].join("\n");

    const result = await formatCodeBlock(raw, "python");
    expect(result.code).toBe(
      [
        "def solve(a, b):",
        '    """Keep ,this: untouched"""',
        "    # keep ,this: comment",
        "    return foo(a, b, 'x,y')",
      ].join("\n")
    );
  });

  it("indents unindented Prolog rule bodies and preserves range operators", async () => {
    const raw = [
      "n_queens(N,Qs) :-",
      "length(Qs,N),",
      "Qs ins 1..N,",
      "label(Qs) .",
    ].join("\n");

    const result = await formatCodeBlock(raw, "prolog");
    expect(result.code).toBe(
      [
        "n_queens(N, Qs) :-",
        "    length(Qs, N),",
        "    Qs ins 1..N,",
        "    label(Qs).",
      ].join("\n")
    );
  });
});

describe("renderMarkdown code block pipeline", () => {
  const ctx = { knownSlugs: new Map(), assetNames: new Set() };

  it("wraps code blocks with language header, line gutter, and Prolog/MiniZinc highlighting", async () => {
    const md = [
      "# Sample",
      "",
      "```prolog",
      "parent(alice,bob).",
      "grandparent(X,Z) :-",
      "parent(X,Y),",
      "parent(Y,Z).",
      "```",
      "",
      "```minizinc",
      "include \"globals.mzn\";",
      "var 1..3: x;",
      "solve satisfy;",
      "```",
      "",
      "```",
      "single-line-output",
      "```",
    ].join("\n");

    const { html } = await renderMarkdown(md, ctx);

    expect(html).toContain('class="kb-code-block" data-lang="prolog" data-lines="4"');
    expect(html).toContain('<span class="code-lang-label">Prolog</span>');
    expect(html).toContain('<span class="code-line-count">4 lines</span>');
    expect(html).toContain('class="code-gutter"');
    expect(html).toContain('class="hljs language-prolog"');
    expect(html).toContain('    parent(<span class="hljs-symbol">X</span>, <span class="hljs-symbol">Y</span>),');

    expect(html).toContain('data-lang="minizinc"');
    expect(html).toContain('<span class="code-lang-label">MiniZinc</span>');
    expect(html).toContain("hljs-keyword");
    expect(html).toContain('<span class="hljs-number">1</span><span class="hljs-operator">..</span><span class="hljs-number">3</span>');

    expect(html).toContain('class="kb-code-block is-single-line" data-lang="plaintext" data-lines="1"');
    expect(html).toContain('<span class="code-line-count">1 line</span>');
  });
});
