"use client";

export const ROAD_PROBLEM_STEPS = 2;

export default function SlideRoadProblem({ activeStep = 0 }: { activeStep?: number }) {
  const expanded = activeStep >= 1;

  return (
    <section className="slide alfa-white-section overflow-hidden">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 h-full flex items-center">

        {/* === Full road view (step 0) === */}
        <div
          className="absolute inset-0 flex items-center px-8 transition-all duration-700 ease-out"
          style={{
            opacity: expanded ? 0 : 1,
            transform: expanded ? "translateY(-60px)" : "translateY(0)",
            pointerEvents: expanded ? "none" : "auto",
          }}
        >
          <div className="w-full max-w-7xl mx-auto grid md:grid-cols-[30%_1fr] gap-12 items-center">
            <div className="overflow-hidden">
              <div>
                <span className="text-label text-[#EF3124]">Метафора / Было</span>
              </div>
              <h2 className="text-huge text-[#1A1A1A] mt-4 mb-6">
                Это<br />
                <span className="text-[#EF3124]">тёмная<br />дорога.</span>
              </h2>
              <div className="space-y-3 text-base text-[#4B5563]">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#DC2626] shrink-0" />
                  <span>Юридические <b className="text-[#1A1A1A]">ямы и кочки</b></span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#DC2626] shrink-0" />
                  <span>Потеря денег: <b className="text-[#EF3124]">~15 млн &#8381;</b></span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-[#DC2626] shrink-0" />
                  <span>Ожидание юриста <b className="text-[#1A1A1A]">3-5 дней</b></span>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/noch-les-doroga.jpg"
                alt="Ухабистая ночная дорога"
                className="w-full rounded-3xl shadow-2xl object-cover"
                style={{ maxHeight: "75vh" }}
              />
            </div>
          </div>
        </div>

        {/* === Combined view (step 1) === */}
        <div
          className="absolute inset-0 flex items-center px-8 transition-all duration-700 ease-out"
          style={{
            opacity: expanded ? 1 : 0,
            transform: expanded ? "translateY(0)" : "translateY(60px)",
            pointerEvents: expanded ? "auto" : "none",
          }}
        >
          <div className="w-full max-w-7xl mx-auto grid md:grid-cols-[28%_1fr] gap-6 items-start">
            {/* Left: Road compact */}
            <div>
              <div className="mb-3">
                <span className="text-label text-[#EF3124]">Метафора / Было</span>
              </div>
              <h2 className="text-2xl font-black text-[#1A1A1A] mb-3">
                Это <span className="text-[#EF3124]">тёмная дорога.</span>
              </h2>
              <img
                src="/noch-les-doroga.jpg"
                alt="Ухабистая ночная дорога"
                className="w-full rounded-2xl shadow-lg object-cover mb-4"
                style={{ maxHeight: "28vh" }}
              />
              <div className="space-y-2 text-sm text-[#4B5563]">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#DC2626] shrink-0" />
                  <span>Юридические <b className="text-[#1A1A1A]">ямы и кочки</b></span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#DC2626] shrink-0" />
                  <span>Потеря денег: <b className="text-[#EF3124]">~15 млн &#8381;</b></span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#DC2626] shrink-0" />
                  <span>Ожидание юриста <b className="text-[#1A1A1A]">3-5 дней</b></span>
                </div>
              </div>
            </div>

            {/* Right: Problem */}
            <div>
              <div className="mb-2">
                <span className="text-label text-[#EF3124]">Problem Statement</span>
              </div>
              <h2 className="text-2xl font-black text-[#1A1A1A] mb-5">
                Проблема Банка <span className="text-[#EF3124]">и Клиента</span>
              </h2>

              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="alfa-card p-5">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EF3124] flex items-center justify-center">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                        <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/>
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#EF3124] tracking-wider">БАНК</div>
                      <div className="text-sm font-black text-[#1A1A1A]">Problem Statement</div>
                    </div>
                  </div>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    Из <span className="font-bold text-[#1A1A1A]">1,9 млн клиентов</span> Альфа-Банка только ~500 в месяц пользуются
                    банковскими гарантиями, причём <span className="font-bold text-[#EF3124]">52% подают заявки офлайн</span> в
                    отделениях. Продукт не продвинут в digital-канале, воронка узкая.
                  </p>
                </div>

                <div className="alfa-card p-5">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] flex items-center justify-center">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"/>
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-[#6B7280] tracking-wider">КЛИЕНТ</div>
                      <div className="text-sm font-black text-[#1A1A1A]">Problem Statement</div>
                    </div>
                  </div>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    Клиенты среднего бизнеса, <span className="font-bold text-[#1A1A1A]">не имеющие штата юристов</span>, не могут быстро оценить
                    риски. Либо подписывают «как есть» <span className="font-bold text-[#EF3124]">(риск ~15 млн &#8381;)</span>, либо тратят{" "}
                    <span className="font-bold text-[#1A1A1A]">50-150 тыс. &#8381;</span> на внешнего юриста.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { num: "500", label: "клиентов/мес", sub: "используют гарантии" },
                  { num: "52%", label: "офлайн", sub: "подают заявки в отделениях" },
                  { num: "15 млн", label: "₽ риск", sub: "при подписании «вслепую»" },
                ].map((m, i) => (
                  <div key={i} className="text-center p-4 rounded-2xl bg-white/60 border border-[#F0F0F0]">
                    <div className="text-2xl font-black text-[#EF3124]">{m.num}</div>
                    <div className="text-[10px] font-bold text-[#1A1A1A] mt-1">{m.label}</div>
                    <div className="text-[9px] text-[#9CA3AF] mt-0.5">{m.sub}</div>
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
