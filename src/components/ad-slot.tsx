// ─────────────────────────────────────────────────────────────────────────
// AdSlot
// A CLS-safe luxury ad container. Reserves its footprint via min-height so
// the page never reflows, then collapses to nothing (display: none) when:
//   1. An ad blocker is detected (bait element is hidden), or
//   2. The inner slot is still empty after a short delay (no fill, no ad).
//
// Three formats:
//   - "leaderboard" 728x90 (desktop only; hidden on mobile to avoid CLS)
//   - "sidebar"     300x250
//   - "native"      full-width sponsor card (flexible height)
//
// The inner div carries data-ad-slot / data-ad-format / data-ad-client
// attributes so a future Google AdSense (or similar) script can hydrate it.
// Until then it renders as an elegant "Partner Content" placeholder.
// ─────────────────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";

type AdFormat = "leaderboard" | "sidebar" | "native";

const FORMAT_DIMENSIONS: Record<
  AdFormat,
  { width: number; height: number; minHeight: number; label: string; adFormat: string }
> = {
  leaderboard: {
    width: 728,
    height: 90,
    minHeight: 90,
    label: "Sponsored",
    adFormat: "horizontal",
  },
  sidebar: {
    width: 300,
    height: 250,
    minHeight: 250,
    label: "Sponsored",
    adFormat: "rectangle",
  },
  native: {
    width: 0,
    height: 0,
    minHeight: 140,
    label: "Partner Content",
    adFormat: "fluid",
  },
};

const adSlotStyles = `
.ad-slot {
  margin: 1.5rem auto;
  background: #fdfcf7;
  border: 1px solid rgba(122, 99, 60, 0.16);
  border-radius: 3px;
  overflow: hidden;
  position: relative;
}

.ad-slot__label {
  position: absolute;
  top: 0.4rem;
  left: 0.6rem;
  z-index: 2;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(90, 90, 82, 0.55);
  pointer-events: none;
}

.ad-slot__inner {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  box-sizing: border-box;
}

.ad-slot__placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  width: 100%;
  text-align: center;
  font-family: "DM Sans", system-ui, sans-serif;
  color: rgba(90, 90, 82, 0.45);
}

.ad-slot__placeholder-mark {
  font-family: "Playfair Display", Georgia, serif;
  font-size: 0.95rem;
  letter-spacing: 0.04em;
  color: rgba(138, 116, 68, 0.6);
}

.ad-slot__placeholder-text {
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* ── Leaderboard (desktop only) ── */
.ad-slot--leaderboard {
  max-width: 728px;
  min-height: 90px;
}

.ad-slot--leaderboard .ad-slot__inner {
  min-height: 90px;
}

@media (max-width: 800px) {
  .ad-slot--leaderboard {
    display: none;
  }
}

/* ── Sidebar ── */
.ad-slot--sidebar {
  max-width: 300px;
  min-height: 250px;
}

.ad-slot--sidebar .ad-slot__inner {
  min-height: 250px;
}

/* ── Native ── */
.ad-slot--native {
  min-height: 140px;
}

.ad-slot--native .ad-slot__inner {
  min-height: 140px;
  padding: 1.25rem 1.5rem;
}

.ad-slot--native .ad-slot__placeholder {
  flex-direction: row;
  gap: 0.75rem;
}
`;

/**
 * Heuristic ad-blocker probe: append a "bait" element with class names that
 * common blocker lists target, then check whether it has been hidden after
 * a short delay. Returns a cleanup function.
 */
function probeAdBlocker(onResult: (blocked: boolean) => void): () => void {
  if (typeof document === "undefined") {
    return () => {};
  }

  const bait = document.createElement("div");
  bait.className = "ad-slot-bait ads adsbox pub_300x250 ad-banner ad-placement";
  bait.setAttribute(
    "style",
    "position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;",
  );
  bait.innerHTML = "&nbsp;";
  document.body.appendChild(bait);

  const timer = window.setTimeout(() => {
    const blocked =
      bait.offsetParent === null ||
      bait.offsetHeight === 0 ||
      bait.offsetWidth === 0 ||
      window.getComputedStyle(bait).display === "none" ||
      window.getComputedStyle(bait).visibility === "hidden";
    onResult(blocked);
  }, 120);

  return () => {
    window.clearTimeout(timer);
    if (bait.parentNode) {
      bait.parentNode.removeChild(bait);
    }
  };
}

export function AdSlot({ format, className }: { format: AdFormat; className?: string }) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(false);

  const dims = FORMAT_DIMENSIONS[format];

  useEffect(() => {
    let blockerDetected = false;
    const cleanupProbe = probeAdBlocker((blocked) => {
      if (blocked) {
        blockerDetected = true;
        setCollapsed(true);
      }
    });

    const fillTimer = window.setTimeout(() => {
      if (blockerDetected) return;
      const el = innerRef.current;
      if (!el) return;

      const injected = Array.from(el.children).some((child) => {
        if (child.classList.contains("ad-slot__placeholder")) return false;
        const rect = child.getBoundingClientRect();
        return rect.width > 1 && rect.height > 1;
      });

      if (!injected) {
        setCollapsed(true);
      }
    }, 2500);

    return () => {
      cleanupProbe();
      window.clearTimeout(fillTimer);
    };
  }, [format]);

  if (collapsed) {
    return null;
  }

  const slotId = `ad-slot-${format}-${Math.random().toString(36).slice(2, 8)}`;

  return (
    <>
      <style>{adSlotStyles}</style>
      <aside
        className={`ad-slot ad-slot--${format}${className ? ` ${className}` : ""}`}
        aria-label={`${dims.label} content`}
        data-ad-format-type={format}
      >
        <span className="ad-slot__label">{dims.label}</span>
        <div
          ref={innerRef}
          className="ad-slot__inner"
          data-ad-slot={slotId}
          data-ad-format={dims.adFormat}
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        >
          <div className="ad-slot__placeholder" aria-hidden="true">
            {format === "native" ? (
              <span className="ad-slot__placeholder-mark">Dr. Zoya Skin Journal</span>
            ) : null}
            <span className="ad-slot__placeholder-text">
              {format === "leaderboard"
                ? `${dims.width} × ${dims.height} partner placement`
                : format === "sidebar"
                  ? `${dims.width} × ${dims.height} partner placement`
                  : "Partner content appears here"}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default AdSlot;
