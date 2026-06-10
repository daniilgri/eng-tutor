const timeline = [
  {
    year: "2016–2023",
    emoji: "🎓",
    title: "МГЛУ · Лингвист-преподаватель",
    description:
      "Окончила Минский государственный лингвистический университет по специальности лингвист-преподаватель трёх иностранных языков: английский 🇬🇧, итальянский 🇮🇹, испанский 🇪🇸. Специализация — риторика.",
    color: "#ff5c7d",
  },
  {
    year: "2021–2022",
    emoji: "🏫",
    title: "Школа №157 · Минск",
    description:
      "Практика в средней школе №157, где получила вторую квалификационную категорию. Настоящий боевой опыт с живыми учениками!",
    color: "#8b5cf6",
  },
  {
    year: "2022",
    emoji: "📈",
    title: "Pandi School · Повышение квалификации",
    description:
      "Освоила современные методики преподавания: коммуникативные и игровые форматы обучения. Именно это стало основой моего авторского подхода.",
    color: "#0ea5e9",
  },
  {
    year: "7+ лет",
    emoji: "💬",
    title: "Личная практика преподавания",
    description:
      "Начала преподавать ещё во время учёбы. Работала с разговорным языком, подготовкой к ЦТ и бизнес-английским для взрослых.",
    color: "#f59e0b",
  },
];

const results = [
  { emoji: "🥇", text: "Призовые места на областных и республиканских уровнях" },
  { emoji: "✅", text: "Успешно сдали экзамены" },
  { emoji: "💼", text: "Нашли работу мечты" },
  { emoji: "🌍", text: "Переехали и адаптировались за границей" },
  { emoji: "🗣️", text: "Начали свободно говорить «для себя»" },
  { emoji: "❤️", text: "Перестали бояться языка и начали им жить" },
];

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-24"
      style={{
        background: "linear-gradient(180deg, #fef9f5 0%, #f5eef8 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm mb-4"
            style={{
              background: "#ede9fe",
              color: "#7c3aed",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              border: "1.5px solid #a855f7",
            }}
          >
            🎓 Образование и опыт
          </span>
          <h2
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "var(--foreground)",
            }}
          >
            Почему мне можно доверять
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Timeline */}
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <div key={item.title} className="relative flex gap-4">
                {/* Line */}
                {i < timeline.length - 1 && (
                  <div
                    className="absolute left-7 top-12 bottom-0 w-0.5"
                    style={{ background: `${item.color}30` }}
                  />
                )}

                {/* Dot */}
                <div
                  className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-md mt-1"
                  style={{ background: `${item.color}18`, border: `2px solid ${item.color}40` }}
                >
                  {item.emoji}
                </div>

                <div className="pb-8">
                  <span
                    className="inline-block px-3 py-0.5 rounded-full text-xs mb-1"
                    style={{
                      background: `${item.color}18`,
                      color: item.color,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                    }}
                  >
                    {item.year}
                  </span>
                  <h3
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontWeight: 800,
                      fontSize: "1.05rem",
                      color: "var(--foreground)",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-1"
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: "0.88rem",
                      color: "var(--muted-foreground)",
                      lineHeight: 1.6,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Results + Approach */}
          <div className="space-y-6">
            <div
              className="rounded-2xl p-6"
              style={{ background: "white", border: "2px solid var(--border)" }}
            >
              <h3
                className="mb-4"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 900,
                  fontSize: "1.2rem",
                  color: "var(--foreground)",
                }}
              >
                🏆 Результаты моих учеников
              </h3>
              <div className="space-y-3">
                {results.map((r) => (
                  <div key={r.text} className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">{r.emoji}</span>
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: "0.9rem",
                        color: "var(--foreground)",
                      }}
                    >
                      {r.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="rounded-2xl p-6"
              style={{
                background: "linear-gradient(135deg, #fff0f3, #ede9fe)",
                border: "2px solid var(--border)",
              }}
            >
              <h3
                className="mb-3"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 900,
                  fontSize: "1.2rem",
                  color: "var(--foreground)",
                }}
              >
                ✨ Мой подход
              </h3>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.9rem",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.7,
                }}
              >
                Я постоянно развиваюсь, пробую новые форматы и не стою на
                месте. Веду блог, снимаю TikTok и влоги, где показываю — язык
                это не скучная обязанность, а инструмент для{" "}
                <strong style={{ color: "var(--primary)" }}>
                  роста дохода
                </strong>
                ,{" "}
                <strong style={{ color: "var(--accent)" }}>
                  достижения целей
                </strong>{" "}
                и новых возможностей 🌍
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
