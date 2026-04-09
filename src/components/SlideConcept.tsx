"use client";

export default function SlideConcept() {
  return (
    <section className="slide alfa-red-section">
      <div className="shape-sphere shape-sphere-white w-28 h-28 -top-8 right-24 float opacity-25" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-white/70">Продуктовая концепция</span>
        </div>

        <h2 className="animate-in text-huge text-white mt-4 mb-14">
          Анализ.
          <br />
          Осознание.
          <br />
          <span className="text-white/70">Действие.</span>
        </h2>

        {/* 3 steps — white cards with dark text for readability */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {[
            {
              step: "01",
              title: "АНАЛИЗ",
              desc: "Клиент предоставляет текст — ИИ находит рисковые формулировки",
              example: "Вставил текст от партнёра, получил анализ рисков",
            },
            {
              step: "02",
              title: "ОСОЗНАНИЕ",
              desc: "Каждый риск = конкретная сумма потерь в рублях",
              example: "КРАСНЫЙ: Безусловность = потери до 15 млн руб.",
            },
            {
              step: "03",
              title: "ДЕЙСТВИЕ",
              desc: "«Хотите безопасный текст? Оформите по шаблону Альфы» — заявка",
              example: "Нажал CTA — форма заявки предзаполнена",
            },
          ].map((s, i) => (
            <div key={i} className="animate-in rounded-3xl bg-white p-7 shadow-lg">
              <div className="text-3xl font-black text-[#EF3124]/20 mb-3">{s.step}</div>
              <div className="text-xl font-black text-[#1A1A1A] mb-3">{s.title}</div>
              <p className="text-[15px] text-[#4B5563] mb-5 leading-relaxed">{s.desc}</p>
              <div className="text-sm text-[#6B7280] bg-[#F5F5F5] rounded-xl p-4 font-medium leading-relaxed">
                {s.example}
              </div>
            </div>
          ))}
        </div>

        {/* Output artifacts — white cards */}
        <div className="animate-in grid grid-cols-3 gap-4">
          {[
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>
                </svg>
              ),
              title: "Саммари",
              desc: "Кол-во рисков + общая сумма потерь",
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2" strokeLinecap="round">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/>
                </svg>
              ),
              title: "Размеченный документ",
              desc: "Красный / жёлтый / зелёный маркеры",
            },
            {
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/>
                </svg>
              ),
              title: "Шаблон письма",
              desc: "Готовый инструмент для переговоров",
            },
          ].map((a, i) => (
            <div key={i} className="rounded-2xl bg-white/95 p-5 text-center shadow-md">
              <div className="flex justify-center mb-3">{a.icon}</div>
              <div className="text-base font-bold text-[#1A1A1A] mb-1">{a.title}</div>
              <div className="text-sm text-[#6B7280]">{a.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
