"use client";

import Link from "next/link";
import { ArrowRight, Check, FlaskConical } from "lucide-react";
import { useState } from "react";
import {
  getScienceExamYears,
  scienceSubjects,
} from "../../features/mock-exam/data/science-exam-data";

export default function ScienceMockExamIndex() {
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const examYears = getScienceExamYears(selectedSubjects);
  const hasSelectedTwoSubjects = selectedSubjects.length === 2;

  function toggleSubject(subjectId) {
    setSelectedSubjects((currentSubjects) => {
      if (currentSubjects.includes(subjectId)) {
        return currentSubjects.filter((currentSubject) => currentSubject !== subjectId);
      }
      if (currentSubjects.length === 2) {
        return [...currentSubjects.slice(1), subjectId];
      }
      return [...currentSubjects, subjectId];
    });
  }

  function createExamHref(year, paperId) {
    const query = new URLSearchParams({ science: selectedSubjects.join(",") });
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
          {hasSelectedTwoSubjects ? (
            <p className="mb-0 mt-1 text-[11px] text-[#778391]">
              Өөр хичээл сонговол эхэлж сонгосон хичээл солигдоно.
            </p>
          ) : null}
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {scienceSubjects.map(({ id, label }) => {
              const isSelected = selectedSubjects.includes(id);

              return (
                <button
                  aria-pressed={isSelected}
                  className={`flex min-h-12 items-center gap-2.5 rounded-xl border px-3.5 text-left text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] focus-visible:ring-offset-2 ${isSelected ? "border-[#b5cbe0] bg-[#eef4f8] text-[#355b90]" : "border-[#e7e5df] bg-[#fcfbf8] text-[#536071] hover:border-[#c9d3dc]"}`}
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
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 className="m-0 text-base font-semibold text-[#273243]">
                {selectedSubjects.map((subjectId) => scienceSubjects.find((subject) => subject.id === subjectId)?.label).join(" + ")}
              </h3>
              <p className="mb-0 mt-1 text-xs text-[#778391]">Хоёр хичээлийн нийт хугацаа: 80 минут</p>
            </div>
            <span className="rounded-full bg-[#f4f3ef] px-3 py-1.5 text-[11px] font-medium text-[#718090]">
              {examYears.length} боломжтой жил
            </span>
          </div>

          <ul className="m-0 mt-3 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
            {examYears.map(({ year, papers }) => (
              <li key={year}>
                <article className="flex min-h-32 flex-col justify-between rounded-2xl border border-[#e9e6de] bg-white p-4 shadow-[0_3px_12px_rgba(45,63,82,0.035)]">
                  <h4 className="m-0 text-sm font-semibold text-[#273243]">{year} оны шалгалт</h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {papers.map((paper) => (
                      <Link
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#f2f6fa] px-3.5 text-xs font-semibold text-[#426ca7] transition hover:bg-[#e5edf5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9]"
                        href={createExamHref(year, paper.id)}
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
        </div>
      ) : (
        <p className="mb-0 mt-4 rounded-xl bg-[#f5f6f6] px-4 py-3 text-xs leading-5 text-[#778391]" role="status">
          Хоёр хичээл сонгосны дараа хамтад нь өгөх боломжтой шалгалтууд энд гарна.
        </p>
      )}
    </section>
  );
}
