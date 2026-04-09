"use client";

export default function SlidePersona() {
  return (
    <section className="slide alfa-white-section">
      <div className="shape-sphere shape-sphere-red w-20 h-20 bottom-20 right-16 float opacity-30" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">Целевая аудитория</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-10">
          Персона:
          <br />
          <span className="text-[#EF3124]">средний бизнес</span>
        </h2>

        <div className="grid md:grid-cols-5 gap-5">
          {/* Persona card */}
          <div className="animate-in md:col-span-2 alfa-card p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#EF3124] to-[#C41E13] flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <div>
                <div className="text-lg font-black text-[#1A1A1A]">Виктор, 45</div>
                <div className="text-xs text-[#6B7280]">Генеральный директор</div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              {[
                ["Компания", "Промоборудование"],
                ["Оборот", "~500 млн \u20BD/год"],
                ["Штат", "80 человек"],
                ["Юристы", "0 в штате"],
                ["Заказчики", "Северсталь, Сибур, НЛМК"],
              ].map(([label, value], i) => (
                <div key={i} className="flex justify-between items-center py-1.5 border-b border-[#F0F0F0] last:border-0">
                  <span className="text-[#6B7280]">{label}</span>
                  <span className={`font-semibold ${label === "Юристы" ? "text-[#EF3124] font-bold" : "text-[#1A1A1A]"} ${label === "Заказчики" ? "text-xs" : ""}`}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* JTBD + Segmentation */}
          <div className="md:col-span-3 space-y-4">
            {/* JTBD Client */}
            <div className="animate-in alfa-card p-5">
              <div className="text-xs font-bold text-[#EF3124] tracking-wider mb-2">JTBD (КЛИЕНТ)</div>
              <p className="text-sm text-[#1A1A1A] leading-relaxed">
                Когда я получаю от партнера шаблон текста банковской гарантии, я хочу быстро понять, есть ли в нем рисковые для меня условия, чтобы принять обоснованное решение — согласиться, попросить изменить текст или обратиться за юридической консультацией.
              </p>
            </div>

            {/* JTBD Bank */}
            <div className="animate-in alfa-card p-5">
              <div className="text-xs font-bold text-[#1A1A1A] tracking-wider mb-2">JTBD (БАНК)</div>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Когда клиент СБ загружает индивидуальный текст гарантии от бенефициара, мы (банк) хотим автоматически подсветить ему рисковые формулировки, чтобы он осознанно принял решение и оформил гарантию через наш цифровой канал, посредством чего мы (банк) получаем комиссию.
              </p>
            </div>

            {/* Segmentation */}
            <div className="animate-in alfa-card p-5">
              <div className="text-xs font-bold text-[#6B7280] tracking-wider mb-3">СЕГМЕНТАЦИЯ</div>
              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                <div />
                <div className="font-bold text-[#EF3124] py-1.5 rounded-xl bg-[#FEF2F2]">СБ (фокус)</div>
                <div className="font-bold text-[#6B7280] py-1.5 rounded-xl bg-[#F5F5F5]">КИБ</div>
                <div className="text-left font-medium text-[#6B7280]">Клиенты</div>
                <div className="font-semibold text-[#1A1A1A]">~400/мес</div>
                <div className="text-[#6B7280]">~100/мес</div>
                <div className="text-left font-medium text-[#6B7280]">Юристы</div>
                <div className="font-bold text-[#EF3124]">Нет</div>
                <div className="text-[#6B7280]">Есть</div>
                <div className="text-left font-medium text-[#6B7280]">Pain</div>
                <div className="font-bold text-[#EF3124]">Критический</div>
                <div className="text-[#6B7280]">Умеренный</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
