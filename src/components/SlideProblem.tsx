"use client";

export default function SlideProblem() {
  return (
    <section className="slide alfa-light-section">
      {/* Decorative */}
      <div className="shape-sphere shape-sphere-red w-20 h-20 top-16 right-16 float opacity-40" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">Problem Statement</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-14">
          Проблема Банка
          <br />
          <span className="text-[#EF3124]">и Клиента</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Bank problem */}
          <div className="animate-in alfa-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#EF3124] flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>
                </svg>
              </div>
              <div>
                <div className="text-xs font-bold text-[#EF3124] tracking-wider">БАНК</div>
                <div className="text-lg font-black text-[#1A1A1A]">Problem Statement</div>
              </div>
            </div>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Из <span className="font-bold text-[#1A1A1A]">1,9 млн клиентов</span> Альфа-Банка только ~500 в месяц пользуются
              банковскими гарантиями, причём <span className="font-bold text-[#EF3124]">52% подают заявки офлайн</span> в
              отделениях банка. Продукт не продвинут в digital-канале, воронка продаж узкая, а клиенты отдают
              предпочтение конкурентам или отказываются от сделок из-за непонимания рисков.
            </p>
          </div>

          {/* Client problem */}
          <div className="animate-in alfa-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#1A1A1A] flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"/>
                </svg>
              </div>
              <div>
                <div className="text-xs font-bold text-[#6B7280] tracking-wider">КЛИЕНТ</div>
                <div className="text-lg font-black text-[#1A1A1A]">Problem Statement</div>
              </div>
            </div>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Клиенты среднего бизнеса, получающие текст гарантии с индивидуальным текстом бенефициара и{" "}
              <span className="font-bold text-[#1A1A1A]">не имеющие штата юристов</span>, не могут быстро оценить
              риски в формулировках. В результате они либо подписывают «как есть»{" "}
              <span className="font-bold text-[#EF3124]">(риск ~15 млн &#8381;)</span>, либо тратят{" "}
              <span className="font-bold text-[#1A1A1A]">50-150 тыс. &#8381;</span> на внешнего юриста.
            </p>
          </div>
        </div>

        {/* Key metrics bar */}
        <div className="animate-in mt-8 grid grid-cols-3 gap-4">
          {[
            { num: "500", label: "клиентов/мес", sub: "используют гарантии" },
            { num: "52%", label: "офлайн", sub: "подают заявки в отделениях" },
            { num: "15 млн", label: "&#8381; риск", sub: "при подписании «вслепую»" },
          ].map((m, i) => (
            <div key={i} className="text-center p-5 rounded-2xl bg-white/60">
              <div className="text-3xl font-black text-[#EF3124]">{m.num}</div>
              <div className="text-xs font-bold text-[#1A1A1A] mt-1" dangerouslySetInnerHTML={{ __html: m.label }} />
              <div className="text-[10px] text-[#9CA3AF] mt-0.5">{m.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <span className="slide-num">03 / 16</span>
    </section>
  );
}
