"use client";

export const TRAIN_VALUE_STEPS = 2;

const utps = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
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
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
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
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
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
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
      </svg>
    ),
    title: "Каждый анализ — бесплатно",
    desc: "Клиент видит ценность сразу — конверсия в заявку х3 выше холодного трафика",
    metric: "x3",
    metricLabel: "конверсия",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5" strokeLinecap="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: "В точке принятия решения",
    desc: "Появляется когда клиент выбирает «свой текст» в форме — проактивный триггер в момент боли",
    metric: "15-25%",
    metricLabel: "CTR триггера",
  },
];

export default function SlideTrainValue({ activeStep = 0 }: { activeStep?: number }) {
  const expanded = activeStep >= 1;

  return (
    <section className="slide alfa-white-section overflow-hidden">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 h-full flex items-center">

        {/* === Full train view (step 0) === */}
        <div
          className="absolute inset-0 flex items-center px-8 transition-all duration-700 ease-out"
          style={{
            opacity: expanded ? 0 : 1,
            transform: expanded ? "translateX(-80px)" : "translateX(0)",
            pointerEvents: expanded ? "none" : "auto",
          }}
        >
          <div className="w-full max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <div>
              <img
                src="/poezd.png"
                alt="Скорый поезд"
                className="w-full rounded-3xl shadow-2xl object-cover max-h-[500px]"
              />
            </div>
            <div>
              <div>
                <span className="text-label text-[#22C55E]">Метафора / Стало</span>
              </div>
              <h2 className="text-giant text-[#1A1A1A] mt-4 mb-6">
                Наше<br />решение —<br />
                <span className="text-[#EF3124]">скорый поезд.</span>
              </h2>
              <div className="space-y-3 text-base text-[#4B5563]">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#22C55E] shrink-0" />
                  <span>ИИ-анализ за <b className="text-[#EF3124]">20-60 секунд</b></span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#22C55E] shrink-0" />
                  <span>Карта рисков <b className="text-[#1A1A1A]">с суммами потерь</b></span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#22C55E] shrink-0" />
                  <span>От анализа к заявке — <b className="text-[#EF3124]">3 клика</b></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* === Combined view (step 1) === */}
        <div
          className="absolute inset-0 flex items-center px-8 transition-all duration-700 ease-out"
          style={{
            opacity: expanded ? 1 : 0,
            transform: expanded ? "translateX(0)" : "translateX(80px)",
            pointerEvents: expanded ? "auto" : "none",
          }}
        >
          <div className="w-full max-w-7xl mx-auto grid md:grid-cols-[28%_1fr] gap-6 items-start">
            {/* Left: Train compact */}
            <div>
              <div className="mb-3">
                <span className="text-label text-[#22C55E]">Метафора / Стало</span>
              </div>
              <h2 className="text-2xl font-black text-[#1A1A1A] mb-3">
                Наше решение — <span className="text-[#EF3124]">скорый поезд.</span>
              </h2>
              <img
                src="/poezd.png"
                alt="Скорый поезд"
                className="w-full rounded-2xl shadow-lg object-cover mb-4"
                style={{ maxHeight: "28vh" }}
              />
              <div className="space-y-2 text-sm text-[#4B5563]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E] shrink-0" />
                  <span>ИИ-анализ за <b className="text-[#EF3124]">20-60 секунд</b></span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E] shrink-0" />
                  <span>Карта рисков <b className="text-[#1A1A1A]">с суммами потерь</b></span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#22C55E] shrink-0" />
                  <span>От анализа к заявке — <b className="text-[#EF3124]">3 клика</b></span>
                </div>
              </div>
            </div>

            {/* Right: Value Proposition */}
            <div>
              <div className="mb-2">
                <span className="text-label text-[#EF3124]">Value Proposition</span>
              </div>
              <h2 className="text-2xl font-black text-[#1A1A1A] mb-5">
                ИИ-ассистент анализа <span className="text-[#EF3124]">банковских гарантий</span>
              </h2>

              <div className="grid grid-cols-3 gap-3 mb-3">
                {utps.slice(0, 3).map((u, i) => (
                  <div key={i} className="alfa-card p-4 flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] flex items-center justify-center">
                        {u.icon}
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-black text-[#EF3124]">{u.metric}</div>
                        <div className="text-[9px] text-[#9CA3AF] font-medium">{u.metricLabel}</div>
                      </div>
                    </div>
                    <h3 className="text-xs font-bold mb-1 text-[#1A1A1A]">{u.title}</h3>
                    <p className="text-[10px] text-[#6B7280] leading-relaxed flex-1">{u.desc}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {utps.slice(3).map((u, i) => (
                  <div key={i} className="alfa-card p-4 flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[#FEF2F2] flex items-center justify-center">
                        {u.icon}
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-black text-[#EF3124]">{u.metric}</div>
                        <div className="text-[9px] text-[#9CA3AF] font-medium">{u.metricLabel}</div>
                      </div>
                    </div>
                    <h3 className="text-xs font-bold mb-1 text-[#1A1A1A]">{u.title}</h3>
                    <p className="text-[10px] text-[#6B7280] leading-relaxed flex-1">{u.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
