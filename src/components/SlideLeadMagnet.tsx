"use client";

export default function SlideLeadMagnet() {
  return (
    <section className="slide alfa-light-section">
      <div className="shape-sphere shape-sphere-red w-24 h-24 -top-6 right-32 float opacity-30" />
      <div className="shape-pill w-10 h-32 bottom-12 left-16 float-reverse opacity-15" style={{ transform: "rotate(15deg)" }} />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">Лид-магнит</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-10">
          Ценность с первого касания
          <br />
          <span className="text-[#EF3124]">для новых клиентов</span>
        </h2>

        <div className="animate-in grid md:grid-cols-2 gap-8 items-center">
          {/* Landing mockup */}
          <div className="rounded-3xl bg-white shadow-2xl overflow-hidden border border-[#F0F0F0]">
            {/* Browser bar */}
            <div className="bg-[#F5F5F5] px-4 py-2 flex items-center gap-2 border-b border-[#E5E7EB]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>
              <div className="flex-1 mx-4 h-5 rounded bg-white border border-[#E5E7EB] flex items-center px-2">
                <span className="text-[8px] text-[#9CA3AF]">alfa-guarantee.ru</span>
              </div>
            </div>

            {/* Landing content */}
            <div className="p-6">
              {/* Hero */}
              <div className="bg-[#EF3124] rounded-2xl p-6 mb-4 text-white relative overflow-hidden">
                <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/10" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded bg-white flex items-center justify-center">
                      <span className="text-[#EF3124] text-xs font-black">A</span>
                    </div>
                    <span className="text-[9px] font-medium text-white/70">Альфа-Банк</span>
                  </div>
                  <div className="text-lg font-black leading-tight mb-2">
                    Проверьте гарантию
                    <br />на скрытые риски
                  </div>
                  <div className="text-[10px] text-white/70 mb-3">
                    ИИ-анализ за 30 секунд.
                  </div>
                  <button className="px-4 py-1.5 rounded-lg bg-white text-[#EF3124] text-[10px] font-bold">
                    Начать проверку
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {[
                  { title: "30 сек", sub: "вместо 3-5 дней" },
                  { title: "50+", sub: "параметров" },
                  { title: "Сразу", sub: "видна ценность" },
                ].map((f, i) => (
                  <div key={i} className="text-center p-2 rounded-xl bg-[#F5F5F5]">
                    <div className="text-sm font-black text-[#EF3124]">{f.title}</div>
                    <div className="text-[8px] text-[#9CA3AF]">{f.sub}</div>
                  </div>
                ))}
              </div>

              {/* Upload area */}
              <div className="border-2 border-dashed border-[#EF3124]/20 rounded-xl p-4 text-center bg-[#FEF2F2]/30">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2" className="mx-auto mb-1 opacity-40">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/>
                </svg>
                <div className="text-[10px] font-semibold text-[#1A1A1A]">Загрузите текст гарантии</div>
                <div className="text-[8px] text-[#9CA3AF]">.docx, .pdf, или вставьте текст</div>
              </div>

              {/* Lock-wall hint */}
              <div className="mt-3 p-2 rounded-xl bg-[#F5F5F5] flex items-center gap-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                <span className="text-[8px] text-[#9CA3AF]">Полный отчёт — для клиентов Альфа-Банка</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-5">
            <div className="animate-in alfa-card p-6">
              <div className="text-xs font-bold text-[#EF3124] tracking-wider mb-3">МЕХАНИКА</div>
              <div className="space-y-3">
                {[
                  { step: "1", text: "Клиент заходит на лендинг (SEO, контекст, соцсети)" },
                  { step: "2", text: "Загружает текст гарантии" },
                  { step: "3", text: "Получает урезанный анализ (2-3 риска из 8)" },
                  { step: "4", text: "Для полного отчёта: «Откройте счёт в Альфе»" },
                  { step: "5", text: "Конверсия x3 vs холодный трафик" },
                ].map((s, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#EF3124] flex items-center justify-center text-[10px] text-white font-bold shrink-0">
                      {s.step}
                    </div>
                    <span className="text-sm text-[#4B5563]">{s.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-in alfa-card p-5 border-l-4 border-[#22C55E]">
              <div className="text-xs font-bold text-[#22C55E] tracking-wider mb-1">РЕЗУЛЬТАТ</div>
              <div className="text-sm font-semibold text-[#1A1A1A]">
                Клиент видит ценность сразу — конверсия в заявку x3 выше холодного трафика
              </div>
            </div>
          </div>
        </div>
      </div>

      <span className="slide-num">15 / 16</span>
    </section>
  );
}
