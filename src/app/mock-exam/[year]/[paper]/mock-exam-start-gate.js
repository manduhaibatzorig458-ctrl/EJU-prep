"use client";

import { createContext, useContext, useState } from "react";
import { ArrowRight, Clock3, Timer } from "lucide-react";

const MockExamModeContext = createContext(null);

export function useIsTimedMockExam() {
  return useContext(MockExamModeContext) === "timed";
}

export default function MockExamStartGate({ children }) {
  const [examMode, setExamMode] = useState(null);

  if (examMode) {
    return (
      <MockExamModeContext.Provider value={examMode}>
        {children}
      </MockExamModeContext.Provider>
    );
  }

  return (
    <section className="mt-6 rounded-2xl border border-[#d9e3ef] bg-white p-5 shadow-[0_3px_12px_rgba(45,63,82,0.04)] sm:p-6">
      <p className="m-0 text-[10px] font-semibold tracking-[0.16em] text-[#718090]">ШАЛГАЛТЫН ТОХИРГОО</p>
      <h2 className="mb-0 mt-2 text-lg font-bold tracking-tight text-[#273243] sm:text-xl">
        Шалгалтаа хэрхэн өгөх вэ?
      </h2>
      <p className="mb-0 mt-2 text-xs leading-5 text-[#6d7887] sm:text-sm">
        Цагтай горим сонговол 80 минутын таймер шалгалт эхлэхэд асна. Цаггүй горимд таймер харагдахгүй.
      </p>

      <div aria-label="Шалгалтын горим" className="mt-5 grid gap-3 sm:grid-cols-2" role="group">
        <button
          className="group flex min-h-[92px] items-center gap-4 rounded-xl border border-[#b9cce0] bg-[#f1f6fa] px-4 py-4 text-left transition hover:border-[#8caaca] hover:bg-[#eaf2f8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] focus-visible:ring-offset-2"
          onClick={() => setExamMode("timed")}
          type="button"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#355b90] shadow-sm">
            <Timer className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-[#273243]">Цагтай хийх</span>
            <span className="mt-1 block text-xs leading-5 text-[#718090]">80 минутын таймертай</span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-[#718090] transition group-hover:translate-x-0.5" aria-hidden="true" />
        </button>

        <button
          className="group flex min-h-[92px] items-center gap-4 rounded-xl border border-[#e6e4de] bg-[#fcfbf8] px-4 py-4 text-left transition hover:border-[#c8d2dc] hover:bg-[#f8f8f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] focus-visible:ring-offset-2"
          onClick={() => setExamMode("untimed")}
          type="button"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#687686] shadow-sm">
            <Clock3 className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-[#273243]">Цаггүй хийх</span>
            <span className="mt-1 block text-xs leading-5 text-[#718090]">Өөрийн хурдаар бөглөнө</span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-[#718090] transition group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
