"use client";

import Image from "next/image";

export default function SlideTitle() {
  return (
    <section className="slide alfa-red-section">
      <div className="shape-sphere shape-sphere-white w-32 h-32 top-16 -left-8 float opacity-40" />
      <div className="shape-sphere shape-sphere-white w-20 h-20 top-24 right-32 float-reverse float-delay-2 opacity-30" />
      <div className="shape-ring w-48 h-48 -bottom-16 right-16 rotate-slow opacity-20" />
      <div className="shape-sphere shape-sphere-dark w-16 h-16 bottom-32 left-24 float float-delay-3 opacity-30" />

      <div className="absolute -right-20 -bottom-20 text-[35rem] font-black text-white/[0.05] leading-none select-none pointer-events-none">A</div>

      {/* Логотипы организаторов */}
      <div className="absolute top-6 left-20 right-20 z-20 flex items-center justify-between">
        <Image src="/ranepa-logo.png" alt="РАНХиГС" width={180} height={60} className="brightness-0 invert opacity-90" />
        <Image src="/ya-profi-logo.png" alt="Я Профессионал" width={220} height={60} className="brightness-0 invert opacity-90" />
      </div>

      <div className="relative z-10 text-center px-8 max-w-5xl mx-auto">
        <div className="animate-in mb-10 flex justify-center">
          <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center shadow-2xl">
            <span className="text-[#EF3124] text-4xl font-black">A</span>
          </div>
        </div>

        <div className="animate-in mb-6 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/15 text-sm font-medium tracking-wide backdrop-blur-sm">
          Олимпиада «Я Профессионал» / Финал 2026
        </div>

        <h1 className="animate-in text-giant text-white mb-4">
          ИИ-ассистент
          <br />
          анализа
          <br />
          гарантий
        </h1>

        <p className="animate-in text-2xl md:text-3xl font-bold text-white/90 max-w-3xl mx-auto mb-3">
          Как безопасно проехать путь банковской гарантии
        </p>

        <p className="animate-in text-base text-white/60 max-w-xl mx-auto mb-12 font-light">
          Трансформируем юридические риски среднего бизнеса в заявки
        </p>

        <p className="animate-in text-sm text-white/40">Команда 5 Winners</p>
      </div>
    </section>
  );
}
