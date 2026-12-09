import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "80svh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        paddingTop: "calc(var(--nav-h) + var(--ticker-h))",
      }}
    >
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 style={{ fontSize: "var(--fs-hero)", color: "var(--maroon-800)", margin: "1rem 0" }}>
          This dumpling <span className="text-maroon" style={{ color: "var(--maroon-500)" }}>escaped</span>
        </h1>
        <p style={{ marginBottom: "2rem", color: "var(--ink-soft)" }}>
          The page you&apos;re looking for isn&apos;t on the menu (yet).
        </p>
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </section>
  );
}
