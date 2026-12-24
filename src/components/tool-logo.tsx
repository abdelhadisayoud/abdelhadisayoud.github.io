import { toolIcons } from "@/content/tool-icons";

// Near-black brand colours (Next.js, Angular) would vanish in dark mode, so they follow the text colour.
function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b < 40;
}

// A tool's logo in its brand colour, or a small lettered badge when there's no logo.
export function ToolLogo({ name }: { name: string }) {
  const icon = toolIcons[name];
  if (!icon) return <span className="bd" style={{ background: "#64748b" }}>{name.slice(0, 2)}</span>;
  if ("badge" in icon) return <span className="bd" style={{ background: icon.hex }}>{icon.badge}</span>;
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path fill={isDark(icon.hex) ? "currentColor" : icon.hex} d={icon.path} />
    </svg>
  );
}

// Display name: "Node.js / Express" → "Node.js"
export const toolLabel = (name: string) => name.replace(" / Express", "");
