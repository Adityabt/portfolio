import { useSmoothScroll } from "./scroll/useSmoothScroll";

export default function App() {
  useSmoothScroll();

  return (
    <main
      style={{
        minHeight: "400vh",
        padding: "0 var(--gutter) 12vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: 24,
      }}
    >
      <nav
        className="glass"
        style={{
          position: "fixed",
          top: 28,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 4,
          padding: "8px 10px",
          borderRadius: 999,
        }}
      >
        {["Work", "Profile", "Connect"].map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            style={{
              color: "inherit",
              textDecoration: "none",
              fontWeight: 500,
              fontSize: 14,
              padding: "8px 14px",
              borderRadius: 999,
            }}
          >
            {label}
          </a>
        ))}
      </nav>
      <h1 style={{ fontSize: "clamp(60px, 13vw, 210px)" }}>
        Aditya
        <br />
        Thakur
      </h1>
      <span className="mono-label">Design tokens check</span>
    </main>
  );
}