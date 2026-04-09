"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import gsap from "gsap";
import SlideTitle from "@/components/SlideTitle";
import SlideRoadProblem, { ROAD_PROBLEM_STEPS } from "@/components/SlideRoadProblem";
import SlidePersona from "@/components/SlidePersona";
import SlideTrainValue, { TRAIN_VALUE_STEPS } from "@/components/SlideTrainValue";
import SlideEntryPoint from "@/components/SlideEntryPoint";
import SlidePrototype, { PROTOTYPE_STEPS } from "@/components/SlidePrototype";
import SlideLeadMagnet from "@/components/SlideLeadMagnet";
import SlideArchMVP from "@/components/SlideArchMVP";
import SlideCJM from "@/components/SlideCJM";
import SlideTAMSAMSOM from "@/components/SlideTAMSAMSOM";
import SlideBML, { BML_STEPS } from "@/components/SlideBML";
import SlideNSM from "@/components/SlideNSM";
import SlideStopGo from "@/components/SlideStopGo";
import SlideRoadmap from "@/components/SlideRoadmap";
import SlideFinale from "@/components/SlideFinale";

const SLIDES: { id: string; label: string; dark: boolean; subSteps?: number }[] = [
  { id: "title", label: "Начало", dark: true },                                    // 0
  { id: "road-problem", label: "Дорога+Проблема", dark: false, subSteps: ROAD_PROBLEM_STEPS }, // 1
  { id: "persona", label: "Персона", dark: false },                                // 2
  { id: "train-value", label: "Поезд+Ценность", dark: false, subSteps: TRAIN_VALUE_STEPS },    // 3
  { id: "entry-point", label: "Вход", dark: false },                               // 4
  { id: "prototype", label: "Прототип", dark: false, subSteps: PROTOTYPE_STEPS },  // 5
  { id: "lead-magnet", label: "Лид-магнит", dark: false },                         // 6
  { id: "arch-mvp", label: "Архитектура", dark: true },                            // 7
  { id: "cjm", label: "CJM", dark: false },                                        // 8
  { id: "tam", label: "Рынок", dark: false },                                      // 9
  { id: "bml", label: "Гипотезы", dark: false, subSteps: BML_STEPS },              // 10
  { id: "nsm", label: "NSM", dark: false },                                        // 11
  { id: "stop-go", label: "Stop/Go", dark: false },                                // 12
  { id: "roadmap", label: "Roadmap", dark: false },                                // 13
  { id: "finale", label: "Итог", dark: true },                                     // 14
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [subStep, setSubStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating || index === currentSlide || index < 0 || index >= SLIDES.length) return;
      setIsAnimating(true);

      const currentEl = document.getElementById(`slide-${SLIDES[currentSlide].id}`);
      const nextEl = document.getElementById(`slide-${SLIDES[index].id}`);
      if (!currentEl || !nextEl) { setIsAnimating(false); return; }

      const direction = index > currentSlide ? 1 : -1;

      nextEl.style.visibility = "visible";
      nextEl.style.opacity = "1";
      nextEl.classList.add("active");

      // Pre-set animate-in elements to visible so they don't re-animate
      const animateEls = nextEl.querySelectorAll(".animate-in");
      gsap.set(animateEls, { y: 0, opacity: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          currentEl.classList.remove("active");
          currentEl.style.visibility = "hidden";
          currentEl.style.opacity = "0";
          setCurrentSlide(index);
          setIsAnimating(false);
        },
      });

      tl.to(currentEl, { opacity: 0, y: -50 * direction, duration: 0.4, ease: "power2.in" });
      gsap.set(nextEl, { y: 60 * direction, opacity: 0 });
      tl.to(nextEl, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.1");
    },
    [currentSlide, isAnimating]
  );

  const next = useCallback(() => {
    const slide = SLIDES[currentSlide];
    const totalSub = slide.subSteps || 0;
    if (totalSub > 0 && subStep < totalSub - 1) {
      setSubStep(subStep + 1);
      return;
    }
    setSubStep(0);
    goToSlide(currentSlide + 1);
  }, [currentSlide, subStep, goToSlide]);

  const prev = useCallback(() => {
    const slide = SLIDES[currentSlide];
    const totalSub = slide.subSteps || 0;
    if (totalSub > 0 && subStep > 0) {
      setSubStep(subStep - 1);
      return;
    }
    const prevIndex = currentSlide - 1;
    if (prevIndex >= 0) {
      const prevSlide = SLIDES[prevIndex];
      const prevSub = prevSlide.subSteps || 0;
      setSubStep(prevSub > 0 ? prevSub - 1 : 0);
    }
    goToSlide(prevIndex);
  }, [currentSlide, subStep, goToSlide]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("button") || target.closest("a") || target.closest(".interactive")) return;
      next();
    },
    [next]
  );

  useEffect(() => {
    const firstSlide = document.getElementById(`slide-${SLIDES[0].id}`);
    if (firstSlide) {
      firstSlide.classList.add("active");
      firstSlide.style.visibility = "visible";
      firstSlide.style.opacity = "1";
      const animateEls = firstSlide.querySelectorAll(".animate-in");
      gsap.fromTo(animateEls, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: 0.3 });
    }
  }, []);

  const isDark = SLIDES[currentSlide]?.dark;
  const progress = ((currentSlide + 1) / SLIDES.length) * 100;
  const total = SLIDES.length;

  return (
    <>
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
        {SLIDES.map((s, i) => (
          <button key={s.id} onClick={() => { setSubStep(0); goToSlide(i); }} className={`nav-dot ${isDark ? "" : "nav-dot-dark"} ${i === currentSlide ? "active" : ""}`} title={s.label} />
        ))}
      </nav>

      <div className={`fixed bottom-8 left-8 z-50 text-label ${isDark ? "text-white/30" : "text-black/15"}`}>
        {String(currentSlide + 1).padStart(2, "0")} / {total}
      </div>

      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-3 ${isDark ? "text-white/20" : "text-black/10"}`}>
        <button onClick={prev} className="w-10 h-10 rounded-full border border-current flex items-center justify-center hover:opacity-60 transition-opacity" disabled={currentSlide === 0}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button onClick={next} className="w-10 h-10 rounded-full border border-current flex items-center justify-center hover:opacity-60 transition-opacity" disabled={currentSlide === total - 1}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>

      <div ref={containerRef} className="slides-container" onClick={handleClick}>
        <div id="slide-title" className="slide-wrapper"><SlideTitle /></div>
        <div id="slide-road-problem" className="slide-wrapper"><SlideRoadProblem activeStep={currentSlide === 1 ? subStep : 0} /></div>
        <div id="slide-persona" className="slide-wrapper"><SlidePersona /></div>
        <div id="slide-train-value" className="slide-wrapper"><SlideTrainValue activeStep={currentSlide === 3 ? subStep : 0} /></div>
        <div id="slide-entry-point" className="slide-wrapper"><SlideEntryPoint /></div>
        <div id="slide-prototype" className="slide-wrapper"><SlidePrototype activeStep={currentSlide === 5 ? subStep : 0} /></div>
        <div id="slide-lead-magnet" className="slide-wrapper"><SlideLeadMagnet /></div>
        <div id="slide-arch-mvp" className="slide-wrapper"><SlideArchMVP /></div>
        <div id="slide-cjm" className="slide-wrapper"><SlideCJM /></div>
        <div id="slide-tam" className="slide-wrapper"><SlideTAMSAMSOM /></div>
        <div id="slide-bml" className="slide-wrapper"><SlideBML activeStep={currentSlide === 10 ? subStep : 0} /></div>
        <div id="slide-nsm" className="slide-wrapper"><SlideNSM /></div>
        <div id="slide-stop-go" className="slide-wrapper"><SlideStopGo /></div>
        <div id="slide-roadmap" className="slide-wrapper"><SlideRoadmap /></div>
        <div id="slide-finale" className="slide-wrapper"><SlideFinale /></div>
      </div>
    </>
  );
}
