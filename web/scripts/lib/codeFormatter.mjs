import prettier from "prettier";

const LANG_META = {
  py: { lang: "python", label: "Python" },
  python: { lang: "python", label: "Python" },
  python3: { lang: "python", label: "Python" },
  pl: { lang: "prolog", label: "Prolog" },
  prolog: { lang: "prolog", label: "Prolog" },
  swipl: { lang: "prolog", label: "Prolog" },
  mzn: { lang: "minizinc", label: "MiniZinc" },
  minizinc: { lang: "minizinc", label: "MiniZinc" },
  js: { lang: "javascript", label: "JavaScript" },
  javascript: { lang: "javascript", label: "JavaScript" },
  mjs: { lang: "javascript", label: "JavaScript" },
  cjs: { lang: "javascript", label: "JavaScript" },
  ts: { lang: "typescript", label: "TypeScript" },
  typescript: { lang: "typescript", label: "TypeScript" },
  mts: { lang: "typescript", label: "TypeScript" },
  cts: { lang: "typescript", label: "TypeScript" },
  jsx: { lang: "jsx", label: "JSX" },
  tsx: { lang: "tsx", label: "TSX" },
  json: { lang: "json", label: "JSON" },
  jsonc: { lang: "json", label: "JSON" },
  css: { lang: "css", label: "CSS" },
  scss: { lang: "scss", label: "SCSS" },
  html: { lang: "html", label: "HTML" },
  xml: { lang: "xml", label: "XML" },
  svg: { lang: "xml", label: "SVG" },
  yaml: { lang: "yaml", label: "YAML" },
  yml: { lang: "yaml", label: "YAML" },
  md: { lang: "markdown", label: "Markdown" },
  markdown: { lang: "markdown", label: "Markdown" },
  sh: { lang: "bash", label: "Shell" },
  bash: { lang: "bash", label: "Bash" },
  zsh: { lang: "bash", label: "Shell" },
  shell: { lang: "bash", label: "Shell" },
  ps1: { lang: "powershell", label: "PowerShell" },
  powershell: { lang: "powershell", label: "PowerShell" },
  sql: { lang: "sql", label: "SQL" },
  c: { lang: "c", label: "C" },
  cpp: { lang: "cpp", label: "C++" },
  cc: { lang: "cpp", label: "C++" },
  "c++": { lang: "cpp", label: "C++" },
  rs: { lang: "rust", label: "Rust" },
  rust: { lang: "rust", label: "Rust" },
  java: { lang: "java", label: "Java" },
  tex: { lang: "latex", label: "LaTeX" },
  latex: { lang: "latex", label: "LaTeX" },
  text: { lang: "plaintext", label: "Text" },
  txt: { lang: "plaintext", label: "Text" },
  plain: { lang: "plaintext", label: "Text" },
  plaintext: { lang: "plaintext", label: "Text" },
};

const PRETTIER_PARSERS = {
  javascript: "babel",
  jsx: "babel",
  typescript: "typescript",
  tsx: "typescript",
  json: "json",
  css: "css",
  scss: "scss",
  html: "html",
  yaml: "yaml",
  markdown: "markdown",
};

export function normalizeLanguageTag(rawLang) {
  const cleaned = String(rawLang || "")
    .trim()
    .toLowerCase();
  if (!cleaned) {
    return { lang: "plaintext", label: "Text", explicit: false };
  }
  const known = LANG_META[cleaned];
  if (known) {
    return { ...known, explicit: true };
  }
  const label =
    cleaned.length <= 4
      ? cleaned.toUpperCase()
      : cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  return { lang: cleaned, label, explicit: true };
}

export function normalizeWhitespace(rawCode, tabWidth = 4) {
  const indentUnit = " ".repeat(tabWidth);
  const rawLines = String(rawCode || "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/\t/g, indentUnit).replace(/[ \t]+$/g, ""));

  while (rawLines.length > 0 && rawLines[0] === "") {
    rawLines.shift();
  }
  while (rawLines.length > 0 && rawLines[rawLines.length - 1] === "") {
    rawLines.pop();
  }
  if (rawLines.length === 0) return "";

  let minIndent = Infinity;
  for (const line of rawLines) {
    if (line.length === 0) continue;
    const match = /^ */.exec(line);
    const spaces = match ? match[0].length : 0;
    if (spaces < minIndent) minIndent = spaces;
  }

  const dedented =
    minIndent > 0 && Number.isFinite(minIndent)
      ? rawLines.map((line) => (line.length === 0 ? "" : line.slice(minIndent)))
      : rawLines;

  // Collapse runs of 2+ blank lines into a single blank line
  const collapsed = [];
  let prevBlank = false;
  for (const line of dedented) {
    const isBlank = line === "";
    if (isBlank && prevBlank) continue;
    collapsed.push(line);
    prevBlank = isBlank;
  }

  return collapsed.join("\n");
}

/**
 * Splits a single line into code and trailing comment, respecting quoted strings.
 */
function splitTrailingComment(line, commentChar) {
  let quote = null;
  let escaped = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === "\\" && quote !== null) {
      escaped = true;
      continue;
    }
    if (quote !== null) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === commentChar) {
      return {
        code: line.slice(0, i),
        comment: line.slice(i),
      };
    }
  }
  return { code: line, comment: "" };
}

/**
 * Normalizes comma spacing (",a" -> ", a", "a , b" -> "a, b") outside string literals.
 */
