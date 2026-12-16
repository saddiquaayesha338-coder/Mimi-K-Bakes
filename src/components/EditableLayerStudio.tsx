import React, { useCallback, useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Layers,
  Palette,
  RefreshCw,
  Sparkles,
  Type,
} from "lucide-react";

interface SvgLayerItem {
  id: string;
  label: string;
  visible: boolean;
  primaryColor: string;
}

interface SvgTextItem {
  index: number;
  label: string;
  value: string;
}

interface StudioPreset {
  id: string;
  title: string;
  occasion: string;
  svg: string;
}

const PALETTE_SWATCHES = [
  { name: "Deep Espresso", hex: "#382419" },
  { name: "Mocha", hex: "#76513B" },
  { name: "Latte", hex: "#B99A7B" },
  { name: "Soft Beige", hex: "#E5D5C1" },
  { name: "Warm Ivory", hex: "#F5EFE5" },
];

const STUDIO_PRESETS: StudioPreset[] = [
  {
    id: "celebration-crest",
    title: "Celebration Gift Crest",
    occasion: "Box of 12 Gift Card",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 340">
  <g id="layer-backdrop" data-layer-name="Warm Ivory Card Backdrop">
    <rect x="12" y="12" width="456" height="316" rx="18" fill="#F5EFE5" stroke="#B99A7B" stroke-width="2" />
    <rect x="24" y="24" width="432" height="292" rx="12" fill="none" stroke="#B99A7B" stroke-width="1" stroke-dasharray="4 4" />
  </g>
  <g id="layer-botanical-frame" data-layer-name="Botanical Corner Wreath">
    <path d="M56 78 C72 52, 108 46, 134 54" fill="none" stroke="#B99A7B" stroke-width="2.2" stroke-linecap="round" />
    <circle cx="64" cy="64" r="5" fill="#E5D5C1" stroke="#76513B" stroke-width="1.5" />
    <circle cx="88" cy="53" r="4" fill="#B99A7B" />
    <path d="M424 262 C408 288, 372 294, 346 286" fill="none" stroke="#B99A7B" stroke-width="2.2" stroke-linecap="round" />
    <circle cx="416" cy="276" r="5" fill="#E5D5C1" stroke="#76513B" stroke-width="1.5" />
    <circle cx="392" cy="287" r="4" fill="#B99A7B" />
  </g>
  <g id="layer-cupcake-emblem" data-layer-name="Signature Cupcake Crest">
    <path d="M214 118 H266 L259 152 C258 155 255 157 251 157 H229 C225 157 222 155 221 152 Z" fill="#B99A7B" stroke="#382419" stroke-width="1.8" />
    <path d="M210 116 C210 105, 222 97, 232 97 C232 86, 240 79, 246 82 C243 87, 246 92, 250 97 C261 98, 270 106, 270 116 C270 120, 266 122, 261 122 H219 C214 122, 210 120, 210 116 Z" fill="#E5D5C1" stroke="#382419" stroke-width="1.8" />
    <circle cx="240" cy="74" r="4.5" fill="#76513B" />
  </g>
  <g id="layer-typography" data-layer-name="Celebration Typography">
    <text x="240" y="198" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-weight="600" fill="#382419">A Little Moment of Sweetness</text>
    <text x="240" y="232" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" fill="#76513B">Handcrafted for Your Celebration</text>
    <text x="240" y="274" text-anchor="middle" font-family="sans-serif" font-size="11" letter-spacing="3" fill="#76513B">MIMI K. BAKES · SYDNEY</text>
  </g>
</svg>`,
  },
  {
    id: "ribbon-monogram",
    title: "Satin Ribbon Topper",
    occasion: "Custom Box Plaque",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 340">
  <g id="layer-card-surface" data-layer-name="Soft Beige Plaque Surface">
    <rect x="20" y="20" width="440" height="300" rx="22" fill="#E5D5C1" stroke="#76513B" stroke-width="2" />
    <rect x="34" y="34" width="412" height="272" rx="16" fill="#F5EFE5" />
  </g>
  <g id="layer-satin-ribbon" data-layer-name="Latte Ribbon Sash">
    <rect x="34" y="218" width="412" height="44" fill="#B99A7B" fill-opacity="0.35" />
    <line x1="34" y1="218" x2="446" y2="218" stroke="#76513B" stroke-width="1.2" />
    <line x1="34" y1="262" x2="446" y2="262" stroke="#76513B" stroke-width="1.2" />
  </g>
  <g id="layer-arch-border" data-layer-name="Patisserie Arch Frame">
    <path d="M120 202 V126 C120 76, 360 76, 360 126 V202" fill="none" stroke="#76513B" stroke-width="1.8" />
    <circle cx="240" cy="76" r="6" fill="#76513B" />
  </g>
  <g id="layer-monogram-copy" data-layer-name="Custom Plaque Copy">
    <text x="240" y="138" text-anchor="middle" font-family="Georgia, serif" font-size="34" font-weight="600" fill="#382419">Congratulations</text>
    <text x="240" y="176" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" fill="#76513B">Warmest wishes from all of us</text>
    <text x="240" y="245" text-anchor="middle" font-family="sans-serif" font-size="12" letter-spacing="3.2" fill="#382419">MIMI K. BAKES ATELIER</text>
  </g>
</svg>`,
  },
];

