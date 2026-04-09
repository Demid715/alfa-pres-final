"use client";

const quarters = [
  {
    label: "Q0",
    title: "Подготовка",
    items: ["Дизайн интерфейсов", "Проектирование архитектуры", "Подготовка Нейропомощника"],
    color: "#9CA3AF",
    bg: "#F5F5F5",
  },
  {
    label: "Q1",
    title: "MVP / 12 недель",
    items: [
      "Разработка и запуск MVP",
      "Модуль нотификаций (1 мес)",
      "Модуль файлов: синхронная разработка с привлечением доп. команды",
      "Слияние модулей к концу Q",
      "Proactive trigger + Demo-First",
      "Лид-магнит (лендинг)",
    ],
    color: "#EF3124",
    bg: "#FEF2F2",
    active: true,
  },
  {
    label: "Q2",
    title: "Масштаб + обучение",
    items: [
      "Весь сегмент СБ (~400 кл/мес)",
      "Бесплатная консультация юриста (после 3 неудач)",
      "Данные юристов \u2192 обучение ИИ",
      "Генерация безопасного текста (лояльные клиенты)",
      "История анализов",
    ],
    color: "#F59E0B",
    bg: "#FFFBEB",
  },
  {
    label: "Q3",
    title: "Редизайн + персонализация",
    items: [
      "Редизайн формы заявления",
      "Интеграция файловой системы во все категории Нейропомощника",
      "Персонализация уведомлений и ответов",
      "Сегмент КИБ (крупный бизнес)",
    ],
    color: "#22C55E",
    bg: "#F0FDF4",
  },
  {
    label: "Q4+",
    title: "Генерация + горизонты",
    items: [
      "Создание гарантии с нуля",
      "На основе данных юристов Q2",
      "Договоры, допсоглашения и другие виды документов",
      "Постепенная минимизация участия отдела юристов",
    ],
    color: "#3B82F6",
    bg: "#EFF6FF",
  },
];

export default function SlideRoadmap() {
  return (
    <section className="slide alfa-white-section">
      <div className="shape-sphere shape-sphere-red w-14 h-14 top-12 right-20 float opacity-20" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">Дорожная карта</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-8">
          От пилота к
          <span className="text-[#EF3124]"> платформе</span>
        </h2>

        {/* Timeline line */}
        <div className="animate-in relative">
          <div className="absolute top-5 left-[5%] right-[5%] h-1 rounded-full bg-gradient-to-r from-[#9CA3AF] via-[#EF3124] via-40% via-[#F59E0B] via-60% via-[#22C55E] via-80% to-[#3B82F6] opacity-30 hidden lg:block" />

          <div className="grid lg:grid-cols-5 gap-3">
            {quarters.map((q, i) => (
              <div key={i} className="relative">
                {/* Timeline dot */}
                <div
                  className="hidden lg:flex w-10 h-10 rounded-full items-center justify-center text-[10px] font-black mb-3 relative z-10 mx-auto border-2"
                  style={{
                    backgroundColor: q.active ? q.color : "#fff",
                    color: q.active ? "#fff" : q.color,
                    borderColor: q.color,
                    boxShadow: q.active ? `0 4px 20px ${q.color}50` : "none",
                  }}
                >
                  {q.label}
                </div>

                <div
                  className="rounded-2xl p-4 h-full border transition-all"
                  style={{
                    backgroundColor: q.bg,
                    borderColor: q.active ? q.color : "transparent",
                    borderWidth: q.active ? "2px" : "1px",
                    boxShadow: q.active ? `0 4px 24px ${q.color}15` : "none",
                  }}
                >
                  <div className="flex items-center gap-2 mb-2 lg:hidden">
                    <span className="text-sm font-black" style={{ color: q.color }}>{q.label}</span>
                  </div>

                  <h4 className="text-xs font-bold text-[#1A1A1A] mb-2">{q.title}</h4>

                  <div className="space-y-1">
                    {q.items.map((item, j) => (
                      <div key={j} className="flex items-start gap-1.5 text-[10px] text-[#4B5563]">
                        <span style={{ color: q.color }} className="mt-0.5 text-[8px]">&#9654;</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
