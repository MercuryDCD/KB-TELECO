/**
 * Binds Copy and Wrap controls for build-time formatted `.kb-code-block` figures
 * (with fallback copy button injection for any standalone `<pre>`).
 */
export function bindCodeBlockControls(root: HTMLElement): void {
  const blocks = Array.from(root.querySelectorAll<HTMLElement>(".kb-code-block"));

  for (const block of blocks) {
    const code = block.querySelector<HTMLElement>("pre code");
    const copyBtn = block.querySelector<HTMLButtonElement>(".code-copy-btn");
    const wrapBtn = block.querySelector<HTMLButtonElement>(".code-wrap-btn");

    if (copyBtn && code && !copyBtn.dataset.bound) {
      copyBtn.dataset.bound = "1";
      let resetTimer: number | undefined;

      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(code.textContent || "");
          copyBtn.textContent = "Copied";
          copyBtn.classList.add("is-copied");
          if (resetTimer) window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            copyBtn.textContent = "Copy";
            copyBtn.classList.remove("is-copied");
          }, 1400);
        } catch {
          copyBtn.textContent = "Error";
        }
      });
    }

    if (wrapBtn && !wrapBtn.dataset.bound) {
      wrapBtn.dataset.bound = "1";
      wrapBtn.addEventListener("click", () => {
        const nextWrapped = !block.classList.contains("is-wrapped");
        block.classList.toggle("is-wrapped", nextWrapped);
        wrapBtn.classList.toggle("is-active", nextWrapped);
        wrapBtn.setAttribute("aria-pressed", nextWrapped ? "true" : "false");
      });
    }
  }

  // Fallback for standalone <pre> elements outside .kb-code-block (excluding Mermaid fallbacks)
  const standalonePres = Array.from(root.querySelectorAll<HTMLElement>("pre"));
  for (const pre of standalonePres) {
    if (pre.closest(".kb-code-block") || pre.classList.contains("mermaid-fallback")) continue;
    if (pre.querySelector(".code-copy-btn")) continue;
    const code = pre.querySelector("code");
    if (!code) continue;

    pre.style.position = "relative";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code.textContent || "");
        btn.textContent = "Copied";
        btn.classList.add("is-copied");
        window.setTimeout(() => {
          btn.textContent = "Copy";
          btn.classList.remove("is-copied");
        }, 1400);
      } catch {
        btn.textContent = "Error";
      }
    });
    pre.appendChild(btn);
  }
}