function sanitizeSvgMarkup(rawSvg: string): string {
  const clean = DOMPurify.sanitize(rawSvg, {
    USE_PROFILES: { svg: true },
    ADD_ATTR: ["data-layer-name", "letter-spacing", "text-anchor"],
  });
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(clean, "image/svg+xml");
    const svgEl = doc.querySelector("svg");
    if (!svgEl) return clean;
    const groups = Array.from(svgEl.children).filter(
      (child) => child.tagName.toLowerCase() === "g"
    );
    groups.forEach((g, idx) => {
      if (!g.getAttribute("id")) {
        g.setAttribute("id", `layer-${idx + 1}`);
      }
    });
    return new XMLSerializer().serializeToString(svgEl);
  } catch {
    return clean;
  }
}

function parseSvgStructure(svgString: string): {
  layers: SvgLayerItem[];
  texts: SvgTextItem[];
} {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgString, "image/svg+xml");
    const svgEl = doc.querySelector("svg");
    if (!svgEl) return { layers: [], texts: [] };

    const groupEls = Array.from(svgEl.children).filter(
      (child) => child.tagName.toLowerCase() === "g"
    );

    const layers: SvgLayerItem[] = groupEls.map((g, idx) => {
      const id = g.getAttribute("id") || `layer-${idx + 1}`;
      const label =
        g.getAttribute("data-layer-name") ||
        id.replace(/^layer-/, "").replace(/[-_]/g, " ") ||
        `Layer ${idx + 1}`;
      const display = g.getAttribute("display");
      const firstColored = g.querySelector("[fill]:not([fill='none']), [stroke]:not([stroke='none'])");
      const rawColor =
        firstColored?.getAttribute("fill") && firstColored.getAttribute("fill") !== "none"
          ? firstColored.getAttribute("fill")!
          : firstColored?.getAttribute("stroke") || "#76513B";

      return {
        id,
        label: label.charAt(0).toUpperCase() + label.slice(1),
        visible: display !== "none",
        primaryColor: /^#[0-9a-fA-F]{6}$/.test(rawColor) ? rawColor : "#76513B",
      };
    });

    const textEls = Array.from(svgEl.querySelectorAll("text"));
    const texts: SvgTextItem[] = textEls.map((node, index) => ({
      index,
      label: `Text Line ${index + 1}`,
      value: node.textContent ?? "",
    }));

    return { layers, texts };
  } catch {
    return { layers: [], texts: [] };
  }
}