function normalizeCommaSpacingOutsideStrings(segment) {
  let out = "";
  let quote = null;
  let escaped = false;

  for (let i = 0; i < segment.length; i++) {
    const ch = segment[i];
    if (escaped) {
      out += ch;
      escaped = false;
      continue;
    }
    if (ch === "\\" && quote !== null) {
      out += ch;
      escaped = true;
      continue;
    }
    if (quote !== null) {
      out += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      continue;
    }

    if (ch === ",") {
      // Remove spaces immediately before comma unless comma is at start of indentation
      if (out.trim().length > 0) {
        out = out.replace(/ +$/, "");
      }
      out += ",";
      const next = segment[i + 1];
      if (next !== undefined && next !== " " && next !== ")" && next !== "]" && next !== "}") {
        out += " ";
      }
      continue;
    }

    out += ch;
  }
  return out;
}

const PY_BLOCK_HEADER_RE =
  /^(\s*(?:async\s+)?(?:def|class|if|elif|else|for|while|try|except|finally|with)\b.*?)(\s+):$/;

export function formatPythonSnippet(code) {
  const lines = code.split("\n");
  let tripleQuote = null;

  const formatted = lines.map((line) => {
    // Track multiline docstrings/strings so we never alter their interior
    const tripleMatches = line.match(/"""|'''/g);
    if (tripleQuote !== null) {
      if (tripleMatches && tripleMatches.filter((m) => m === tripleQuote).length % 2 === 1) {
        tripleQuote = null;
      }
      return line;
    }

    if (tripleMatches) {
      // Check if an unclosed triple quote starts on this line
      let tempQuote = null;
      for (const m of tripleMatches) {
        if (tempQuote === null) tempQuote = m;
        else if (tempQuote === m) tempQuote = null;
      }
      if (tempQuote !== null) {
        tripleQuote = tempQuote;
        return line;
      }
      return line;
    }

    if (!line.trim()) return "";

    const indentMatch = /^ */.exec(line);
    const indent = indentMatch ? indentMatch[0] : "";
    const body = line.slice(indent.length);
    const { code: rawPart, comment } = splitTrailingComment(body, "#");

    const trimmedCode = rawPart.replace(/ +$/, "");
    const trailingGap = rawPart.slice(trimmedCode.length);

    let nextCode = normalizeCommaSpacingOutsideStrings(trimmedCode);
    const headerMatch = PY_BLOCK_HEADER_RE.exec(nextCode);
    if (headerMatch) {
      nextCode = `${headerMatch[1]}:`;
    }

    if (!comment) return `${indent}${nextCode}`;
    const gap = nextCode.length > 0 ? trailingGap || "  " : "";
    return `${indent}${nextCode}${gap}${comment}`;
  });

  return formatted.join("\n");
}

export function formatLogicSnippet(code, lang) {
  const lines = code.split("\n");
  let inBlockComment = false;
  let insideRuleBody = false;

  const formatted = lines.map((line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      insideRuleBody = false;
      return "";
    }

    if (inBlockComment) {
      if (trimmed.includes("*/")) inBlockComment = false;
      return line;
    }
    if (trimmed.startsWith("/*")) {
      if (!trimmed.includes("*/")) inBlockComment = true;
      return line;
    }

    const indentMatch = /^ */.exec(line);
    let indent = indentMatch ? indentMatch[0] : "";
    const body = line.slice(indent.length);
    const { code: rawPart, comment } = splitTrailingComment(body, "%");

    const trimmedCode = rawPart.replace(/ +$/, "");
    const trailingGap = rawPart.slice(trimmedCode.length);
    let nextCode = normalizeCommaSpacingOutsideStrings(trimmedCode);

    if (lang === "prolog") {
      // Remove stray space before clause-ending dot (avoiding ".." range ops and decimals)
      nextCode = nextCode.replace(/([^.\d\s])\s+\.$/, "$1.");

      // Auto-indent unindented body lines immediately following a clause head ending with ":-"
      if (insideRuleBody && indent.length === 0 && nextCode.length > 0 && !nextCode.startsWith(":-")) {
        indent = "    ";
      }

      if (nextCode.endsWith(":-")) {
        insideRuleBody = true;
      } else if (nextCode.endsWith(".") && !nextCode.endsWith("..")) {
        insideRuleBody = false;
      }
    } else if (lang === "minizinc") {
      nextCode = nextCode.replace(/\s+;$/, ";");
    }

    if (!comment) return `${indent}${nextCode}`;
    const gap = nextCode.length > 0 ? trailingGap || " " : "";
    return `${indent}${nextCode}${gap}${comment}`;
  });

  return formatted.join("\n");
}

export async function formatCodeBlock(rawCode, rawLang) {
  const { lang, label, explicit } = normalizeLanguageTag(rawLang);
  const tabWidth = PRETTIER_PARSERS[lang] ? 2 : 4;
  const cleaned = normalizeWhitespace(rawCode, tabWidth);

  if (!cleaned) {
    return { code: "", lang, label, explicit };
  }

  const prettierParser = PRETTIER_PARSERS[lang];
  if (prettierParser) {
    try {
      const formatted = await prettier.format(cleaned, {
        parser: prettierParser,
        printWidth: 88,
        tabWidth: 2,
        semi: true,
        singleQuote: false,
      });
      return {
        code: formatted.replace(/\n+$/, ""),
        lang,
        label,
        explicit,
      };
    } catch {
      return { code: cleaned, lang, label, explicit };
    }
  }

  if (lang === "python") {
    return { code: formatPythonSnippet(cleaned), lang, label, explicit };
  }

  if (lang === "prolog" || lang === "minizinc") {
    return { code: formatLogicSnippet(cleaned, lang), lang, label, explicit };
  }

  return { code: cleaned, lang, label, explicit };
}
