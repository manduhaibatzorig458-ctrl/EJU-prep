"use client";

import { useState } from "react";
import {
  ChartNoAxesCombined,
  ClipboardList,
  Clock3,
  CircleAlert,
} from "lucide-react";
import ExamHistorySection from "./sections/exam-history-section";
import PerformanceSection from "./sections/performance-section";
import TimeTrackingSection from "./sections/time-tracking-section";
import WrongAnswersSection from "./sections/wrong-answers-section";

const progressSections = [
  { id: "history", label: "Шалгалтын түүх", shortLabel: "Exam History", Icon: ClipboardList, Component: ExamHistorySection },
  { id: "mistakes", label: "Буруу хариулт", shortLabel: "Wrong Answers", Icon: CircleAlert, Component: WrongAnswersSection },
  { id: "time", label: "Цагийн бүртгэл", shortLabel: "Time Tracking", Icon: Clock3, Component: TimeTrackingSection },
  { id: "performance", label: "Гүйцэтгэл", shortLabel: "Performance", Icon: ChartNoAxesCombined, Component: PerformanceSection },
];

export default function ProgressDashboard() {
  const [activeSectionId, setActiveSectionId] = useState("history");
  const activeSection = progressSections.find((section) => section.id === activeSectionId);
  const ActiveSection = activeSection.Component;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pt-9">
      <header>
        <p className="m-0 text-[10px] font-semibold tracking-[0.18em] text-[#6d7887] sm:text-xs">
          EJU PREP / MY PROGRESS
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="m-0 text-2xl font-bold tracking-[-0.04em] text-[#171b2b] sm:text-3xl">
              Миний ахиц
            </h1>
            <p className="mb-0 mt-2 max-w-2xl text-xs leading-5 text-[#6d7887] sm:text-sm sm:leading-6">
              Шалгалтын үр дүн, алдаа, суралцах хугацаа болон хичээл тус бүрийн ахицаа нэг дороос хараарай.
            </p>
          </div>
          <span className="rounded-full border border-[#e5e2da] bg-white px-3 py-1.5 text-xs font-medium text-[#667180]">
            {progressSections.length} хэсэг
          </span>
        </div>
      </header>

      <nav aria-label="Ахицын хэсэг сонгох" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {progressSections.map(({ id, label, shortLabel, Icon }) => {
          const isActive = activeSectionId === id;
          return (
            <button
              aria-pressed={isActive}
              className={`flex min-h-[68px] items-center gap-2.5 rounded-xl border px-3 text-left transition sm:min-h-[76px] sm:gap-3 sm:px-4 ${isActive ? "border-[#b6cce2] bg-[#edf3f8] text-[#355b90] shadow-sm" : "border-[#e9e6de] bg-white text-[#536071] hover:border-[#c8d2dc] hover:bg-[#fafbfd]"}`}
              key={id}
              onClick={() => setActiveSectionId(id)}
              type="button"
            >
              <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${isActive ? "bg-white" : "bg-[#f4f3ef]"}`}>
                <Icon className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-medium leading-4 text-[#87909b] sm:text-[11px]">{shortLabel}</span>
                <span className="block truncate text-xs font-semibold sm:text-sm">{label}</span>
              </span>
            </button>
          );
        })}
      </nav>

      <section aria-label={activeSection.label} className="mt-4 rounded-2xl border border-[#e9e6de] bg-white p-4 shadow-[0_8px_28px_rgba(23,27,43,0.035)] sm:p-6 lg:p-7">
        <ActiveSection />
      </section>
    </div>
  );
}
