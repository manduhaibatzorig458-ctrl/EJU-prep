import { BookOpenCheck, CircleAlert, ListFilter } from "lucide-react";
import ProgressEmptyState from "./progress-empty-state";

export default function WrongAnswersSection() {
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="m-0 text-[10px] font-semibold tracking-[0.16em] text-[#718090]">WRONG ANSWERS</p>
          <h2 className="mb-0 mt-1 text-lg font-bold tracking-tight text-[#202b3a] sm:text-xl">Буруу хариулт</h2>
          <p className="mb-0 mt-1 text-xs text-[#778391] sm:text-sm">Алдсан болон алгассан бодлогоо тайлбартай нь давтаарай.</p>
        </div>
        <span className="rounded-full bg-[#f4f3ef] px-3 py-1.5 text-[11px] font-medium text-[#6d7887]">0 бодлого</span>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {[
          { Icon: CircleAlert, title: "Алдсан бодлого", detail: "Буруу хариулсан" },
          { Icon: ListFilter, title: "Алгассан бодлого", detail: "Хариулаагүй үлдээсэн" },
          { Icon: BookOpenCheck, title: "Давтах жагсаалт", detail: "Review хийхэд бэлэн" },
        ].map(({ Icon, title, detail }) => (
          <div className="flex items-center gap-3 rounded-xl border border-[#ece9e2] bg-[#fcfbf8] p-3.5" key={title}>
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-[#718090]">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="mb-0 text-xs font-semibold text-[#344153]">{title}</p>
              <p className="mb-0 mt-1 text-[11px] text-[#82909e]">{detail}</p>
            </div>
            <strong className="ml-auto text-sm font-semibold text-[#344153]">0</strong>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-[#ece9e2]">
        <div className="flex flex-wrap gap-2 border-b border-[#ece9e2] px-4 py-3 text-[11px] font-medium text-[#7a8794]">
          <span className="rounded-full bg-[#edf3f8] px-3 py-1 text-[#355b90]">Бүгд</span>
          <span className="px-2 py-1">Буруу</span>
          <span className="px-2 py-1">Алгассан</span>
        </div>
        <ProgressEmptyState
          title="Давтах бодлого алга"
          description="Mock Exam-ээ шалгуулсны дараа буруу болон алгассан бодлогууд зөв хариулт, тайлбар, бодолтын хамт автоматаар энд цугларна."
        />
      </div>
    </div>
  );
}
