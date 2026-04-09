"use client";

// Pyramid order: NSM (narrow, top) → Reach (wide, bottom)
const pyramid = [
  { level: "NSM", name: "Заявки", desc: "Завершённые заявки на БГ", value: "≈3", pct: "60%", width: "28%", highlight: true },
  { level: "L5", name: "App Start", desc: "Перешли в форму заявки", value: "5", pct: "85%", width: "40%" },
  { level: "L4", name: "CTA Click", desc: "Нажали «Оформить заявку»", value: "6", pct: "15%", width: "55%" },
  { level: "L3", name: "Completion", desc: "Завершили анализ текста", value: "40", pct: "70%", width: "70%" },
  { level: "L2", name: "Activation", desc: "Кликнули → открыли анализатор", value: "57", pct: "80%", width: "85%" },
  { level: "L1", name: "Reach", desc: "Увидели баннер / виджет", value: "71", pct: "", width: "100%" },
];

// Details list order: L1 → NSM (top to bottom)
const details = [
  { level: "L1", name: "Reach", desc: "Увидели баннер / виджет", value: "71", pct: "" },
  { level: "L2", name: "Activation", desc: "Кликнули → открыли анализатор", value: "57", pct: "80%" },
  { level: "L3", name: "Completion", desc: "Завершили анализ текста", value: "40", pct: "70%" },
  { level: "L4", name: "CTA Click", desc: "Нажали «Оформить заявку»", value: "6", pct: "15%" },
  { level: "L5", name: "App Start", desc: "Перешли в форму заявки", value: "5", pct: "85%" },
  { level: "NSM", name: "Заявки", desc: "Завершённые заявки на БГ", value: "≈3", pct: "60%", highlight: true },
];

export default function SlideNSM() {
  return (
    <section className="slide alfa-white-section">
      <div className="shape-sphere shape-sphere-red w-14 h-14 top-16 left-16 float opacity-20" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">North Star Metric</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-2">
          Воронка к
          <span className="text-[#EF3124]"> целевой метрике</span>
        </h2>
        <p className="animate-in text-xs text-[#9CA3AF] mb-8">
          Прогноз на пилот: выборка 100 клиентов в рамках разработки MVP
        </p>

        <div className="animate-in grid md:grid-cols-[1fr_1fr] gap-8 items-center">
          {/* Pyramid - NSM (narrow, top) → Reach (wide, bottom) */}
          <div className="flex flex-col items-center gap-1.5">
            {pyramid.map((f, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-4 py-2.5 rounded-xl"
                style={{
                  width: f.width,
                  backgroundColor: f.highlight ? "#EF3124" : `rgba(239, 49, 36, ${0.06 + (5 - i) * 0.04})`,
                  minWidth: "160px",
                }}
              >
                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-black ${f.highlight ? "text-white/70" : "text-[#EF3124]/50"}`}>{f.level}</span>
                  <span className={`text-xs font-bold ${f.highlight ? "text-white" : "text-[#1A1A1A]"}`}>{f.name}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`text-sm font-black ${f.highlight ? "text-white" : "text-[#EF3124]"}`}>{f.value}</span>
                  {f.pct && <span className={`text-[9px] ${f.highlight ? "text-white/60" : "text-[#9CA3AF]"}`}>{f.pct}</span>}
                </div>
              </div>
            ))}
          </div>

          {/* Details list */}
          <div className="space-y-2">
            {details.map((f, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 p-3 rounded-xl ${
                  f.highlight
                    ? "bg-[#EF3124] text-white"
                    : "bg-[#F9FAFB] border border-[#F0F0F0]"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-[9px] font-black shrink-0 ${
                    f.highlight
                      ? "bg-white/20 text-white"
                      : "bg-[#EF3124]/10 text-[#EF3124]"
                  }`}
                >
                  {f.level}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-bold ${f.highlight ? "text-white" : "text-[#1A1A1A]"}`}>
                    {f.name}
                  </div>
                  <div className={`text-[9px] ${f.highlight ? "text-white/70" : "text-[#6B7280]"}`}>
                    {f.desc}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className={`text-sm font-black ${f.highlight ? "text-white" : "text-[#EF3124]"}`}>
                    {f.value}
                  </div>
                  {f.pct && (
                    <div className={`text-[9px] ${f.highlight ? "text-white/60" : "text-[#9CA3AF]"}`}>
                      {f.pct}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Formula */}
            <div className="mt-3 p-3 rounded-xl bg-[#FEF2F2] border border-[#EF3124]/10 text-center">
              <div className="text-[9px] text-[#6B7280] mb-1">ФОРМУЛА (ПИЛОТ 100 КЛИЕНТОВ)</div>
              <div className="text-xs font-mono text-[#1A1A1A]">
                71 &times; 80% &times; 70% &times; 15% &times; 85% &times; 60%
              </div>
              <div className="text-sm font-black text-[#EF3124] mt-1">
                &asymp; 3 заявки / мес
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
