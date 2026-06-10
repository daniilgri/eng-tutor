import { ImageWithFallback } from "./figma/ImageWithFallback";
import katyaPhoto from "../../imports/photo_2026-04-26_13-01-18.jpg";

export function HeroSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="about"
      className="min-h-screen flex items-center pt-20"
      style={{
        background:
          "linear-gradient(160deg, #fef9f5 0%, #fce7f3 40%, #ede9fe 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm"
            style={{
              background: "var(--secondary)",
              color: "var(--primary)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              border: "1.5px solid var(--primary)",
            }}
          >
            🔥 Репетитор с TikTok
          </div>

          <h1
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
              lineHeight: 1.15,
              color: "var(--foreground)",
            }}
          >
            Привет! Я{" "}
            <span style={{ color: "var(--primary)" }}>Катя</span>{" "}
            👋
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, var(--primary), var(--accent))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Говорим на английском
            </span>
            <br />
            уверенно и весело
          </h1>

          <p
            className="mt-6 text-lg leading-relaxed"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: "var(--muted-foreground)",
              maxWidth: "480px",
            }}
          >
            Скорее всего, ты знаешь меня из TikTok или по сарафанному радио.
            Я помогу тебе наконец-то заговорить на английском{" "}
            <strong style={{ color: "var(--foreground)" }}>
              уверенно и без страха
            </strong>
            . Мой «hot English» и необычные форматы занятий сделают процесс
            обучения лёгким и увлекательным. Готовься 😉
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo("services")}
              className="px-8 py-3.5 rounded-full text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, var(--primary), var(--accent))",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
              }}
            >
              Смотреть услуги ✨
            </button>
            <button
              onClick={() => scrollTo("reviews")}
              className="px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105"
              style={{
                background: "white",
                color: "var(--foreground)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                border: "2px solid var(--border)",
                boxShadow: "0 2px 8px rgba(168,85,247,0.1)",
              }}
            >
              Отзывы учеников 💬
            </button>
          </div>

          {/* Stats row */}
          <div className="mt-10 flex flex-wrap gap-6">
            {[
              { value: "7+", label: "лет опыта" },
              { value: "3", label: "языка" },
              { value: "100%", label: "результат" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 900,
                    fontSize: "1.8rem",
                    color: "var(--primary)",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "0.85rem",
                    color: "var(--muted-foreground)",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual card */}
        <div className="relative flex justify-center">
          <div
            className="relative w-72 h-80 md:w-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl"
            style={{
              background:
                "linear-gradient(135deg, #fce7f3 0%, #ede9fe 100%)",
              border: "3px solid white",
            }}
          >
            <ImageWithFallback
              src={katyaPhoto}
              alt="Катя — репетитор по английскому, итальянскому и испанскому"
              className="w-full h-full object-cover object-top"
            />
            {/* Overlay badge */}
            <div
              className="absolute bottom-4 left-4 right-4 rounded-2xl px-4 py-3 backdrop-blur-md"
              style={{
                background: "rgba(255,255,255,0.88)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 800,
                  color: "var(--foreground)",
                  fontSize: "0.95rem",
                }}
              >
                🎓 МГЛУ · Лингвист-преподаватель
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.8rem",
                  color: "var(--muted-foreground)",
                }}
              >
                Английский · Итальянский · Испанский
              </div>
            </div>
          </div>

          {/* Floating sticker 1 */}
          <div
            className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg rotate-6"
            style={{ background: "var(--primary)", fontSize: "1.8rem" }}
          >
            🏆
          </div>

          {/* Floating sticker 2 */}
          <div
            className="absolute -bottom-4 -left-4 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg -rotate-6"
            style={{ background: "var(--accent)", fontSize: "1.6rem" }}
          >
            🌍
          </div>
        </div>
      </div>
    </section>
  );
}
