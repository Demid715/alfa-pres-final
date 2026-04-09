"use client";

const metrics = [
  {
    name: "Completion Rate",
    desc: "Доля завершённых анализов",
    go: "≥ 70%",
    iterate: "50–70%",
    stop: "< 50%",
  },
  {
    name: "CSAT",
    desc: "Удовлетворённость пользователей",
    go: "≥ 4.3",
    iterate: "3.5–4.3",
    stop: "< 3.5",
  },
  {
    name: "AI Error Rate",
    desc: "Доля ошибок ИИ-анализа",
    go: "< 5%",
    iterate: "5–15%",
    stop: "> 15%",
  },
  {
    name: "Analyses / мес",
    desc: "Кол-во анализов (пилот 100 чел.)",
    go: "≥ 50",
    iterate: "20–50",
    stop: "< 20",
  },
  {
    name: "NPS",
    desc: "Net Promoter Score",
    go: "≥ 50",
    iterate: "30–50",
    stop: "< 30",
  },
];

const goConditions = [
  "Completion Rate ≥ 70% И CSAT ≥ 4.3",
  "AI Error Rate < 5%",
  "≥ 50 анализов за первый месяц пилота",
];

const risks = [
  { risk: "ИИ пропускает критический риск", prob: "Средняя", mitigation: "Дисклеймер + юрист калибрует 1-1.5 года" },
  { risk: "Утечка данных", prob: "Низкая", mitigation: "On-premise, sandbox, audit trail" },
  { risk: "Низкая конверсия → заявка", prob: "Средняя", mitigation: "A/B тест CTA + риск-скоринг в ₽" },
  { risk: "Вирус/malware в файлах", prob: "Низкая", mitigation: "Sandbox + ClamAV + whitelist форматов" },
  { risk: "Клиенты не доверяют ИИ", prob: "Средняя", mitigation: "Explainability + confidence score" },
];

const compliance = [
  { item: "ГК РФ ст. 368-379", status: true },
  { item: "152-ФЗ (ПДн)", status: true },
  { item: "Банковская тайна", status: true },
  { item: "Принципы ЦБ к ИИ", status: true },
  { item: "Sandbox-изоляция файлов", status: true },
];

export default function SlideStopGo() {
  return (
    <section className="slide alfa-white-section">
      <div className="shape-sphere shape-sphere-red w-12 h-12 bottom-16 right-16 float opacity-20" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">Критерии решения</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-6">
          Stop /
          <span className="text-[#EF3124]"> Go</span>
          <span className="text-[#6B7280] text-2xl font-bold ml-4">+ Риски</span>
        </h2>

        <div className="animate-in grid md:grid-cols-[1.1fr_0.9fr] gap-5 items-start">
          {/* Left: Stop/Go metrics */}
          <div>
            {/* Metrics table */}
            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] mb-4">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr] bg-[#F9FAFB] border-b border-[#E5E7EB]">
                <div className="p-2.5 text-[10px] font-bold text-[#6B7280]">МЕТРИКА</div>
                <div className="p-2.5 text-[10px] font-bold text-[#22C55E] text-center">GO</div>
                <div className="p-2.5 text-[10px] font-bold text-[#F59E0B] text-center">ITERATE</div>
                <div className="p-2.5 text-[10px] font-bold text-[#DC2626] text-center">STOP</div>
              </div>
              {metrics.map((m, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-[2fr_1fr_1fr_1fr] ${i < metrics.length - 1 ? "border-b border-[#F0F0F0]" : ""}`}
                >
                  <div className="p-2.5">
                    <div className="text-xs font-bold text-[#1A1A1A]">{m.name}</div>
                    <div className="text-[8px] text-[#9CA3AF]">{m.desc}</div>
                  </div>
                  <div className="p-2.5 flex items-center justify-center">
                    <span className="px-2 py-0.5 rounded-lg bg-[#F0FDF4] text-[10px] font-bold text-[#22C55E]">{m.go}</span>
                  </div>
                  <div className="p-2.5 flex items-center justify-center">
                    <span className="px-2 py-0.5 rounded-lg bg-[#FFFBEB] text-[10px] font-bold text-[#F59E0B]">{m.iterate}</span>
                  </div>
                  <div className="p-2.5 flex items-center justify-center">
                    <span className="px-2 py-0.5 rounded-lg bg-[#FEF2F2] text-[10px] font-bold text-[#DC2626]">{m.stop}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* GO conditions */}
            <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#22C55E]/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-[#22C55E] flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <div className="text-xs font-black text-[#22C55E]">GO — все три условия</div>
              </div>
              <div className="space-y-1.5">
                {goConditions.map((c, i) => (
                  <div key={i} className="flex items-center gap-2 text-[10px] text-[#1A1A1A]">
                    <span className="w-4 h-4 rounded-full bg-[#22C55E]/20 flex items-center justify-center text-[8px] font-black text-[#22C55E] shrink-0">
                      {i + 1}
                    </span>
                    <span className="font-medium">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Risks & Compliance */}
          <div>
            {/* Compliance */}
            <div className="rounded-2xl border border-[#E5E7EB] overflow-hidden mb-4">
              <div className="bg-[#F9FAFB] border-b border-[#E5E7EB] px-3 py-2">
                <div className="text-[10px] font-bold text-[#6B7280]">РЕГУЛЯТОРИКА</div>
              </div>
              <div className="p-3 space-y-1.5">
                {compliance.map((c, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-[#F0FDF4] flex items-center justify-center shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                    </div>
                    <span className="text-[10px] font-medium text-[#1A1A1A]">{c.item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Risks */}
            <div className="rounded-2xl border border-[#E5E7EB] overflow-hidden">
              <div className="bg-[#FEF2F2] border-b border-[#E5E7EB] px-3 py-2">
                <div className="text-[10px] font-bold text-[#DC2626]">ТОП-5 РИСКОВ И МИТИГАЦИЯ</div>
              </div>
              <div className="divide-y divide-[#F0F0F0]">
                {risks.map((r, i) => (
                  <div key={i} className="px-3 py-2">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-[10px] font-bold text-[#1A1A1A]">{r.risk}</span>
                      <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                        r.prob === "Низкая" ? "bg-[#F0FDF4] text-[#22C55E]" : "bg-[#FFFBEB] text-[#F59E0B]"
                      }`}>{r.prob}</span>
                    </div>
                    <div className="text-[9px] text-[#6B7280]">{r.mitigation}</div>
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
