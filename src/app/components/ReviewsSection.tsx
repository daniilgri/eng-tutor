import { useState } from "react";

const reviews = [
  {
    name: "Анастасия К.",
    age: "21 год",
    avatar: "А",
    color: "#ff5c7d",
    text: "Катя — просто находка! Занимаюсь уже 3 месяца, и я не узнаю себя. Раньше боялась открыть рот на английском, а теперь веду переписку с коллегами из Лондона. Занятия пролетают как один миг 🚀",
    service: "Бизнес-английский",
    stars: 5,
  },
  {
    name: "Максим Д.",
    age: "17 лет",
    avatar: "М",
    color: "#8b5cf6",
    text: "Готовился к ЦЭ с Катей. Думал, будет скучно и долго — но нет! Каждый урок был как мини-игра. В итоге сдал на 89 баллов. Очень доволен результатом!",
    service: "Подготовка к ЦЭ",
    stars: 5,
  },
  {
    name: "Ольга Р.",
    age: "34 года",
    avatar: "О",
    color: "#0ea5e9",
    text: "Начала учить итальянский «для души» перед поездкой в Рим. Катя объясняет так легко и весело, что через 2 месяца я уже разговаривала с местными. Буду продолжать!",
    service: "Итальянский с нуля",
    stars: 5,
  },
  {
    name: "Дарья П.",
    age: "14 лет",
    avatar: "Д",
    color: "#f59e0b",
    text: "Мама записала меня к Кате, когда я схлопотала тройку по английскому. Теперь у меня твёрдая пятёрка и мне не страшно отвечать у доски. Уроки очень интересные!",
    service: "Школьный английский",
    stars: 5,
  },
  {
    name: "Иван В.",
    age: "28 лет",
    avatar: "И",
    color: "#10b981",
    text: "Занимался разговорным английским. Прошёл собеседование в международную компанию — говорил целый час на английском и чувствовал себя уверенно. Это огромный прогресс!",
    service: "Разговорный английский",
    stars: 5,
  },
  {
    name: "Светлана М.",
    age: "41 год",
    avatar: "С",
    color: "#ec4899",
    text: "Хотела выучить испанский перед переездом. Катя адаптировала программу под мой ритм жизни. Через 4 месяца уже читаю новости по-испански. Рекомендую всем без сомнений!",
    service: "Испанский с нуля",
    stars: 5,
  },
];

export function ReviewsSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="reviews"
      className="py-24"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm mb-4"
            style={{
              background: "#fff0f3",
              color: "var(--primary)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              border: "1.5px solid var(--primary)",
            }}
          >
            💬 Отзывы
          </span>
          <h2
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              color: "var(--foreground)",
            }}
          >
            Что говорят мои ученики
          </h2>
          <p
            className="mt-3"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: "var(--muted-foreground)",
            }}
          >
            Реальные истории реальных людей
          </p>
        </div>

        {/* Featured review */}
        <div
          className="rounded-3xl p-8 mb-8 transition-all duration-300"
          style={{
            background: `linear-gradient(135deg, ${reviews[active].color}10, ${reviews[active].color}20)`,
            border: `2px solid ${reviews[active].color}30`,
          }}
        >
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center text-white text-xl"
              style={{
                fontFamily: "'Nunito', sans-serif",
                fontWeight: 900,
                background: reviews[active].color,
              }}
            >
              {reviews[active].avatar}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 800,
                    fontSize: "1.1rem",
                    color: "var(--foreground)",
                  }}
                >
                  {reviews[active].name}
                </span>
                <span
                  className="px-3 py-0.5 rounded-full text-xs"
                  style={{
                    background: `${reviews[active].color}20`,
                    color: reviews[active].color,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {reviews[active].service}
                </span>
              </div>
              <div className="flex gap-0.5 mt-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
              <p
                className="text-lg leading-relaxed"
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  color: "var(--foreground)",
                  fontStyle: "italic",
                }}
              >
                «{reviews[active].text}»
              </p>
            </div>
          </div>
        </div>

        {/* Review selector avatars */}
        <div className="flex flex-wrap gap-3 justify-center">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              onClick={() => setActive(i)}
              className="flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 hover:scale-105"
              style={{
                background: active === i ? r.color : "white",
                color: active === i ? "white" : "var(--foreground)",
                border: `2px solid ${active === i ? r.color : "var(--border)"}`,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.85rem",
                boxShadow: active === i ? `0 4px 14px ${r.color}40` : "none",
              }}
            >
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                style={{
                  background: active === i ? "rgba(255,255,255,0.3)" : r.color,
                  color: "white",
                  fontWeight: 900,
                }}
              >
                {r.avatar}
              </span>
              {r.name.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* CTA */}
        <div
          className="mt-16 rounded-3xl p-10 text-center"
          style={{
            background: "linear-gradient(135deg, var(--primary), var(--accent))",
          }}
        >
          <h3
            className="mb-3"
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
              color: "white",
            }}
          >
            Готов стать следующим? 🚀
          </h3>
          <p
            className="mb-6"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              color: "rgba(255,255,255,0.85)",
              fontSize: "1.05rem",
            }}
          >
            Запишись на пробный урок — и уже на первом занятии ты начнёшь говорить!
          </p>
          <a
            href="https://t.me/your_telegram"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 rounded-full transition-all duration-200 hover:scale-105 hover:shadow-xl"
            style={{
              background: "white",
              color: "var(--primary)",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: "1.05rem",
            }}
          >
            Написать в Telegram ✉️
          </a>
        </div>
      </div>
    </section>
  );
}
