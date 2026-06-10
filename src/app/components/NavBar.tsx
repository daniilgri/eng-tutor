import { useState, useEffect } from "react";

const sections = [
  { id: "about", label: "Обо мне" },
  { id: "services", label: "Услуги" },
  { id: "education", label: "Образование" },
  { id: "reviews", label: "Отзывы" },
];

export function NavBar() {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const offsets = sections.map(({ id }) => {
        const el = document.getElementById(id);
        return { id, top: el ? el.getBoundingClientRect().top : Infinity };
      });
      const current = offsets.filter((o) => o.top <= 120).at(-1);
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => scrollTo("about")}
          className="flex items-center gap-2 group"
        >
          <span
            className="text-2xl"
            style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800 }}
          >
            <span style={{ color: "var(--primary)" }}>hot</span>
            <span style={{ color: "var(--accent)" }}>English</span>
            <span className="ml-1">🔥</span>
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {sections.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="relative px-4 py-2 rounded-full transition-all duration-200"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: active === id ? 700 : 500,
                color: active === id ? "var(--primary)" : "var(--foreground)",
                background:
                  active === id ? "var(--secondary)" : "transparent",
              }}
            >
              {label}
              {active === id && (
                <span
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{ background: "var(--primary)" }}
                />
              )}
            </button>
          ))}
          <a
            href="https://t.me/your_telegram"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 px-5 py-2 rounded-full text-white transition-all duration-200 hover:scale-105 hover:shadow-md"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--accent))",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
            }}
          >
            Записаться
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ color: "var(--primary)" }}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            {menuOpen ? (
              <>
                <line x1="4" y1="4" x2="20" y2="20" />
                <line x1="20" y1="4" x2="4" y2="20" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t px-6 py-4 flex flex-col gap-2" style={{ borderColor: "var(--border)" }}>
          {sections.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-left px-4 py-3 rounded-xl transition-colors"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                color: active === id ? "var(--primary)" : "var(--foreground)",
                background: active === id ? "var(--secondary)" : "transparent",
              }}
            >
              {label}
            </button>
          ))}
          <a
            href="https://t.me/your_telegram"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 text-center px-5 py-3 rounded-full text-white"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--accent))",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
            }}
          >
            Записаться
          </a>
        </div>
      )}
    </header>
  );
}
