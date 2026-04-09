"use client";

const journey = [
  {
    step: "1",
    stage: "Триггер",
    desc: "Шаблон от партнёра",
    barrier: "Юрист долго/дорого",
    solution: "Proactive-баннер",
    conversion: "100%",
    dropout: "",
  },
  {
    step: "2",
    stage: "Обнаружение",
    desc: "Видит предложение ИИ",
    barrier: "Недоверие к ИИ",
    solution: "Demo-First (пример разметки)",
    conversion: "15-25%",
    dropout: "75-85%",
  },
  {
    step: "3",
    stage: "Загрузка",
    desc: "Отправляет документ",
    barrier: "Страх за конфиденциальность",
    solution: "Sandbox и Антивирус",
    conversion: "60-70%",
    dropout: "30-40%",
  },
  {
    step: "4",
    stage: "Ожидание",
    desc: "20-60 секунд",
    barrier: "Страх зависания",
    solution: "Push-нотификация и прогресс",
    conversion: "90-95%",
    dropout: "5-10%",
  },
  {
    step: "5",
    stage: "Результат",
    desc: "Осознание рисков",
    barrier: "Сложный юр. язык",
    solution: "Риски в рублях (~15 млн ₽)",
    conversion: "85-90%",
    dropout: "10-15%",
  },
  {
    step: "6",
    stage: "Действие",
    desc: "Что дальше?",
    barrier: "Страх конфликта",
    solution: "Шаблон делового письма",
    conversion: "40-50%",
    dropout: "50-60%",
  },
  {
    step: "7",
    stage: "Сделка",
    desc: "Конверсия в заявку",
    barrier: "Потеря контекста",
    solution: "Предзаполненная заявка",
    conversion: "≥10%",
    dropout: "",
  },
];

export default function SlideCJM() {
  return (
    <section className="slide alfa-light-section">
      <div className="shape-sphere shape-sphere-red w-16 h-16 top-16 right-20 float opacity-25" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="animate-in flex items-center justify-between">
          <div>
            <span className="text-label text-[#EF3124]">Customer Journey Map</span>
            <h2 className="text-huge text-[#1A1A1A] mt-3">
              Путь <span className="text-[#EF3124]">без барьеров</span>
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1A1A1A] text-white">
            <span className="text-[10px] font-black">A</span>
            <div>
              <div className="text-xs font-bold">От анализа к заявке</div>
              <div className="text-[9px] text-white/60">за 60 секунд</div>
            </div>
          </div>
        </div>

        {/* Road path */}
        <div className="animate-in mt-8 relative">
          {/* Connecting road line */}
          <div className="absolute top-[42px] left-0 right-0 h-2 rounded-full bg-gradient-to-r from-[#EF3124]/20 via-[#EF3124]/10 to-[#22C55E]/20 hidden lg:block" />

          <div className="grid lg:grid-cols-7 gap-2">
            {journey.map((j, i) => (
              <div key={i} className="relative flex flex-col">
                {/* Step number on road */}
                <div className="flex items-center justify-center mb-5 relative z-10">
                  <div className="w-8 h-8 rounded-full bg-[#EF3124] flex items-center justify-center text-white text-[10px] font-black shadow-md">
                    {j.step}
                  </div>
                </div>

                {/* Stage name */}
                <div className="text-center mb-3">
                  <div className="text-xs font-black text-[#1A1A1A]">{j.stage}</div>
                  <div className="text-[8px] text-[#9CA3AF]">{j.desc}</div>
                  {j.conversion && (
                    <div className={`text-[8px] font-bold mt-0.5 ${i === 0 || i === journey.length - 1 ? "text-[#22C55E]" : "text-[#6B7280]"}`}>
                      {i === 0 ? "Вход" : i === journey.length - 1 ? `итого ${j.conversion}` : `→ ${j.conversion}`}
                    </div>
                  )}
                </div>

                {/* Barrier */}
                <div className="p-2 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/10 mb-1.5 flex-1">
                  <div className="text-[7px] font-bold text-[#DC2626] mb-0.5">БАРЬЕР</div>
                  <div className="text-[9px] text-[#4B5563] leading-tight">{j.barrier}</div>
                </div>

                {/* Solution */}
                <div className="p-2 rounded-lg bg-[#F0FDF4] border border-[#22C55E]/10">
                  <div className="text-[7px] font-bold text-[#22C55E] mb-0.5">РЕШЕНИЕ</div>
                  <div className="text-[9px] text-[#1A1A1A] font-medium leading-tight">{j.solution}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="animate-in mt-6 flex justify-end">
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-[#EF3124] text-white">
            <span className="text-sm font-bold">Оформить безопасную гарантию</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>
      </div>
    </section>
  );
}
