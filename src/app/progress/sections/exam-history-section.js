import { CalendarDays, Check, CircleX, Minus, Timer } from "lucide-react";
import ProgressEmptyState from "./progress-empty-state";

const resultColumns = [
  { label: "Зөв", Icon: Check, color: "text-[#3b8067]" },
  { label: "Буруу", Icon: CircleX, color: "text-[#bb665d]" },
  { label: "Алгассан", Icon: Minus, color: "text-[#8893a0]" },
];

function HistoryMetric({ Icon, label, value }) {
  return (
    <div className="rounded-xl border border-[#ece9e2] bg-[#fcfbf8] p-3 sm:p-4">
      <Icon className="size-4 text-[#718090]" aria-hidden="true" />
      <p className="mb-0 mt-3 text-xl font-semibold tracking-tight text-[#273243]">{value}</p>
      <p className="mb-0 mt-1 text-[11px] text-[#778391] sm:text-xs">{label}</p>
    </div>
  );
}

export default function ExamHistorySection() {
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="m-0 text-[10px] font-semibold tracking-[0.16em] text-[#718090]">EXAM HISTORY</p>
          <h2 className="mb-0 mt-1 text-lg font-bold tracking-tight text-[#202b3a] sm:text-xl">Шалгалтын түүх</h2>
          <p className="mb-0 mt-1 text-xs text-[#778391] sm:text-sm">Өгсөн mock exam-уудын оноо, хариулт, хугацаа.</p>
        </div>
        <span className="rounded-full bg-[#f4f3ef] px-3 py-1.5 text-[11px] font-medium text-[#6d7887]">0 шалгалт</span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        <HistoryMetric Icon={CalendarDays} label="Өгсөн шалгалт" value="0" />
        {resultColumns.map(({ label, Icon, color }) => (
          <div className="rounded-xl border border-[#ece9e2] bg-[#fcfbf8] p-3 sm:p-4" key={label}>
            <Icon className={`size-4 ${color}`} aria-hidden="true" />
            <p className="mb-0 mt-3 text-xl font-semibold tracking-tight text-[#273243]">0</p>
            <p className="mb-0 mt-1 text-[11px] text-[#778391] sm:text-xs">{label} хариулт</p>
          </div>
        ))}
        <HistoryMetric Icon={Timer} label="Нийт хугацаа" value="0 мин" />
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-[#ece9e2]">
        <div className="hidden grid-cols-[minmax(150px,1.4fr)_1fr_0.8fr_1fr_0.8fr_0.8fr] gap-3 bg-[#f8f7f3] px-4 py-3 text-[11px] font-semibold text-[#73808f] md:grid">
          <span>Шалгалт</span><span>Огноо</span><span>Оноо</span><span>Зөв / буруу / алгассан</span><span>Accuracy</span><span>Хугацаа</span>
        </div>
        <div className="px-2 sm:px-4">
          <ProgressEmptyState
            title="Шалгалтын түүх одоогоор хоосон байна"
            description="Эхний Mock Exam-ээ өгсний дараа оноо, зөв/буруу/алгассан тоо, accuracy болон зарцуулсан хугацаа энд бүртгэгдэнэ."
          />
        </div>
      </div>
    </div>
  );
}
