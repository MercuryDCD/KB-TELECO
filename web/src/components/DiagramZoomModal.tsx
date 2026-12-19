import { useCallback, useEffect, useMemo, useRef, useState } from "preact/hooks";
import { Maximize, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-preact";
import { useI18n } from "../i18n";

export interface ZoomDiagramTarget {
  kind: "svg" | "image";
  title?: string;
  svgHtml?: string;
  src?: string;
  alt?: string;
}

interface DiagramZoomModalProps {
  target: ZoomDiagramTarget | null;
  onClose: () => void;
}

interface Size {
  w: number;
  h: number;
}

const MIN_SCALE = 0.25;
const MAX_SCALE = 6;

function clampScale(s: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));
}

/**
 * Extract intrinsic vector dimensions from an SVG string (viewBox first, then width/height)
 * and strip inline max-width/width/height constraints so the modal controls real layout size.
 */
function prepareVectorSvg(svgHtml: string): { cleanHtml: string; baseSize: Size } {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgHtml, "image/svg+xml");
    const svg = doc.querySelector("svg");
    if (svg) {
      let w = 0;
      let h = 0;
      const vb = svg.getAttribute("viewBox");
      if (vb) {
        const parts = vb
          .trim()
          .split(/[\s,]+/)
          .map(Number);
        if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
          w = parts[2];
          h = parts[3];
        }
      }
      if (!w || !h) {
        const attrW = parseFloat(svg.getAttribute("width") || "");
        const attrH = parseFloat(svg.getAttribute("height") || "");
        if (attrW > 0 && attrH > 0) {
          w = attrW;
          h = attrH;
        }
      }
      if (!w || !h) {
        w = 960;
        h = 540;
      }

      if (!vb) {
        svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      }
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");
      svg.removeAttribute("style");
      svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
      return {
        cleanHtml: svg.outerHTML,
        baseSize: { w, h },
      };
    }
  } catch {
    // fall back to raw HTML
  }
  return { cleanHtml: svgHtml, baseSize: { w: 960, h: 540 } };
}

export function DiagramZoomModal({ target, onClose }: DiagramZoomModalProps) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [imageSize, setImageSize] = useState<Size>({ w: 960, h: 540 });
  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const preparedSvg = useMemo(() => {
    if (target?.kind === "svg" && target.svgHtml) {
      return prepareVectorSvg(target.svgHtml);
    }
    return null;
  }, [target]);

  const baseSize: Size =
    target?.kind === "svg" && preparedSvg ? preparedSvg.baseSize : imageSize;

  const resetView = useCallback(() => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const fitSize = useCallback((size: Size) => {
    const stage = stageRef.current;
    if (!stage || size.w <= 0 || size.h <= 0) {
      setScale(1);
      setOffset({ x: 0, y: 0 });
      return;
    }
    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width <= 0 || stageRect.height <= 0) return;
    const pad = 48;
    const fitScale = clampScale(
      Math.min((stageRect.width - pad) / size.w, (stageRect.height - pad) / size.h, 3.5)
    );
    setScale(Number(fitScale.toFixed(2)));
    setOffset({ x: 0, y: 0 });
  }, []);

  const fitView = useCallback(() => {
    fitSize(baseSize);
  }, [baseSize, fitSize]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (target && !dialog.open) {
      setOffset({ x: 0, y: 0 });
      dialog.showModal();
      if (target.kind === "svg" && preparedSvg) {
        requestAnimationFrame(() => fitSize(preparedSvg.baseSize));
      }
    } else if (!target && dialog.open) {
      dialog.close();
    }
  }, [target, preparedSvg, fitSize]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleWheel = (e: WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    setScale((prev) => Number(clampScale(prev * factor).toFixed(2)));
  };

  const handlePointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const stage = stageRef.current;
    if (!stage) return;
    stage.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };

  const handlePointerMove = (e: PointerEvent) => {
    const start = dragStartRef.current;
    if (!start) return;
    setOffset({
      x: start.ox + (e.clientX - start.x),
      y: start.oy + (e.clientY - start.y),
    });
  };

  const handlePointerUp = (e: PointerEvent) => {
    const stage = stageRef.current;
    if (stage?.hasPointerCapture(e.pointerId)) {
      stage.releasePointerCapture(e.pointerId);
    }
    dragStartRef.current = null;
    setDragging(false);
  };

  const renderedW = Math.max(40, Math.round(baseSize.w * scale));
  const renderedH = Math.max(40, Math.round(baseSize.h * scale));

  return (
    <dialog
      ref={dialogRef}
      class="diagram-zoom-modal"
      closedby="any"
      aria-labelledby="diagram-zoom-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        onClose();
      }}
    >
      <div class="diagram-zoom-shell">
        <header class="diagram-zoom-header">
          <div class="diagram-zoom-heading">
            <h2 id="diagram-zoom-title">{target?.title || t.zoom.title}</h2>
            <span class="badge-muted">{Math.round(scale * 100)}%</span>
          </div>

          <div class="diagram-zoom-controls">
            <button
              type="button"
              class="icon-btn"
              onClick={() => setScale((s) => Number(clampScale(s / 1.25).toFixed(2)))}
              title={t.zoom.zoomOut}
              aria-label={t.zoom.zoomOut}
            >
              <ZoomOut size={16} />
            </button>
            <button
              type="button"
              class="icon-btn"
              onClick={() => setScale((s) => Number(clampScale(s * 1.25).toFixed(2)))}
              title={t.zoom.zoomIn}
              aria-label={t.zoom.zoomIn}
            >
              <ZoomIn size={16} />
            </button>
            <button
              type="button"
              class="icon-btn"
              onClick={fitView}
              title={t.zoom.fitToView}
              aria-label={t.zoom.fitToView}
            >
              <Maximize size={15} />
            </button>
            <button
              type="button"
              class="icon-btn"
              onClick={resetView}
              title={t.zoom.resetZoom}
              aria-label={t.zoom.resetZoom}
            >
              <RotateCcw size={15} />
            </button>
            <button
              type="button"
              class="icon-btn"
              onClick={() => dialogRef.current?.close()}
              title={t.zoom.close}
              aria-label={t.zoom.close}
            >
              <X size={17} />
            </button>
          </div>
        </header>

        <div
          ref={stageRef}
          class={`diagram-zoom-stage ${dragging ? "is-dragging" : ""}`}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDblClick={fitView}
        >
          <div
            class="diagram-zoom-content"
            style={{
              left: `${offset.x}px`,
              top: `${offset.y}px`,
              width: `${renderedW}px`,
              height: `${renderedH}px`,
            }}
          >
            {target?.kind === "svg" && preparedSvg && (
              <div
                class="diagram-zoom-svg"
                dangerouslySetInnerHTML={{ __html: preparedSvg.cleanHtml }}
              />
            )}
            {target?.kind === "image" && target.src && (
              <img
                src={target.src}
                alt={target.alt || target.title || ""}
                class="diagram-zoom-img"
                width={renderedW}
                height={renderedH}
                draggable={false}
                onLoad={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  const next: Size = {
                    w: img.naturalWidth > 0 ? img.naturalWidth : 960,
                    h: img.naturalHeight > 0 ? img.naturalHeight : 540,
                  };
                  setImageSize(next);
                  requestAnimationFrame(() => fitSize(next));
                }}
              />
            )}
          </div>
        </div>

        <footer class="diagram-zoom-footer">
          <span>{t.zoom.dragHint}</span>
        </footer>
      </div>
    </dialog>
  );
}
