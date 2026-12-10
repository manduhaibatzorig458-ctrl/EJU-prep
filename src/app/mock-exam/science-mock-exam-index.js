"use client";

import Link from "next/link";
import { ArrowRight, Check, FlaskConical } from "lucide-react";
import { useState } from "react";
import {
  getScienceExamYears,
  getScienceSubjectExamYears,
  scienceSubjects,
} from "../../features/mock-exam/data/science-exam-data";

export default function ScienceMockExamIndex() {
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [activeSubjectId, setActiveSubjectId] = useState("");
  const examYears = getScienceExamYears(selectedSubjects);
  const activeSubject = scienceSubjects.find((subject) => subject.id === activeSubjectId);
  const activeSubjectExamYears = activeSubjectId
    ? getScienceSubjectExamYears(activeSubjectId)
    : [];
  const hasSelectedTwoSubjects = selectedSubjects.length === 2;

  function toggleSubject(subjectId) {
    if (selectedSubjects.includes(subjectId)) {
      const remainingSubjects = selectedSubjects.filter((currentSubject) => currentSubject !== subjectId);
      setSelectedSubjects(remainingSubjects);
      if (activeSubjectId === subjectId) {
        setActiveSubjectId(remainingSubjects[0] || "");
      }
      return;
    }

    if (selectedSubjects.length === 2) return;

    const nextSubjects = [...selectedSubjects, subjectId];
    setSelectedSubjects(nextSubjects);
    if (!activeSubjectId) setActiveSubjectId(subjectId);
  }

  function createExamHref(year, paperId) {
    const query = new URLSearchParams({ science: selectedSubjects.join(",") });
    return `/mock-exam/${year}/${paperId}?${query.toString()}`;
  }

  function createSubjectExamHref(subjectId, year, paperId) {
    const query = new URLSearchParams({ subject: subjectId });
    return `/mock-exam/${year}/${paperId}?${query.toString()}`;
  }

  return (
    <section className="mt-6" aria-labelledby="science-mock-exam-title">
      <div className="rounded-2xl border border-[#e9e6de] bg-white p-4 shadow-[0_3px_12px_rgba(45,63,82,0.035)] sm:p-6">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9eef6] text-[#355b90]">
            <FlaskConical className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="m-0 text-[10px] font-semibold tracking-[0.16em] text-[#6d7887]">SCIENCE MOCK EXAM</p>
            <h2 className="mb-0 mt-1 text-lg font-bold tracking-tight text-[#273243]" id="science-mock-exam-title">
              Байгалийн ухааны 80 минутын шалгалт
            </h2>
            <p className="mb-0 mt-1 text-xs leading-5 text-[#778391] sm:text-sm">
              Физик, Хими, Биологиос хоёр хичээл сонгоод нийт хугацаагаа өөрөө хуваарилна.
            </p>
          </div>
        </div>

        <fieldset className="m-0 mt-5 border-0 p-0">
          <legend className="text-xs font-semibold text-[#536071] sm:text-sm">
            Шалгалтын хоёр хичээлийг сонгоно уу
            <span className="ml-2 font-normal text-[#89939e]">{selectedSubjects.length}/2</span>
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {scienceSubjects.map(({ id, label }) => {
              const isSelected = selectedSubjects.includes(id);
              const isDisabled = selectedSubjects.length === 2 && !isSelected;

              return (
                <button
                  aria-pressed={isSelected}
                  className={`flex min-h-12 items-center gap-2.5 rounded-xl border px-3.5 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45 ${isSelected ? "border-[#b5cbe0] bg-[#eef4f8] text-[#355b90]" : "border-[#e7e5df] bg-[#fcfbf8] text-[#536071] hover:border-[#c9d3dc]"}`}
                  disabled={isDisabled}
                  key={id}
                  onClick={() => toggleSubject(id)}
                  type="button"
                >
                  <span className={`grid size-5 place-items-center rounded-md border ${isSelected ? "border-[#426ca7] bg-[#426ca7] text-white" : "border-[#c9d0d7] bg-white text-transparent"}`}>
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {label}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {hasSelectedTwoSubjects ? (
        <div className="mt-5">
          <div>
            <h3 className="m-0 text-base font-semibold text-[#273243]">Хичээл бүрээр тусад нь өгөх</h3>
            <p className="mb-0 mt-1 text-xs text-[#778391]">Физик, Хими, эсвэл Биологийн шалгалтыг бие даан сонгоно.</p>
          </div>

          <div aria-label="Тусдаа хичээлийн шалгалт сонгох" className="mt-3 inline-flex max-w-full gap-1 rounded-full bg-[#f0f1ef] p-1" role="tablist">
            {selectedSubjects.map((subjectId) => {
              const subject = scienceSubjects.find((item) => item.id === subjectId);
              const isSelected = activeSubjectId === subjectId;
              return (
                <button
                  aria-selected={isSelected}
                  className={`min-h-10 rounded-full px-4 text-xs font-semibold transition sm:text-sm ${isSelected ? "bg-white text-[#355b90] shadow-sm" : "text-[#68727e] hover:text-[#273243]"}`}
                  key={subjectId}
                  onClick={() => setActiveSubjectId(subjectId)}
                  role="tab"
                  type="button"
                >
                  {subject?.label}
                </button>
              );
            })}
          </div>

          {activeSubject ? (
            <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
              {activeSubjectExamYears.map(({ year, papers }) => (
                <li key={year}>
                  <article className="flex min-h-32 flex-col justify-between rounded-2xl border border-[#e9e6de] bg-white p-4 shadow-[0_3px_12px_rgba(45,63,82,0.035)]">
                    <h4 className="m-0 text-sm font-semibold text-[#273243]">{activeSubject.label} · {year} он</h4>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {papers.map((paper) => (
                        <Link
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#f2f6fa] px-3.5 text-xs font-semibold text-[#426ca7] transition hover:bg-[#e5edf5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9]"
                          href={createSubjectExamHref(activeSubjectId, year, paper.id)}
                          key={paper.id}
                        >
                          {paper.label}
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : (
        <p className="mb-0 mt-4 rounded-xl bg-[#f5f6f6] px-4 py-3 text-xs leading-5 text-[#778391]" role="status">
          Хоёр хичээл сонгосны дараа хамтад нь өгөх боломжтой шалгалтууд энд гарна.
        </p>
      )}
    </section>
  );
}
