"use client";

export default function SlideHookRoad() {
  return (
    <section className="slide alfa-white-section">
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 grid md:grid-cols-[30%_1fr] gap-12 items-center">
        {/* Text */}
        <div className="overflow-hidden">
          <div className="animate-in">
            <span className="text-label text-[#EF3124]">Метафора / Было</span>
          </div>

          <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-6">
            Это
            <br />
            <span className="text-[#EF3124]">тёмная<br />дорога.</span>
          </h2>

          <div className="animate-in space-y-3 text-base text-[#4B5563]">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#DC2626] shrink-0" />
              <span>Юридические <b className="text-[#1A1A1A]">ямы и кочки</b></span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#DC2626] shrink-0" />
              <span>Потеря денег: <b className="text-[#EF3124]">до 15 млн &#8381;</b></span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#DC2626] shrink-0" />
              <span>Ожидание юриста <b className="text-[#1A1A1A]">3-5 дней</b></span>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="animate-in">
          <img
            src="/noch-les-doroga.jpg"
            alt="Ухабистая ночная дорога"
            className="w-full rounded-3xl shadow-2xl object-cover"
            style={{ maxHeight: "75vh" }}
          />
        </div>
      </div>
    </section>
  );
}
