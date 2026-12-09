"use client";

import { useState } from "react";
import { useEffect } from "react";
import { useMockExamGrading } from "../../../../features/mock-exam/mock-exam-grading";
import { useIsTimedMockExam } from "./mock-exam-start-gate";

function formatElapsedTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function ScienceSubjectTabs({ sections }) {
  const [activeSubjectId, setActiveSubjectId] = useState(sections[0]?.subjectId || "");
  const [elapsedSecondsBySubject, setElapsedSecondsBySubject] = useState({});
  const isTimedMockExam = useIsTimedMockExam();
  const { isExamSubmitted } = useMockExamGrading();

  useEffect(() => {
    if (!isTimedMockExam || isExamSubmitted || !activeSubjectId) return undefined;

    const intervalId = window.setInterval(() => {
      setElapsedSecondsBySubject((currentTimes) => ({
        ...currentTimes,
        [activeSubjectId]: (currentTimes[activeSubjectId] || 0) + 1,
      }));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [activeSubjectId, isExamSubmitted, isTimedMockExam]);

  return (
    <section className="mt-6" aria-label="Байгалийн ухааны хичээлүүд">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div aria-label="Хичээл сонгох" className="inline-flex rounded-full bg-[#f0f1ef] p-1" role="tablist">
          {sections.map(({ subjectId, subjectLabel }) => {
            const isSelected = activeSubjectId === subjectId;
            return (
              <button
                aria-controls={`science-panel-${subjectId}`}
                aria-selected={isSelected}
                className={`min-h-10 rounded-full px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] focus-visible:ring-offset-2 ${isSelected ? "bg-white text-[#355b90] shadow-sm" : "text-[#68727e] hover:text-[#273243]"}`}
                id={`science-tab-${subjectId}`}
                key={subjectId}
                onClick={() => setActiveSubjectId(subjectId)}
                role="tab"
                type="button"
              >
                <span className="block">{subjectLabel}</span>
                {isTimedMockExam ? (
                  <span className="mt-0.5 block text-[10px] font-medium tabular-nums opacity-75">
                    {formatElapsedTime(elapsedSecondsBySubject[subjectId] || 0)}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-medium text-[#778391]">Хоёр хичээл · Нийт 80 минут</span>
      </div>

      {sections.map(({ subjectId, content }) => (
        <div
          aria-labelledby={`science-tab-${subjectId}`}
          className="mt-4"
          hidden={activeSubjectId !== subjectId}
          id={`science-panel-${subjectId}`}
          key={subjectId}
          role="tabpanel"
        >
          {content}
        </div>
      ))}
    </section>
  );
}
