"use client";

import { } from "react";

const hypotheses = [
  {
    id: "H1",
    tag: "VALUE",
    title: "Клиенты будут использовать ИИ-анализ",
    metric: "Activation Rate",
    target: "\u2265 15%",
    build: "MVP с анализом текста + Demo-First",
    measure: "% клиентов, запустивших анализ от увидевших триггер",
    learn: {
      go: "\u2265 15% \u2192 расширять триггеры на другие точки входа",
      iterate: "10-15% \u2192 A/B тесты триггера и Demo-First",
      stop: "< 10% \u2192 pivot к другому сегменту",
    },
  },
  {
    id: "H2",
    tag: "GROWTH",
    title: "ИИ повышает конверсию в заявку",
    metric: "Analysis-to-Application",
    target: "\u2265 10%",
    build: "CTA после отчёта + предзаполнение заявки",
    measure: "% завершённых заявок от завершённых анализов",
    learn: {
      go: "\u2265 10% \u2192 улучшить отчёт + CTA через A/B тесты",
      iterate: "5-10% \u2192 доработать визуализацию рисков",
      stop: "< 8% \u2192 пересмотреть ценностное предложение",
    },
  },
  {
    id: "H3",
    tag: "REVENUE",
    title: "Риск-скоринг в \u20BD повышает конверсию",
    metric: "B > A на \u2265 20%",
    target: "A/B тест",
    build: "Вариант A (без сумм) vs B (с суммами потерь)",
    measure: "% конверсии в CTA: вариант B vs A",
    learn: {
      go: "B > A на \u2265 20% \u2192 суммы в дефолте",
      iterate: "B > A на 5-20% \u2192 доработать визуализацию",
      stop: "B \u2264 A \u2192 убрать суммы, упростить отчёт",
    },
  },
];

export const BML_STEPS = hypotheses.length;

export default function SlideBML({ activeStep = 0 }: { activeStep?: number }) {
  const h = hypotheses[activeStep];

  return (
    <section className="slide alfa-light-section">
      <div className="shape-sphere shape-sphere-red w-14 h-14 top-16 right-20 float opacity-25" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">Build-Measure-Learn</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-10">
          Управление через
          <br />
          <span className="text-[#EF3124]">гипотезы</span>
        </h2>

        {/* Tabs */}
        <div className="animate-in flex gap-2 mb-8">
          {hypotheses.map((hyp, i) => (
            <div
              key={i}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                i === activeStep
                  ? "bg-[#EF3124] text-white shadow-lg"
                  : "bg-white text-[#6B7280]"
              }`}
            >
              {hyp.id}: {hyp.tag}
            </div>
          ))}
        </div>

        {/* Active hypothesis */}
        <div className="animate-in">
          <div className="alfa-card p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs font-bold text-[#EF3124] tracking-wider mb-1">{h.id} / {h.tag}</div>
                <div className="text-lg font-black text-[#1A1A1A]">{h.title}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-[#6B7280]">{h.metric}</div>
                <div className="text-2xl font-black text-[#EF3124]">{h.target}</div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {/* BUILD */}
              <div className="p-4 rounded-2xl bg-[#F5F5F5]">
                <div className="flex items-center gap-2 mb-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2.5"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>
                  <span className="text-xs font-bold text-[#EF3124]">BUILD</span>
                </div>
                <p className="text-sm text-[#4B5563]">{h.build}</p>
              </div>

              {/* MEASURE */}
              <div className="p-4 rounded-2xl bg-[#F5F5F5]">
                <div className="flex items-center gap-2 mb-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.5"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>
                  <span className="text-xs font-bold text-[#F59E0B]">MEASURE</span>
                </div>
                <p className="text-sm text-[#4B5563]">{h.measure}</p>
              </div>

              {/* LEARN */}
              <div className="p-4 rounded-2xl bg-[#F5F5F5]">
                <div className="flex items-center gap-2 mb-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2.5"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>
                  <span className="text-xs font-bold text-[#22C55E]">LEARN</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#22C55E]" />
                    <span className="text-[#4B5563]">{h.learn.go}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    <span className="text-[#4B5563]">{h.learn.iterate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#DC2626]" />
                    <span className="text-[#4B5563]">{h.learn.stop}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <span className="slide-num">13 / 16</span>
    </section>
  );
}
