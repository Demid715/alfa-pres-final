"use client";

const utps = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    title: "Анализ за минуты, а не дни",
    desc: "Загрузите текст — получите цветовую карту рисков за 30-60 секунд вместо 3-5 дней ожидания юриста",
    metric: "30 сек",
    metricLabel: "vs 3-5 дней",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
        <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
      </svg>
    ),
    title: "Ноль пропущенных рисков",
    desc: "ИИ проверяет 50+ параметров в 8 категориях рисков. Каждый риск — с объяснением и ссылкой на норму ГК РФ",
    metric: "50+",
    metricLabel: "параметров",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    title: "От анализа к заявке в 3 клика",
    desc: "Не просто отчёт: увидел риски, получил рекомендации, подал заявку на гарантию с корректным текстом",
    metric: "3",
    metricLabel: "клика до заявки",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
      </svg>
    ),
    title: "Клиент видит ценность сразу",
    desc: "Каждый анализ бесплатный. Клиент видит ценность сразу — конверсия в заявку x3 выше холодного трафика",
    metric: "x3",
    metricLabel: "конверсия",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: "В точке принятия решения",
    desc: "Появляется когда клиент выбирает «свой текст» в форме — проактивный триггер в момент боли",
    metric: "15-25%",
    metricLabel: "CTR триггера",
  },
];

export default function SlideValueProp() {
  return (
    <section className="slide alfa-white-section">
      {/* Decorative */}
      <div className="shape-sphere shape-sphere-red w-16 h-16 top-20 left-12 float opacity-30" />
      <div className="shape-pill w-8 h-24 bottom-20 right-24 float-reverse opacity-20" style={{ transform: "rotate(-20deg)" }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">Value Proposition</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-12">
          ИИ-ассистент анализа
          <br />
          <span className="text-[#EF3124]">банковских гарантий</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {utps.map((u, i) => (
            <div
              key={i}
              className={`animate-in alfa-card p-6 flex flex-col ${i >= 3 ? "md:col-span-1" : ""}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FEF2F2] flex items-center justify-center">
                  {u.icon}
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-[#EF3124]">{u.metric}</div>
                  <div className="text-[10px] text-[#9CA3AF] font-medium">{u.metricLabel}</div>
                </div>
              </div>
              <h3 className="text-sm font-bold mb-2 text-[#1A1A1A]">{u.title}</h3>
              <p className="text-xs text-[#6B7280] leading-relaxed flex-1">{u.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <span className="slide-num">04 / 16</span>
    </section>
  );
}
