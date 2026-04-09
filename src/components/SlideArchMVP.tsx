"use client";

const trlData = [
  { component: "Внутренний ИИ-сервис", trl: "7-8", status: "6 мес в продуктиве для сотрудников", color: "#22C55E" },
  { component: "Клиентская адаптация UI", trl: "4-5", status: "Концепция валидирована, нужна разработка", color: "#F59E0B" },
  { component: "Файловая система", trl: "3", status: "Отсутствует в Нейропомощнике, синхр. разработка", color: "#EF3124" },
  { component: "RAG-слой с паттернами", trl: "3-4", status: "Паттерны известны, нужна формализация", color: "#F59E0B" },
  { component: "Риск-скоринг (₽)", trl: "3", status: "Концепция, калибровка с юристами", color: "#EF3124" },
  { component: "Лид-магнит", trl: "4", status: "Аналоги есть, нужен дизайн и промпт", color: "#F59E0B" },
];

export default function SlideArchMVP() {
  return (
    <section className="slide alfa-red-section">
      <div className="shape-sphere shape-sphere-white w-24 h-24 top-12 -right-6 float opacity-20" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-white/70">Архитектура MVP</span>
        </div>

        <h2 className="animate-in text-huge text-white mt-4 mb-8">
          Синхронная разработка
          <br />
          <span className="text-white/70">и зрелость по TRL</span>
        </h2>

        {/* Architecture: 2 teams — white cards */}
        <div className="animate-in grid md:grid-cols-[5fr_1fr_5fr] gap-3 items-stretch mb-6">
          {/* Team 1 */}
          <div className="rounded-2xl bg-white p-5 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#EF3124] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/>
                </svg>
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#6B7280]">КОМАНДА 1 — ЯДРО</div>
                <div className="text-sm font-bold text-[#1A1A1A]">Анализ текста через LLM</div>
              </div>
            </div>
            <p className="text-sm text-[#4B5563] mb-3">
              ИИ-сервис работает 6 мес в продуктиве. Адаптируем под клиентский чат.
            </p>
            <div className="inline-flex px-3 py-1.5 rounded-full bg-[#22C55E]/15 text-xs font-bold text-[#22C55E]">
              TRL 7-8
            </div>
          </div>

          {/* Arrow */}
          <div className="flex flex-col items-center justify-center gap-1">
            <svg width="40" height="80" viewBox="0 0 40 80" fill="none">
              <path d="M5 10 L20 40 L5 70" stroke="white" strokeWidth="2" strokeOpacity="0.5" fill="none"/>
              <path d="M35 10 L20 40 L35 70" stroke="white" strokeWidth="2" strokeOpacity="0.5" fill="none"/>
              <circle cx="20" cy="40" r="5" fill="white" fillOpacity="0.7"/>
            </svg>
            <div className="text-[9px] text-white/60 font-bold">СЛИЯНИЕ</div>
          </div>

          {/* Team 2 */}
          <div className="rounded-2xl bg-white p-5 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-[#F59E0B] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#6B7280]">КОМАНДА 2 — СИНХРОННО</div>
                <div className="text-sm font-bold text-[#1A1A1A]">Модуль загрузки файлов</div>
              </div>
            </div>
            <p className="text-sm text-[#4B5563] mb-3">
              Файловая система отсутствует. Доп. команда + ClamAV в Sandbox.
            </p>
            <div className="inline-flex px-3 py-1.5 rounded-full bg-[#F59E0B]/15 text-xs font-bold text-[#F59E0B]">
              Синхронная разработка
            </div>
          </div>
        </div>

        {/* TRL Table — white background */}
        <div className="animate-in rounded-2xl bg-white shadow-lg overflow-hidden">
          <div className="grid grid-cols-[2.5fr_0.8fr_3fr] bg-[#F9FAFB] border-b border-[#E5E7EB] px-5 py-2.5">
            <div className="text-xs font-bold text-[#6B7280]">КОМПОНЕНТ</div>
            <div className="text-xs font-bold text-[#6B7280] text-center">TRL</div>
            <div className="text-xs font-bold text-[#6B7280]">СТАТУС</div>
          </div>
          {trlData.map((row, i) => (
            <div key={i} className={`grid grid-cols-[2.5fr_0.8fr_3fr] px-5 py-3 items-center ${i < trlData.length - 1 ? "border-b border-[#F0F0F0]" : ""}`}>
              <div className="text-sm text-[#1A1A1A] font-medium">{row.component}</div>
              <div className="text-center">
                <span
                  className="inline-flex px-2.5 py-1 rounded-lg text-xs font-black text-white"
                  style={{ backgroundColor: row.color }}
                >
                  {row.trl}
                </span>
              </div>
              <div className="text-sm text-[#6B7280]">{row.status}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