export const EditableLayerStudio: React.FC = () => {
  const [rawSvg, setRawSvg] = useState<string>(() => sanitizeSvgMarkup(STUDIO_PRESETS[0].svg));
  const [selectedLayerId, setSelectedLayerId] = useState<string>("layer-typography");
  const [promptInput, setPromptInput] = useState<string>(
    "A luxury birthday cupcake gift tag with botanical borders and warm mocha typography"
  );
  const [occasionInput, setOccasionInput] = useState<string>("Birthday Gift Box");
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const sanitizedSvg = useMemo(() => sanitizeSvgMarkup(rawSvg), [rawSvg]);
  const { layers, texts } = useMemo(() => parseSvgStructure(sanitizedSvg), [sanitizedSvg]);

  useEffect(() => {
    if (layers.length > 0 && !layers.some((l) => l.id === selectedLayerId)) {
      setSelectedLayerId(layers[0].id);
    }
  }, [layers, selectedLayerId]);

  const mutateSvgDocument = useCallback(
    (mutator: (svgEl: SVGSVGElement) => void) => {
      const parser = new DOMParser();
      const doc = parser.parseFromString(sanitizedSvg, "image/svg+xml");
      const svgEl = doc.querySelector("svg") as SVGSVGElement | null;
      if (!svgEl) return;
      mutator(svgEl);
      const serialized = new XMLSerializer().serializeToString(svgEl);
      setRawSvg(sanitizeSvgMarkup(serialized));
    },
    [sanitizedSvg]
  );

  const toggleLayerVisibility = (layerId: string) => {
    mutateSvgDocument((svgEl) => {
      const target = Array.from(svgEl.children).find(
        (el) => el.tagName.toLowerCase() === "g" && el.getAttribute("id") === layerId
      );
      if (!target) return;
      const isHidden = target.getAttribute("display") === "none";
      if (isHidden) {
        target.removeAttribute("display");
      } else {
        target.setAttribute("display", "none");
      }
    });
  };

  const moveLayer = (layerId: string, direction: "up" | "down") => {
    mutateSvgDocument((svgEl) => {
      const groups = Array.from(svgEl.children).filter(
        (el) => el.tagName.toLowerCase() === "g"
      );
      const index = groups.findIndex((el) => el.getAttribute("id") === layerId);
      if (index === -1) return;
      const swapIndex = direction === "up" ? index - 1 : index + 1;
      if (swapIndex < 0 || swapIndex >= groups.length) return;

      const currentEl = groups[index];
      const targetEl = groups[swapIndex];
      if (direction === "up") {
        svgEl.insertBefore(currentEl, targetEl);
      } else {
        svgEl.insertBefore(targetEl, currentEl);
      }
    });
  };

  const updateTextNode = (textIndex: number, newValue: string) => {
    mutateSvgDocument((svgEl) => {
      const nodes = svgEl.querySelectorAll("text");
      if (nodes[textIndex]) {
        nodes[textIndex].textContent = newValue;
      }
    });
  };

  const recolorLayer = (layerId: string, hexColor: string) => {
    mutateSvgDocument((svgEl) => {
      const target = Array.from(svgEl.children).find(
        (el) => el.tagName.toLowerCase() === "g" && el.getAttribute("id") === layerId
      );
      if (!target) return;

      const shapes = target.querySelectorAll(
        "path, circle, rect, line, ellipse, polygon, text"
      );
      shapes.forEach((shape) => {
        const fill = shape.getAttribute("fill");
        const stroke = shape.getAttribute("stroke");
        if (fill && fill !== "none") {
          shape.setAttribute("fill", hexColor);
        }
        if (stroke && stroke !== "none") {
          shape.setAttribute("stroke", hexColor);
        }
      });
    });
  };

  const handleExportSvg = () => {
    const blob = new Blob([sanitizedSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mimi-k-bakes-custom-card.svg";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatusNote("Exported layered SVG file.");
  };

  const handleGenerateLayeredSvg = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusNote(null);
    setIsGenerating(true);

    try {
      const res = await fetch("/api/svg-layers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: promptInput,
          occasion: occasionInput,
        }),
      });
      const data = (await res.json()) as { svg?: string; error?: string };
      if (!res.ok || !data.svg) {
        setErrorMsg(
          data.error || "Unable to generate layered SVG design right now."
        );
        return;
      }

      const clean = sanitizeSvgMarkup(data.svg);
      setRawSvg(clean);
      setStatusNote("Generated new editable SVG layers with Nano Banana 3.");
    } catch {
      setErrorMsg("Network error while contacting the layered SVG studio.");
    } finally {
      setIsGenerating(false);
    }
  };

  const activeLayer = layers.find((l) => l.id === selectedLayerId) ?? layers[0];

  return (
    <div className="bg-[#F5EFE5] border border-[#B99A7B]/40 rounded-2xl p-6 lg:p-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#B99A7B]/25">
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[#76513B] mb-1.5">
            Bespoke Gift Card &amp; Topper Designer
          </p>
          <h3 className="font-serif text-3xl text-[#382419]">
            Atelier Editable Layer Studio
          </h3>
          <p className="text-sm text-[#76513B] mt-1 max-w-2xl">
            Personalise a custom keepsake card or cupcake plaque for your box of 12. Toggle layers, reorder motifs, edit lettering live, restyle colours, or generate fresh layered vector art.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {STUDIO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setRawSvg(sanitizeSvgMarkup(preset.svg));
                setErrorMsg(null);
                setStatusNote(`Loaded "${preset.title}" template.`);
              }}
              className="px-3.5 py-2 text-xs font-medium rounded-lg border border-[#B99A7B]/45 text-[#382419] hover:bg-[#E5D5C1]/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {preset.title}
            </button>
          ))}
          <button
            type="button"
            onClick={handleExportSvg}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#382419] text-[#F5EFE5] hover:bg-[#76513B] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Export .svg
          </button>
        </div>
      </div>

      {/* Nano Banana 3 Layered SVG Prompt Bar */}
      <form
        onSubmit={handleGenerateLayeredSvg}
        className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-3 items-end pb-6 border-b border-[#B99A7B]/20"
      >
        <div className="lg:col-span-3">
          <label
            htmlFor="svg-occasion"
            className="block text-xs font-medium text-[#76513B] mb-1.5"
          >
            Occasion
          </label>
          <input
            id="svg-occasion"
            type="text"
            value={occasionInput}
            onChange={(e) => setOccasionInput(e.target.value)}
            placeholder="e.g. Bridal Shower"
            className="w-full px-3.5 py-2.5 text-sm bg-white/75 border border-[#B99A7B]/40 rounded-lg text-[#382419] focus:outline-none focus:border-[#76513B]"
          />
        </div>
        <div className="lg:col-span-6">
          <label
            htmlFor="svg-prompt"
            className="block text-xs font-medium text-[#76513B] mb-1.5"
          >
            Custom Layered SVG Prompt
          </label>
          <input
            id="svg-prompt"
            type="text"
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            placeholder="Describe your gift card or topper artwork..."
            className="w-full px-3.5 py-2.5 text-sm bg-white/75 border border-[#B99A7B]/40 rounded-lg text-[#382419] focus:outline-none focus:border-[#76513B]"
          />
        </div>
        <div className="lg:col-span-3">
          <button
            type="submit"
            disabled={isGenerating}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#76513B] text-[#F5EFE5] hover:bg-[#382419] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            {isGenerating ? "Generating Layers..." : "Generate Layered SVG"}
          </button>
        </div>
      </form>

      {errorMsg && (
        <div
          role="alert"
          className="mt-4 px-4 py-3 rounded-lg bg-[#E5D5C1]/75 border border-[#76513B]/40 text-sm text-[#382419]"
        >
          {errorMsg}
        </div>
      )}

      {statusNote && !errorMsg && (
        <p className="mt-3 text-xs text-[#76513B]">{statusNote}</p>
      )}

      {/* Workspace: Canvas Preview + Layer/Copy Controls */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Live Sanitized SVG Canvas */}
        <div className="lg:col-span-7 bg-[#E5D5C1]/50 border border-[#B99A7B]/35 rounded-xl p-6 flex items-center justify-center min-h-[340px]">
          <div
            className="w-full max-w-[480px] [&>svg]:w-full [&>svg]:h-auto [&>svg]:rounded-lg [&>svg]:shadow-sm"
            dangerouslySetInnerHTML={{ __html: sanitizedSvg }}
          />
        </div>

        {/* Interactive Inspector */}
        <div className="lg:col-span-5 space-y-6">
          {/* Layer Order & Visibility */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#76513B]">
                <Layers className="w-3.5 h-3.5" />
                Layers ({layers.length})
              </h4>
              <span className="text-xs text-[#76513B]">Toggle or reorder</span>
            </div>

            {layers.length === 0 ? (
              <p className="text-sm text-[#76513B] py-3">
                No &lt;g&gt; layer groups detected in current SVG.
              </p>
            ) : (
              <div className="space-y-2">
                {layers.map((layer, index) => {
                  const isSelected = activeLayer?.id === layer.id;
                  return (
                    <div
                      key={layer.id}
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#E5D5C1]/70 border-[#76513B]"
                          : "bg-white/60 border-[#B99A7B]/30 hover:bg-[#E5D5C1]/35"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-3 h-3 rounded-full shrink-0 border border-[#382419]/20"
                          style={{ backgroundColor: layer.primaryColor }}
                        />
                        <span className="text-sm font-medium text-[#382419] truncate">
                          {layer.label}
                        </span>
                      </div>
                      <div
                        className="flex items-center gap-1 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          aria-label={`Move ${layer.label} up`}
                          disabled={index === 0}
                          onClick={() => moveLayer(layer.id, "up")}
                          className="p-1.5 rounded hover:bg-[#B99A7B]/25 disabled:opacity-30 text-[#382419] cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Move ${layer.label} down`}
                          disabled={index === layers.length - 1}
                          onClick={() => moveLayer(layer.id, "down")}
                          className="p-1.5 rounded hover:bg-[#B99A7B]/25 disabled:opacity-30 text-[#382419] cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`${layer.visible ? "Hide" : "Show"} ${layer.label}`}
                          onClick={() => toggleLayerVisibility(layer.id)}
                          className="p-1.5 rounded hover:bg-[#B99A7B]/25 text-[#382419] cursor-pointer"
                        >
                          {layer.visible ? (
                            <Eye className="w-3.5 h-3.5" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5 text-[#76513B]/60" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Color Restyling for Selected Layer */}
          {activeLayer && (
            <div className="pt-4 border-t border-[#B99A7B]/25">
              <div className="flex items-center justify-between mb-2.5">
                <h4 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#76513B]">
                  <Palette className="w-3.5 h-3.5" />
                  Restyle: {activeLayer.label}
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {PALETTE_SWATCHES.map((swatch) => (
                  <button
                    key={swatch.hex}
                    type="button"
                    title={swatch.name}
                    aria-label={`Apply ${swatch.name} to ${activeLayer.label}`}
                    onClick={() => recolorLayer(activeLayer.id, swatch.hex)}
                    className="w-8 h-8 rounded-lg border border-[#382419]/25 hover:scale-105 transition-transform cursor-pointer"
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
                <label className="inline-flex items-center gap-1.5 text-xs text-[#76513B] ml-1 cursor-pointer">
                  <span>Custom</span>
                  <input
                    type="color"
                    value={activeLayer.primaryColor}
                    onChange={(e) => recolorLayer(activeLayer.id, e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Live Copy Editing */}
          <div className="pt-4 border-t border-[#B99A7B]/25">
            <h4 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#76513B] mb-2.5">
              <Type className="w-3.5 h-3.5" />
              Edit Lettering ({texts.length})
            </h4>
            {texts.length === 0 ? (
              <p className="text-xs text-[#76513B]">No editable &lt;text&gt; nodes in this graphic.</p>
            ) : (
              <div className="space-y-2.5">
                {texts.map((item) => (
                  <div key={item.index}>
                    <label
                      htmlFor={`svg-text-${item.index}`}
                      className="block text-xs text-[#76513B] mb-1"
                    >
                      {item.label}
                    </label>
                    <input
                      id={`svg-text-${item.index}`}
                      type="text"
                      value={item.value}
                      onChange={(e) => updateTextNode(item.index, e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white/80 border border-[#B99A7B]/35 rounded-lg text-[#382419] focus:outline-none focus:border-[#76513B]"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
