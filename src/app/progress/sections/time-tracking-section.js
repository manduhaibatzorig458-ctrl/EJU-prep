import { CalendarDays, Clock3, Timer, Zap, Hourglass } from "lucide-react";
import ProgressEmptyState from "./progress-empty-state";

const examTimeMetrics = [
  { Icon: Clock3, label: "Шалгалтад зарцуулсан нийт хугацаа", value: "—", note: "Нийт" },
  { Icon: Timer, label: "Нэг шалгалтын дундаж", value: "—", note: "Дундаж" },
  { Icon: Zap, label: "Хамгийн хурдан шалгалт", value: "—", note: "Богино" },
  { Icon: Hourglass, label: "Хамгийн удаан шалгалт", value: "—", note: "Урт" },
];

function TimeMetric({ Icon, label, value, note }) {
  return (
    <div className="rounded-xl border border-[#ece9e2] bg-[#fcfbf8] p-4">
      <span className="flex items-center justify-between text-[#718090]">
        <Icon className="size-4" aria-hidden="true" />
        <span className="text-[10px] font-medium">{note}</span>
      </span>
      <p className="mb-0 mt-4 text-2xl font-semibold tracking-tight text-[#273243]">{value}</p>
      <p className="mb-0 mt-1 text-xs text-[#778391]">{label}</p>
    </div>
  );
}

export default function TimeTrackingSection() {
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="m-0 text-[10px] font-semibold tracking-[0.16em] text-[#718090]">EXAM TIME</p>
          <h2 className="mb-0 mt-1 text-lg font-bold tracking-tight text-[#202b3a] sm:text-xl">Шалгалтын хугацаа</h2>
          <p className="mb-0 mt-1 text-xs text-[#778391] sm:text-sm">
            Шалгалт бүрт зарцуулсан хугацааг тус тусад нь харьцуулна.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f3ef] px-3 py-1.5 text-[11px] font-medium text-[#6d7887]">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          Шалгалтын түүх
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {examTimeMetrics.map((metric) => (
          <TimeMetric {...metric} key={metric.label} />
        ))}
      </div>

      <section className="mt-5 overflow-hidden rounded-xl border border-[#ece9e2]" aria-labelledby="exam-duration-title">
        <div className="border-b border-[#ece9e2] bg-[#fcfbf8] px-4 py-3 sm:px-5">
          <h3 className="m-0 text-sm font-semibold text-[#344153]" id="exam-duration-title">
            Шалгалт бүрийн хугацаа
          </h3>
          <p className="mb-0 mt-1 text-[11px] text-[#82909e]">
            Хурдан болон удаан өгсөн шалгалтуудын хугацааны ялгааг харна.
          </p>
        </div>
        <div className="hidden grid-cols-[minmax(160px,1.4fr)_1fr_1fr_0.8fr] gap-3 px-5 py-3 text-[11px] font-semibold text-[#73808f] sm:grid">
          <span>Шалгалт</span>
          <span>Огноо</span>
          <span>Хичээл</span>
          <span>Зарцуулсан хугацаа</span>
        </div>
        <div className="px-2 sm:px-4">
          <ProgressEmptyState
            title="Шалгалтын хугацааны бүртгэл алга"
            description="Mock Exam бүрийн дуусгасан хугацаа энд тусдаа харагдаж, нийт, дундаж, хамгийн хурдан болон хамгийн удаан хугацааг тооцно."
          />
        </div>
      </section>
    </div>
  );
}
