"use client";

export default function SlideFinale() {
  return (
    <section className="slide alfa-red-section">
      <div className="shape-sphere shape-sphere-white w-36 h-36 -top-12 -right-12 float opacity-15" />

      <div className="absolute -right-16 -bottom-16 text-[30rem] font-black text-white/[0.04] leading-none select-none pointer-events-none">
        A
      </div>

      <div className="relative z-10 text-center px-8 max-w-5xl mx-auto">
        <div className="animate-in mb-6">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/20 text-sm font-medium tracking-wide backdrop-blur-sm text-white">
            Итог
          </div>
        </div>

        <h2 className="animate-in text-giant text-white mb-10">
          От проблемы
          <br />
          к <span className="text-white/70">решению</span>
        </h2>

        {/* Key metrics */}
        <div className="animate-in grid grid-cols-4 gap-4 mb-8">
          {[
            { value: "20 сек", label: "vs 3-5 дней", sub: "скорость анализа" },
            { value: "0 \u20BD", label: "vs 50-150k", sub: "стоимость для клиента" },
            { value: "\u22653", label: "заявки/мес", sub: "NSM target (пилот)" },
            { value: "4-6", label: "мес payback", sub: "окупаемость MVP" },
          ].map((m, i) => (
            <div key={i} className="rounded-2xl bg-white/15 backdrop-blur-sm p-5 border border-white/15">
              <div className="text-2xl font-black text-white mb-1">{m.value}</div>
              <div className="text-sm font-bold text-white/70 mb-0.5">{m.label}</div>
              <div className="text-xs text-white/40">{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Pilot request */}
        <div className="animate-in rounded-2xl bg-white/15 backdrop-blur-sm p-6 border border-white/15 mb-8">
          <div className="text-sm font-bold text-white/60 tracking-wider mb-4">ЗАПРОС НА ПИЛОТ</div>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-base font-bold text-white mb-2">Команда</div>
              <div className="space-y-1.5 text-sm text-white/80">
                <div>2 ML-инженера</div>
                <div>2 Backend-разработчика</div>
                <div>1 Product Manager <span className="text-white/50">→ 2 команда</span></div>
                <div>1 UX-дизайнер</div>
              </div>
            </div>
            <div>
              <div className="text-base font-bold text-white mb-2">Пилот</div>
              <div className="space-y-1.5 text-sm text-white/80">
                <div>100 клиентов в выборке</div>
                <div>Сегмент СБ (без юристов)</div>
                <div>12 недель на MVP</div>
                <div>1 месяц пилотирование</div>
              </div>
            </div>
            <div>
              <div className="text-base font-bold text-white mb-2">Инфраструктура</div>
              <div className="space-y-1.5 text-sm text-white/80">
                <div>Локальная LLM (есть)</div>
                <div>Sandbox для файлов</div>
                <div>ClamAV антивирус</div>
                <div>Интеграция в Нейропомощник</div>
              </div>
            </div>
          </div>
        </div>

        <div className="animate-in">
          <div className="text-lg font-black text-white mb-1">Команда 5 Winners</div>
          <div className="text-base text-white/50">
            Олимпиада «Я Профессионал» / Финал 2026
          </div>
        </div>
      </div>
    </section>
  );
}
