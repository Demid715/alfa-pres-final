"use client";

import { } from "react";

/* ---- Chat components ---- */
const BotMsg = ({ children }: { children: React.ReactNode }) => (
  <div>
    <div className="text-[8px] text-[#9CA3AF] mb-1">Альфа-Помощник</div>
    <div className="bg-[#F5F5F5] rounded-2xl rounded-tl-sm p-3 max-w-[85%]">{children}</div>
  </div>
);
const UserMsg = ({ children }: { children: React.ReactNode }) => (
  <div className="flex justify-end">
    <div className="bg-[#EF3124]/5 border border-[#EF3124]/10 rounded-2xl rounded-tr-sm p-3 max-w-[85%]">
      <p className="text-[10px] text-[#1A1A1A]">{children}</p>
    </div>
  </div>
);
const ChatInput = () => (
  <div className="px-4 py-2 border-t border-[#F0F0F0] flex items-center gap-2">
    <div className="w-7 h-7 rounded-full bg-[#F5F5F5] flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"/></svg>
    </div>
    <div className="flex-1 h-8 rounded-full bg-[#F5F5F5] flex items-center px-3 text-[9px] text-[#9CA3AF]">Сообщение</div>
  </div>
);
const ChatHeader = () => (
  <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-[#F0F0F0]">
    <div className="flex items-center gap-2">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
      <div>
        <div className="text-sm font-bold text-[#1A1A1A]">Чат</div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
          <span className="text-[8px] text-[#22C55E]">На связи</span>
        </div>
      </div>
    </div>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
  </div>
);

const steps = [
  {
    title: "Главный экран",
    subtitle: "Альфа-Бизнес",
    screen: (
      <div className="bg-white h-full flex flex-col">
        <div className="px-4 pt-3 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#EF3124] flex items-center justify-center text-white text-xs font-black">A</div>
            <div>
              <div className="text-[11px] font-semibold text-[#1A1A1A]">Виктор К.</div>
              <div className="text-[9px] text-[#9CA3AF]">ООО «ПромОборудование»</div>
            </div>
          </div>
        </div>
        <div className="px-4 py-3">
          <div className="text-[9px] text-[#9CA3AF]">Расчётный счёт</div>
          <div className="text-lg font-black text-[#1A1A1A]">2 847 350 &#8381;</div>
        </div>
        <div className="px-4 flex gap-2 pb-3">
          {["Выписка", "Платёж юрлицу", "Платёж физлицу"].map((a, i) => (
            <div key={i} className="flex flex-col items-center gap-1 min-w-[56px]">
              <div className="w-10 h-10 rounded-2xl bg-[#F5F5F5] flex items-center justify-center">
                <div className="w-4 h-4 rounded bg-[#D1D5DB]" />
              </div>
              <span className="text-[8px] text-[#6B7280]">{a}</span>
            </div>
          ))}
        </div>
        {/* Highlighted guarantee banner */}
        <div className="mx-4 p-3 rounded-2xl bg-[#FEF2F2] border-2 border-[#EF3124]/30 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#EF3124] flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <div className="text-[10px] font-bold text-[#1A1A1A]">Банковские гарантии</div>
              <div className="px-1.5 py-0.5 rounded bg-[#EF3124] text-[7px] font-bold text-white">NEW</div>
            </div>
            <div className="text-[8px] text-[#6B7280]">ИИ-анализ рисков за 20 сек</div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2" className="ml-auto shrink-0"><path d="M9 18l6-6-6-6"/></svg>
        </div>
        <div className="mt-auto border-t border-[#F0F0F0] flex justify-around py-2">
          {["Главный", "История", "Платежи", "Сервисы", "Связь"].map((n, i) => (
            <div key={i} className={`text-[7px] font-medium ${i === 0 ? "text-[#EF3124]" : "text-[#9CA3AF]"}`}>{n}</div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Связь с банком",
    subtitle: "Нейропомощник",
    screen: (
      <div className="bg-white h-full flex flex-col">
        <div className="px-4 pt-3 pb-2 flex items-center justify-between border-b border-[#F0F0F0]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#EF3124] flex items-center justify-center text-white text-[10px] font-black">A</div>
            <div className="text-sm font-bold text-[#1A1A1A]">Связь с банком</div>
          </div>
        </div>
        {/* Promo cards */}
        <div className="px-4 py-3 flex gap-2">
          <div className="min-w-[120px] h-[60px] rounded-xl p-2 text-white text-[8px] font-bold leading-tight flex items-end bg-[#EF3124]">
            Зарплатный проект
          </div>
          <div className="min-w-[120px] h-[60px] rounded-xl p-2 text-white text-[8px] font-bold leading-tight flex items-end bg-[#C41E13]">
            Вернуть до 10% от трат
          </div>
        </div>
        <div className="px-4 py-2">
          <div className="text-sm font-bold text-[#1A1A1A] mb-2">Чаты</div>
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F5F5F5]">
            <div className="w-8 h-8 rounded-full bg-[#E5E7EB] flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
            </div>
            <div className="flex-1">
              <div className="text-[10px] font-semibold text-[#1A1A1A]">Чат с поддержкой</div>
              <div className="text-[8px] text-[#9CA3AF]">Альфа-Помощник</div>
            </div>
            {/* Red circle - new feature */}
            <div className="w-6 h-6 rounded-full bg-[#EF3124] flex items-center justify-center shrink-0 relative">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <div className="absolute -top-1.5 -right-1.5 px-1 py-0.5 rounded bg-[#22C55E] text-[5px] font-bold text-white leading-none">NEW</div>
            </div>
          </div>
        </div>
        <div className="mt-auto border-t border-[#F0F0F0] flex justify-around py-2">
          {["Главный", "История", "Платежи", "Сервисы", "Связь"].map((n, i) => (
            <div key={i} className={`text-[7px] font-medium ${i === 4 ? "text-[#EF3124]" : "text-[#9CA3AF]"}`}>{n}</div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: "Demo-First",
    subtitle: "Пример анализа",
    screen: (
      <div className="bg-white h-full flex flex-col">
        <ChatHeader />
        <div className="flex-1 px-4 py-3 space-y-2.5 overflow-y-auto">
          <BotMsg>
            <p className="text-[10px] text-[#1A1A1A] leading-relaxed">
              Приветствую! Выберите тему.
            </p>
          </BotMsg>
          <div className="grid grid-cols-2 gap-1.5">
            {["Платежи и подписки", "Мои бонусы", "Кэшбэк", "Банковские гарантии"].map((t, i) => (
              <div key={i} className={`p-2 rounded-xl text-[8px] font-medium ${i === 3 ? "bg-[#EF3124] text-white font-bold" : "bg-[#F5F5F5] text-[#4B5563]"}`}>{t}</div>
            ))}
          </div>
          <BotMsg>
            <p className="text-[10px] text-[#1A1A1A] leading-relaxed mb-2">
              Я могу проанализировать текст гарантии и найти рисковые формулировки. Вот пример анализа:
            </p>
            {/* Mini demo result */}
            <div className="space-y-1 mb-2">
              <div className="p-1.5 rounded bg-[#FEF2F2] border-l-2 border-[#DC2626]">
                <div className="text-[8px] font-bold text-[#DC2626]">Безусловность выплаты</div>
                <div className="text-[7px] text-[#6B7280]">Потери: ~15 млн ₽</div>
              </div>
              <div className="p-1.5 rounded bg-[#F0FDF4] border-l-2 border-[#22C55E]">
                <div className="text-[8px] font-bold text-[#22C55E]">Срок корректен</div>
              </div>
            </div>
            <div className="p-2 rounded-xl bg-[#EF3124] text-[8px] font-bold text-white text-center">
              Посмотреть отчёт
            </div>
          </BotMsg>
          <BotMsg>
            <p className="text-[9px] text-[#EF3124] font-bold">Хотите проанализировать свою гарантию?</p>
          </BotMsg>
          <UserMsg>Да, вот мой документ</UserMsg>
          {/* Attachment indicator */}
          <div className="flex justify-end">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F5F5] max-w-[70%]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>
              <span className="text-[8px] text-[#4B5563]">guarantee_draft.docx</span>
            </div>
          </div>
        </div>
        <ChatInput />
      </div>
    ),
  },
  {
    title: "Анализ",
    subtitle: "ИИ обрабатывает",
    screen: (
      <div className="bg-white h-full flex flex-col">
        <ChatHeader />
        <div className="flex-1 px-4 py-3 space-y-2.5 overflow-y-auto">
          <UserMsg>Да, вот мой документ</UserMsg>
          <div className="flex justify-end">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F5F5] max-w-[70%]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#EF3124" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>
              <span className="text-[8px] text-[#4B5563]">guarantee_draft.docx</span>
            </div>
          </div>
          <BotMsg>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 rounded-full border-2 border-[#EF3124] border-t-transparent animate-spin" />
              <span className="text-[10px] font-bold text-[#1A1A1A]">Анализируем документ...</span>
            </div>
            <div className="text-[9px] text-[#9CA3AF] mb-2">Обычно 20-60 секунд</div>
            <div className="space-y-1.5">
              {[
                { text: "Антивирус ClamAV", done: true },
                { text: "Парсинг документа", done: true },
                { text: "RAG-анализ рисков", done: false },
                { text: "Формирование отчёта", done: false },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${s.done ? "bg-[#22C55E]" : "bg-[#F5F5F5]"}`}>
                    {s.done ? <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg> : <div className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB]" />}
                  </div>
                  <span className={`text-[9px] ${s.done ? "text-[#1A1A1A]" : "text-[#9CA3AF]"}`}>{s.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 p-2 rounded-lg bg-[#FFF7ED] flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              <span className="text-[9px] text-[#F59E0B] font-medium">Уже нашли 2 потенциальных риска...</span>
            </div>
          </BotMsg>
        </div>
        <ChatInput />
      </div>
    ),
  },
  {
    title: "Результат",
    subtitle: "Отчёт с рисками",
    screen: (
      <div className="bg-white h-full flex flex-col">
        {/* iOS notification */}
        <div className="mx-3 mt-2 mb-1 p-2.5 rounded-2xl bg-white shadow-lg border border-[#F0F0F0] flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-xl bg-[#EF3124] flex items-center justify-center shrink-0">
            <span className="text-white text-[9px] font-black">A</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[8px] font-bold text-[#1A1A1A]">Альфа-Бизнес</div>
            <div className="text-[7px] text-[#6B7280] truncate">Анализ гарантии готов. Посмотрите результат.</div>
          </div>
          <div className="text-[7px] text-[#9CA3AF] shrink-0">сейчас</div>
        </div>
        <ChatHeader />
        <div className="flex-1 px-4 py-2 space-y-2 overflow-y-auto">
          <BotMsg>
            <div className="text-[10px] font-bold text-[#1A1A1A] mb-2">Результат анализа</div>
            <div className="flex gap-2 mb-2">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#DC2626]" /><span className="text-[8px] text-[#6B7280]">2</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#F59E0B]" /><span className="text-[8px] text-[#6B7280]">1</span></div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#22C55E]" /><span className="text-[8px] text-[#6B7280]">3</span></div>
            </div>
            <div className="space-y-1">
              <div className="p-1.5 rounded-lg bg-[#FEF2F2] border-l-2 border-[#DC2626]">
                <div className="text-[8px] font-bold text-[#DC2626]">Безусловность выплаты</div>
                <div className="text-[7px] text-[#6B7280]">~15 000 000 ₽ / 94%</div>
              </div>
              <div className="p-1.5 rounded-lg bg-[#FEF2F2] border-l-2 border-[#DC2626]">
                <div className="text-[8px] font-bold text-[#DC2626]">Несовпадение сумм</div>
                <div className="text-[7px] text-[#6B7280]">30 млн ≠ 20 млн / 99%</div>
              </div>
              <div className="p-1.5 rounded-lg bg-[#FFF7ED] border-l-2 border-[#F59E0B]">
                <div className="text-[8px] font-bold text-[#F59E0B]">Нестандартная подсудность</div>
                <div className="text-[7px] text-[#6B7280]">~200 тыс. ₽ / 78%</div>
              </div>
            </div>
          </BotMsg>
          <div className="space-y-1.5">
            <button className="w-full py-2 rounded-xl bg-[#EF3124] text-white text-[10px] font-bold">Оформить гарантию Альфы</button>
            <div className="grid grid-cols-3 gap-1">
              <button className="py-1.5 rounded-xl bg-[#F5F5F5] text-[#6B7280] text-[8px] font-medium">Скачать PDF</button>
              <button className="py-1.5 rounded-xl bg-[#F5F5F5] text-[#6B7280] text-[8px] font-medium">Шаблон письма</button>
              <button className="py-1.5 rounded-xl bg-[#F5F5F5] text-[#6B7280] text-[8px] font-medium">Отредактировать</button>
            </div>
          </div>
        </div>
        <ChatInput />
      </div>
    ),
  },
  {
    title: "Несогласие",
    subtitle: "Повторный анализ",
    screen: (
      <div className="bg-white h-full flex flex-col">
        <ChatHeader />
        <div className="flex-1 px-4 py-2 space-y-2 overflow-y-auto">
          {/* User clicked "Отредактировать" */}
          <div className="flex justify-end">
            <div className="px-3 py-1.5 rounded-xl bg-[#F5F5F5] border border-[#EF3124]/20">
              <span className="text-[9px] text-[#EF3124] font-medium">Отредактировать</span>
            </div>
          </div>
          <UserMsg>Не согласен с пунктом «Безусловность выплаты» — у нас есть доп. соглашение, ограничивающее это условие</UserMsg>
          <BotMsg>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 rounded-full border-2 border-[#EF3124] border-t-transparent animate-spin" />
              <span className="text-[9px] font-bold text-[#1A1A1A]">Пересматриваем анализ...</span>
            </div>
            <div className="space-y-1.5">
              {[
                { text: "Учитываем ваш комментарий", done: true },
                { text: "Повторный RAG-анализ", done: true },
                { text: "Обновление отчёта", done: false },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${s.done ? "bg-[#22C55E]" : "bg-[#F5F5F5]"}`}>
                    {s.done ? <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg> : <div className="w-1 h-1 rounded-full bg-[#D1D5DB]" />}
                  </div>
                  <span className={`text-[8px] ${s.done ? "text-[#1A1A1A]" : "text-[#9CA3AF]"}`}>{s.text}</span>
                </div>
              ))}
            </div>
          </BotMsg>
        </div>
        <ChatInput />
      </div>
    ),
  },
];

export const PROTOTYPE_STEPS = steps.length;

export default function SlidePrototype({ activeStep = 0 }: { activeStep?: number }) {

  return (
    <section className="slide alfa-light-section">
      <div className="shape-sphere shape-sphere-red w-14 h-14 top-12 right-24 float opacity-25" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-8">
        <div className="animate-in">
          <span className="text-label text-[#EF3124]">Интерактивный прототип</span>
        </div>

        <h2 className="animate-in text-huge text-[#1A1A1A] mt-4 mb-4">
          Путь клиента
          <br />
          <span className="text-[#EF3124]">от входа до ценности</span>
        </h2>
        <p className="animate-in text-sm text-[#6B7280] mb-10">Навигация стрелками или кликом</p>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="animate-in flex justify-center">
            <div className="phone-frame">
              <div className="phone-notch" />
              <div className="phone-screen" style={{ marginTop: "-14px" }}>
                {steps[activeStep].screen}
              </div>
              <div className="flex justify-center py-2">
                <div className="w-28 h-1 rounded-full bg-white/20" />
              </div>
            </div>
          </div>

          <div className="animate-in space-y-2">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`w-full text-left p-3 rounded-2xl transition-all duration-300 flex items-center gap-3 ${
                  i === activeStep
                    ? "bg-white shadow-lg border-2 border-[#EF3124]/20"
                    : "bg-white/50 border-2 border-transparent hover:bg-white hover:shadow-md"
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                  i === activeStep ? "bg-[#EF3124] text-white" : i < activeStep ? "bg-[#22C55E] text-white" : "bg-[#F5F5F5] text-[#9CA3AF]"
                }`}>
                  {i < activeStep ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg> : i + 1}
                </div>
                <div>
                  <div className={`text-sm font-semibold ${i === activeStep ? "text-[#1A1A1A]" : "text-[#6B7280]"}`}>{step.title}</div>
                  <div className="text-xs text-[#9CA3AF]">{step.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
