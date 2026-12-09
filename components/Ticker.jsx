import site from "@/lib/site";

/**
 * Infinite scrolling strip.
 * variant: "maroon" | "yellow"   reverse: scroll the other way
 */
export default function Ticker({ items = site.ticker, variant = "maroon", reverse = false, speed = 32 }) {
  const cls = ["ticker", variant === "yellow" && "ticker--yellow", reverse && "ticker--reverse"]
    .filter(Boolean)
    .join(" ");

  // Two identical tracks so the loop is seamless
  return (
    <div className={cls} style={{ "--ticker-speed": `${speed}s` }} aria-label={items.join(", ")}>
      {[0, 1].map((n) => (
        <div className="ticker__track" key={n} aria-hidden="true">
          {items.map((t, i) => (
            <span className="ticker__item" key={`${n}-${i}`}>
              {t}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
