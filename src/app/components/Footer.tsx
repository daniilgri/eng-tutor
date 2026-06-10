export function Footer() {
  return (
    <footer
      className="py-10 text-center"
      style={{
        background: "var(--foreground)",
        color: "rgba(255,255,255,0.6)",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: "0.9rem",
      }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div
          className="mb-3"
          style={{
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 800,
            fontSize: "1.3rem",
            color: "white",
          }}
        >
          <span style={{ color: "#ff5c7d" }}>hot</span>
          <span style={{ color: "#c084fc" }}>English</span>
          <span className="ml-1">🔥</span>
        </div>
        <p>Катя · Лингвист-преподаватель · Английский, Итальянский, Испанский</p>
        <p className="mt-1">© {new Date().getFullYear()} · Минск, Беларусь</p>
      </div>
    </footer>
  );
}
