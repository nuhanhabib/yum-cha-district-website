/* eslint-disable @next/next/no-img-element */

// The official Yum Cha District logo (traced to SVG, files in /public/brand).
//   variant: "color"      pink symbol + black lettering (on white)
//            "pinkwhite"  pink symbol + white lettering (on dark)
//            "white"      all white (on pink)
//   layout:  "stacked" | "horizontal" | "symbol"
const RATIO = { stacked: 225 / 347, horizontal: 376 / 134, symbol: 225 / 217 };

export default function Logo({ variant = "color", layout = "stacked", height = 120, className, priority = false }) {
  let file;
  if (layout === "symbol") file = variant === "white" ? "symbol-white" : "symbol";
  else if (layout === "horizontal") file = variant === "white" || variant === "pinkwhite" ? "logo-h-white" : "logo-h-color";
  else file = `logo-${variant}`;

  return (
    <img
      src={`/brand/${file}.svg`}
      alt="Yum Cha District"
      width={Math.round(height * RATIO[layout])}
      height={height}
      className={className}
      fetchPriority={priority ? "high" : undefined}
      draggable={false}
      style={{ height, width: "auto" }}
    />
  );
}
