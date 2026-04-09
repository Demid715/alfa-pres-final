"use client";

export default function SlideEntryPoint() {
  return (
    <section className="slide alfa-light-section">
      <div className="shape-sphere shape-sphere-red w-16 h-16 top-16 left-16 float opacity-30" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">Точки входа</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-12">
          Двухконтурная
          <br />
          <span className="text-[#EF3124]">модель входа</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Internal */}
          <div className="animate-in space-y-4">
            <div className="text-xs font-bold text-[#EF3124] tracking-wider mb-2">ВНУТРЕННИЙ КОНТУР</div>
            <p className="text-sm text-[#6B7280] mb-4">Для текущих клиентов Альфа-Бизнес</p>

            {/* Priority trigger */}
            <div className="alfa-card p-5 border-l-4 border-[#EF3124]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#EF3124] flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A1A1A]">Proactive Trigger</div>
                  <div className="text-[10px] text-[#EF3124] font-bold">ПРИОРИТЕТ / CTR 15-25%</div>
                </div>
              </div>
              <p className="text-xs text-[#6B7280]">
                Всплывающий баннер прямо в форме заявления при выборе «Свой текст»
              </p>
            </div>

            <div className="alfa-card p-5">
              <div className="flex items-center gap-2 mb-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                </svg>
                <div className="text-sm font-semibold text-[#1A1A1A]">Нейропомощник</div>
              </div>
              <p className="text-[10px] text-[#6B7280]">Ссылка из чат-бота (3 клика до анализа)</p>
            </div>

            <div className="alfa-card p-5">
              <div className="flex items-center gap-2 mb-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round">
                  <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                </svg>
                <div className="text-sm font-semibold text-[#1A1A1A]">Раздел гарантий</div>
              </div>
              <p className="text-[10px] text-[#6B7280]">Кнопка «Проверить текст» в разделе гарантий</p>
            </div>
          </div>

          {/* External */}
          <div className="animate-in space-y-4">
            <div className="text-xs font-bold text-[#6B7280] tracking-wider mb-2">ВНЕШНИЙ КОНТУР</div>
            <p className="text-sm text-[#6B7280] mb-4">Для новых клиентов (лидогенерация)</p>

            <div className="alfa-card p-5 border-l-4 border-[#22C55E]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[#22C55E] flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A1A1A]">Лид-магнит (лендинг)</div>
                  <div className="text-[10px] text-[#22C55E] font-bold">БЕСПЛАТНЫЙ АНАЛИЗ</div>
                </div>
              </div>
              <p className="text-xs text-[#6B7280]">
                Отдельный промо-сайт с урезанным бесплатным анализом. Для полного отчёта — «Откройте счёт в Альфе»
              </p>
            </div>

            {/* Mockup hint */}
            <div className="rounded-3xl bg-[#F9FAFB] border border-[#E5E7EB] p-6">
              <div className="text-[#6B7280] text-xs font-bold tracking-wider mb-3">МЕХАНИКА</div>
              <div className="space-y-2 text-left">
                {[
                  "Клиент заходит в форму заявления",
                  "Выбирает «Свой текст» бенефициара",
                  "Система показывает overlay-баннер",
                  "«Проверить на риски? 20 сек»",
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-[#4B5563]">
                    <div className="w-6 h-6 rounded-full bg-[#EF3124] flex items-center justify-center text-[10px] text-white font-bold shrink-0">
                      {i + 1}
                    </div>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <span className="slide-num">07 / 16</span>
    </section>
  );
}
