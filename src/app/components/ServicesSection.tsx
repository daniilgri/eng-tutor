const services = [
  {
    emoji: "🇬🇧",
    title: "Разговорный английский",
    description:
      "Научу тебя свободно говорить с нуля или прокачаю текущий уровень — без страха и зажимов. Начнёшь говорить уже с первых занятий! 💬",
    price: "45 BYN",
    sub: "~15 USD / ~1350 RUB",
    color: "#ff5c7d",
    bg: "#fff0f3",
  },
  {
    emoji: "📚",
    title: "Школьный английский",
    description:
      "Помогу подтянуть школьную программу, объясню сложное простым языком и выведу на хорошие оценки. Учёба может быть понятной и даже интересной! ✨",
    price: "45 BYN",
    sub: "~15 USD / ~1350 RUB",
    color: "#8b5cf6",
    bg: "#f5f3ff",
  },
  {
    emoji: "💼",
    title: "Бизнес-английский",
    description:
      "Помогу выйти на новый уровень в карьере: подготовка к собеседованиям, работа с профессиональной лексикой и уверенное общение. 🚀",
    price: "50 BYN",
    sub: "~17 USD / ~1500 RUB",
    color: "#0ea5e9",
    bg: "#f0f9ff",
    highlight: true,
  },
  {
    emoji: "🎓",
    title: "Подготовка к ЦЭ/экзаменам",
    description:
      "Подготовлю к централизованному тестированию и экзаменам без стресса и зубрёжки. Чёткая система и результат. 📈",
    price: "45 BYN",
    sub: "~15 USD / ~1350 RUB",
    color: "#f59e0b",
    bg: "#fffbeb",
  },
  {
    emoji: "🇪🇸",
    title: "Испанский с нуля",
    description:
      "Для тех, кто хочет путешествовать, открыть для себя Европу или просто учить язык «для души». Учимся говорить, читать, писать и понимать язык в живом формате. ✨",
    price: "45 BYN",
    sub: "~15 USD / ~1350 RUB",
    color: "#ef4444",
    bg: "#fef2f2",
  },
  {
    emoji: "🇮🇹",
    title: "Итальянский с нуля",
    description:
      "Итальянский — это музыка, страсть и бесконечное обаяние. Начни говорить на языке мечты прямо сейчас. ✨",
    price: "45 BYN",
    sub: "~15 USD / ~1350 RUB",
    color: "#10b981",
    bg: "#f0fdf4",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-24"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm mb-4"
            style={{
              background: "var(--secondary)",
              color: "var(--primary)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              border: "1.5px solid var(--primary)",
            }}
          >
            🌍 Мои услуги
          </span>
          <h2
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "var(--foreground)",
            }}
          >
            Выбери свой путь к языку
          </h2>
          <p
            className="mt-3 max-w-xl mx-auto"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: "var(--muted-foreground)",
              fontSize: "1.05rem",
            }}
          >
            Индивидуальный подход, реальный результат и никакой скуки на уроках
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default"
              style={{
                background: service.bg,
                border: `2px solid ${service.color}22`,
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-4xl">{service.emoji}</span>
                <div className="text-right">
                  <div
                    style={{
                      fontFamily: "'Nunito', sans-serif",
                      fontWeight: 900,
                      fontSize: "1.3rem",
                      color: service.color,
                    }}
                  >
                    {service.price}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: "0.72rem",
                      color: "var(--muted-foreground)",
                    }}
                  >
                    {service.sub}
                  </div>
                </div>
              </div>

              <h3
                className="mb-2"
                style={{
                  fontFamily: "'Nunito', sans-serif",
                  fontWeight: 800,
                  fontSize: "1.1rem",
                  color: "var(--foreground)",
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.88rem",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.6,
                }}
              >
                {service.description}
              </p>

              {/* Accent line */}
              <div
                className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full transition-all duration-300 group-hover:left-0 group-hover:right-0"
                style={{ background: service.color, opacity: 0.4 }}
              />
            </div>
          ))}
        </div>

        {/* Format block */}
        <div
          className="mt-12 rounded-3xl p-8"
          style={{
            background: "linear-gradient(135deg, #fff0f3, #ede9fe)",
            border: "2px solid var(--border)",
          }}
        >
          <div className="text-center mb-6">
            <span className="text-3xl">🔥</span>
            <h3
              className="mt-2"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 900,
                fontSize: "1.4rem",
                color: "var(--foreground)",
              }}
            >
              ВСЕ УРОКИ В КОММУНИКАТИВНО-ИГРОВОМ ФОРМАТЕ
            </h3>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "🎲 Много играем",
              "🎧 Аудирование",
              "🗣️ Говорим с первого занятия",
              "🎥 Видео и живые ситуации",
            ].map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-full"
                style={{
                  background: "white",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  color: "var(--foreground)",
                  border: "1.5px solid var(--border)",
                }}
              >
                {item}
              </span>
            ))}
          </div>
          <p
            className="text-center mt-6"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: "var(--muted-foreground)",
              fontSize: "0.95rem",
            }}
          >
            Моя цель — чтобы ты не боялся говорить, не стеснялся и{" "}
            <strong style={{ color: "var(--primary)" }}>
              действительно полюбил язык ❤️
            </strong>
          </p>
        </div>

        {/* Bonus */}
        <div
          className="mt-6 rounded-2xl p-5 flex items-center gap-4"
          style={{
            background: "linear-gradient(135deg, var(--primary), var(--accent))",
          }}
        >
          <span className="text-3xl flex-shrink-0">💥</span>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              color: "white",
              fontSize: "1rem",
            }}
          >
            Бонус: при покупке пакета из 4 занятий (любой услуги) —{" "}
            скидка 10% на каждое занятие!
          </p>
        </div>
      </div>
    </section>
  );
}
