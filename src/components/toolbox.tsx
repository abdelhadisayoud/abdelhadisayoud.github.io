import type { CSSProperties } from "react";
import { skills } from "@/content/site";
import { toolIcons } from "@/content/tool-icons";

// Light brand colours (JavaScript yellow, React cyan…) need dark text on hover, dark ones need white.
function textOn(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#17152b" : "#ffffff";
}

function Logo({ name }: { name: string }) {
  const icon = toolIcons[name];
  if (!icon) return <span className="orbit-badge">{name.slice(0, 2)}</span>;
  if ("badge" in icon) return <span className="orbit-badge">{icon.badge}</span>;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}

// Rings from the centre out: the first skill group, then the next two, then the rest.
const rings = [skills.slice(0, 1), skills.slice(1, 3), skills.slice(3)];
const ringSize = ["42%", "64%", "86%"]; // diameter, as a share of the orbit
const ringTime = [60, 95, 130]; // seconds per turn

// The tools as a list (what people read), with a slowly turning orbit of their logos beside it.
export function Toolbox() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_440px] lg:gap-14">
      <dl>
        {skills.map((g) => (
          <div key={g.group} className="grid gap-1 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[140px_1fr] sm:gap-5 dark:border-line-dark">
            <dt className="text-sm text-muted dark:text-muted-dark">{g.group}</dt>
            <dd className="text-[15.5px] font-medium leading-relaxed">{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <div aria-hidden className="orbit relative mx-auto w-full max-w-[400px] lg:max-w-none">
        {rings.map((groups, r) => {
          const tools = groups.flatMap((g) => g.items);
          const ring = { width: ringSize[r], "--t": `${ringTime[r]}s`, "--dir": r % 2 ? "reverse" : "normal", "--counter": r % 2 ? "normal" : "reverse" } as CSSProperties;
          return (
            <div key={r} className="orbit-ring" style={ring}>
              {tools.map((name, k) => {
                const a = (360 / tools.length) * k + r * 17;
                const hex = toolIcons[name]?.hex ?? "#17152b";
                return (
                  <div key={name} className="orbit-arm" style={{ rotate: `${a}deg` }}>
                    <div className="orbit-slot" style={{ rotate: `${-a}deg` }}>
                      <div className="orbit-planet" style={{ "--brand": hex, "--on-brand": textOn(hex) } as CSSProperties} title={name}>
                        <Logo name={name} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
        <div className="absolute left-1/2 top-1/2 grid size-[14cqw] max-h-16 max-w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink font-display text-[clamp(12px,4cqw,18px)] font-bold text-paper dark:bg-accent-dark dark:text-paper-dark">
          AS
        </div>
      </div>
    </div>
  );
}
