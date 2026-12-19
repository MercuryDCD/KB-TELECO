import type { ThemeMode, VisualStyle } from "../types";

type MermaidApi = typeof import("mermaid").default;

let mermaidPromise: Promise<MermaidApi> | null = null;

async function getMermaid(): Promise<MermaidApi> {
  if (!mermaidPromise) {
    mermaidPromise = import("mermaid").then((mod) => mod.default);
  }
  return mermaidPromise;
}

/**
 * Configure Mermaid palette for the active theme and visual style.
 */
function configureMermaid(mermaid: MermaidApi, theme: ThemeMode, visualStyle: VisualStyle): void {
  if (visualStyle === "classic") {
    mermaid.initialize({
      startOnLoad: false,
      theme: theme === "dark" ? "dark" : "default",
      securityLevel: "strict",
      fontFamily: "var(--font-sans)",
    });
    return;
  }

  const isDark = theme === "dark";
  if (visualStyle === "tactile") {
    mermaid.initialize({
      startOnLoad: false,
      theme: "base",
      securityLevel: "strict",
      fontFamily: '"Plus Jakarta Sans Variable", system-ui, sans-serif',
      themeVariables: isDark
        ? {
            darkMode: true,
            background: "transparent",
            fontSize: "14px",
            primaryColor: "#1a2633",
            primaryTextColor: "#eef2f5",
            primaryBorderColor: "#56b4e9",
            lineColor: "#b4c1cc",
            secondaryColor: "#242117",
            secondaryTextColor: "#eef2f5",
            secondaryBorderColor: "#eab308",
            tertiaryColor: "#16202a",
            tertiaryTextColor: "#b4c1cc",
            tertiaryBorderColor: "#475569",
            clusterBkg: "#0f161d",
            clusterBorder: "#475569",
            edgeLabelBackground: "#16202a",
            nodeTextColor: "#eef2f5",
          }
        : {
            darkMode: false,
            background: "transparent",
            fontSize: "14px",
            primaryColor: "#f3f8fc",
            primaryTextColor: "#12202b",
            primaryBorderColor: "#0f4c81",
            lineColor: "#435361",
            secondaryColor: "#fcf9ef",
            secondaryTextColor: "#12202b",
            secondaryBorderColor: "#a16207",
            tertiaryColor: "#f7f4ec",
            tertiaryTextColor: "#12202b",
            tertiaryBorderColor: "#94a3b8",
            clusterBkg: "#f7f4ec",
            clusterBorder: "#94a3b8",
            edgeLabelBackground: "#ffffff",
            nodeTextColor: "#12202b",
          },
    });
    return;
  }

  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    securityLevel: "strict",
    fontFamily: '"Plus Jakarta Sans Variable", system-ui, sans-serif',
    themeVariables: isDark
      ? {
          darkMode: true,
          background: "transparent",
          fontSize: "14px",
          primaryColor: "#162036",
          primaryTextColor: "#eef4ff",
          primaryBorderColor: "#7dd3fc",
          lineColor: "#93a8c8",
          secondaryColor: "#1a2340",
          secondaryTextColor: "#e2e8f0",
          secondaryBorderColor: "#b69eff",
          tertiaryColor: "#111829",
          tertiaryTextColor: "#cbd5e1",
          tertiaryBorderColor: "#334155",
          clusterBkg: "#0f172a",
          clusterBorder: "#334155",
          edgeLabelBackground: "#101624",
          nodeTextColor: "#eef4ff",
        }
      : {
          darkMode: false,
          background: "transparent",
          fontSize: "14px",
          primaryColor: "#eef6fd",
          primaryTextColor: "#121a2a",
          primaryBorderColor: "#0369a1",
          lineColor: "#4a5974",
          secondaryColor: "#eef2ff",
          secondaryTextColor: "#1e1b4b",
          secondaryBorderColor: "#6346e8",
          tertiaryColor: "#f8fafc",
          tertiaryTextColor: "#334155",
          tertiaryBorderColor: "#cbd5e1",
          clusterBkg: "#f4f7fc",
          clusterBorder: "#cbd5e1",
          edgeLabelBackground: "#ffffff",
          nodeTextColor: "#121a2a",
        },
  });
}

/**
 * Dynamically load Mermaid only when the rendered DOM actually contains .mermaid-host nodes.
 */
export async function renderMermaidHosts(
  root: HTMLElement,
  prefix: string,
  theme: ThemeMode,
  visualStyle: VisualStyle,
  isCancelled: () => boolean
): Promise<void> {
  const hosts = Array.from(root.querySelectorAll<HTMLElement>(".mermaid-host"));
  if (hosts.length === 0) return;

  const mermaid = await getMermaid();
  if (isCancelled()) return;

  configureMermaid(mermaid, theme, visualStyle);
  const safePrefix = prefix.replace(/[^a-z0-9]/gi, "");

  for (let idx = 0; idx < hosts.length; idx++) {
    const host = hosts[idx];
    const diagram = host.getAttribute("data-diagram");
    if (!diagram || isCancelled()) continue;
    try {
      const id = `${safePrefix}-${idx}-${Date.now()}`;
      const { svg } = await mermaid.render(id, diagram);
      if (!isCancelled()) {
        host.innerHTML = svg;
      }
    } catch {
      if (!isCancelled()) {
        host.innerHTML = `<pre class="mermaid-fallback">${diagram}</pre>`;
      }
    }
  }
}
