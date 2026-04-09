"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function SlideTAMSAMSOM() {
  const tamRef = useRef<HTMLDivElement>(null);
  const samRef = useRef<HTMLDivElement>(null);
  const somRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ paused: true });
    if (tamRef.current) tl.fromTo(tamRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "back.out(1)" }, 0);
    if (samRef.current) tl.fromTo(samRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: "back.out(1.1)" }, 0.2);
    if (somRef.current) tl.fromTo(somRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.2)" }, 0.4);
    if (labelsRef.current) tl.fromTo(labelsRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 0.8);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) tl.play();
        });
      },
      { threshold: 0.3 }
    );

    const section = somRef.current?.closest("section");
    if (section) observer.observe(section);
    setTimeout(() => tl.play(), 300);

    return () => observer.disconnect();
  }, []);

  /* Resize: scale the inner 1920x1080 canvas to fit any viewport */
  useEffect(() => {
    const DESIGN_W = 1920;
    const DESIGN_H = 1080;

    const resize = () => {
      if (!scaleRef.current) return;
      const s = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
      scaleRef.current.style.transform = `translate(-50%, -50%) scale(${s})`;
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <section className="slide alfa-white-section overflow-hidden">
      {/* Scaled wrapper: fixed 1920x1080 canvas */}
      <div
        ref={scaleRef}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 1920,
          height: 1080,
          transformOrigin: "center center",
        }}
      >
        {/* Concentric circles */}
        <div className="absolute inset-0 pointer-events-none" style={{ overflow: "hidden" }}>
          <div className="absolute" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
            {/* TAM */}
            <div
              ref={tamRef}
              className="absolute rounded-full"
              style={{
                width: 1800,
                height: 1800,
                top: -900,
                left: -900,
                background: "radial-gradient(circle, transparent 50%, rgba(220, 220, 230, 0.06) 100%)",
                border: "2px solid rgba(200, 200, 210, 0.2)",
              }}
            >
              <div className="absolute" style={{ left: 24, top: "50%", transform: "translateY(-50%)" }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#9CA3AF" }}>TAM</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A" }}>~10-11 трлн ₽</div>
              </div>
            </div>
            {/* SAM */}
            <div
              ref={samRef}
              className="absolute rounded-full"
              style={{
                width: 1170,
                height: 1170,
                top: -585,
                left: -585,
                background: "radial-gradient(circle, rgba(200, 200, 210, 0.04) 0%, rgba(200, 200, 210, 0.1) 100%)",
                border: "2px solid rgba(180, 180, 190, 0.25)",
              }}
            >
              <div className="absolute" style={{ left: 24, top: "50%", transform: "translateY(-50%)" }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#6B7280" }}>SAM</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A" }}>852 кл/год</div>
              </div>
            </div>
            {/* SOM */}
            <div
              ref={somRef}
              className="absolute rounded-full flex items-center justify-center"
              style={{
                width: 585,
                height: 585,
                top: -292,
                left: -292,
                background: "radial-gradient(circle at 35% 35%, #EF4444 0%, #DC2626 40%, #B91C1C 100%)",
                boxShadow: "0 8px 40px rgba(239, 49, 36, 0.35), 0 0 100px rgba(239, 49, 36, 0.15)",
              }}
            >
              <div className="absolute" style={{ left: 24, top: "50%", transform: "translateY(-50%)" }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: "white" }}>SOM</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>170-255 кл/год</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="absolute" style={{ right: 120, top: "50%", transform: "translateY(-50%)", width: 420 }}>
          <div>
            <div className="animate-in">
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "#EF3124" }}>Рынок</span>
            </div>

            <h2 className="animate-in" style={{ fontSize: 56, fontWeight: 900, color: "#1A1A1A", marginTop: 16, marginBottom: 32, lineHeight: 1.1 }}>
              TAM / SAM
              <span style={{ color: "#EF3124" }}> / SOM</span>
            </h2>

            <div className="animate-in" ref={labelsRef}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", letterSpacing: "0.15em", marginBottom: 16 }}>ЮНИТ-ЭКОНОМИКА</div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ padding: 16, borderRadius: 16, background: "rgba(255,255,255,0.9)", border: "1px solid #F0F0F0", backdropFilter: "blur(8px)" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#EF3124", marginBottom: 8 }}>МОДЕЛЬ ДОХОДА</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {[
                      { label: "Стоимость ИИ-запроса", value: "0 ₽ (on-premise)", color: "#22C55E" },
                      { label: "Комиссия за БГ", value: "~337k ₽", color: "#1A1A1A" },
                      { label: "Маржинальность", value: "~65-75%", color: "#1A1A1A" },
                    ].map((r) => (
                      <div key={r.label} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "#4B5563" }}>
                        <span>{r.label}</span>
                        <span style={{ fontWeight: 700, color: r.color }}>{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ padding: 16, borderRadius: 16, background: "rgba(255,255,255,0.9)", border: "1px solid #F0F0F0", backdropFilter: "blur(8px)" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#6B7280", marginBottom: 8 }}>LTV КЛИЕНТА (5 ЛЕТ)</div>
                  <div style={{ fontSize: 24, fontWeight: 900, color: "#EF3124", marginBottom: 4 }}>4.7 млн ₽</div>
                  <div style={{ fontSize: 12, color: "#6B7280" }}>3 гарантии/год, repeat 65%, churn 15%</div>
                  <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid #F0F0F0", display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                    <span style={{ color: "#9CA3AF" }}>LTV/CAC (существ.)</span>
                    <span style={{ fontWeight: 900, color: "#22C55E" }}>∞ (CAC ≈ 0)</span>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div style={{ padding: 12, borderRadius: 12, background: "#F0FDF4", border: "1px solid rgba(34,197,94,0.2)", textAlign: "center" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#22C55E" }}>Экономика здоровая</div>
                  </div>
                  <div style={{ padding: 12, borderRadius: 12, background: "rgba(239,49,36,0.1)", border: "1px solid rgba(239,49,36,0.2)", textAlign: "center" }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#EF3124" }}>Payback 4-6 мес</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
