"use client";

export default function SlideHookTrain() {
  return (
    <section className="slide alfa-white-section">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <div className="animate-in">
          <img
            src="/poezd.png"
            alt="Скорый поезд"
            className="w-full rounded-3xl shadow-2xl object-cover max-h-[500px]"
          />
        </div>

        {/* Text */}
        <div>
          <div className="animate-in">
            <span className="text-label text-[#22C55E]">Метафора / Стало</span>
          </div>

          <h2 className="animate-in text-giant text-[#1A1A1A] mt-4 mb-6">
            Наше
            <br />
            решение —
            <br />
            <span className="text-[#EF3124]">скорый поезд.</span>
          </h2>

          <div className="animate-in space-y-3 text-base text-[#4B5563]">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#22C55E] shrink-0" />
              <span>ИИ-анализ за <b className="text-[#EF3124]">20-60 секунд</b></span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#22C55E] shrink-0" />
              <span>Карта рисков <b className="text-[#1A1A1A]">с суммами потерь</b></span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#22C55E] shrink-0" />
              <span>От анализа к заявке — <b className="text-[#EF3124]">3 клика</b></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
