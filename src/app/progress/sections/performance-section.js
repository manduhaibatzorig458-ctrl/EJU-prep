import { ArrowDownRight, ArrowUpRight, Atom, BookOpen, Calculator, Target, TrendingUp } from "lucide-react";
import ProgressEmptyState from "./progress-empty-state";

const subjects = [
  { name: "Математик II", Icon: Calculator },
  { name: "Физик", Icon: Atom },
  { name: "Хими", Icon: BookOpen },
];

function PerformanceMetric({ Icon, label, value, description }) {
  return (
    <div className="rounded-xl border border-[#ece9e2] bg-[#fcfbf8] p-3.5 sm:p-4">
      <div className="flex items-center gap-2 text-[#718090]">
        <Icon className="size-4" aria-hidden="true" />
        <span className="text-[11px] font-medium">{label}</span>
      </div>
      <p className="mb-0 mt-3 text-xl font-semibold tracking-tight text-[#273243]">{value}</p>
      <p className="mb-0 mt-1 text-[10px] text-[#82909e]">{description}</p>
    </div>
  );
}

export default function PerformanceSection() {
  return (
    <div>
      <div>
        <p className="m-0 text-[10px] font-semibold tracking-[0.16em] text-[#718090]">PERFORMANCE</p>
        <h2 className="mb-0 mt-1 text-lg font-bold tracking-tight text-[#202b3a] sm:text-xl">Гүйцэтгэл</h2>
        <p className="mb-0 mt-1 text-xs text-[#778391] sm:text-sm">Нийт оноо, accuracy болон хичээл тус бүрийн ахицаа харьцуулаарай.</p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <PerformanceMetric Icon={TrendingUp} label="Нийт оноо" value="—" description="Шалгалтын оноо бүртгэгдээгүй" />
        <PerformanceMetric Icon={Target} label="Accuracy" value="—" description="Онооны дундаж хараахан алга" />
        <PerformanceMetric Icon={ArrowUpRight} label="Онооны өсөлт" value="—" description="Өмнөх шалгалттай харьцуулна" />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <section className="rounded-xl border border-[#ece9e2] p-4 sm:p-5" aria-labelledby="score-progress-title">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="m-0 text-sm font-semibold text-[#344153]" id="score-progress-title">Оноо ба accuracy progress</h3>
              <p className="mb-0 mt-1 text-[11px] text-[#82909e]">Шалгалтуудын явц дахь өөрчлөлт</p>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] text-[#82909e]"><ArrowDownRight className="size-3.5" aria-hidden="true" /> Мэдээлэл алга</span>
          </div>
          <div className="mt-4 flex h-36 items-center justify-center rounded-lg border border-dashed border-[#e5e2da] bg-[#fcfbf8] px-5 text-center">
            <p className="m-0 max-w-sm text-xs leading-5 text-[#82909e]">Эхний шалгалтын дараа нийт оноо болон accuracy-ийн өсөлтийг графикаар харуулна.</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-[10px] text-[#788492]">
            <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#426ca7]" />Оноо</span>
            <span className="inline-flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#78a88f]" />Accuracy</span>
          </div>
        </section>

        <section className="rounded-xl border border-[#ece9e2] p-4 sm:p-5" aria-labelledby="weak-topics-title">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="m-0 text-sm font-semibold text-[#344153]" id="weak-topics-title">Сэдвийн гүйцэтгэл</h3>
              <p className="mb-0 mt-1 text-[11px] text-[#82909e]">Сул сэдэв болон ахиц</p>
            </div>
            <Target className="size-4 text-[#718090]" aria-hidden="true" />
          </div>
          <ul className="m-0 mt-4 list-none space-y-2 p-0">
            {subjects.map(({ name, Icon }) => (
              <li className="flex items-center gap-3 rounded-lg bg-[#fcfbf8] px-3 py-2.5" key={name}>
                <Icon className="size-4 shrink-0 text-[#718090]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#536071]">{name}</span>
                <span className="ml-auto text-[10px] text-[#929ba5]">Бүртгэлгүй</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t border-[#ece9e2] pt-3">
            <p className="m-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8893a0]">Weak Topics</p>
            <p className="mb-0 mt-1 text-[11px] leading-5 text-[#82909e]">Хариултын мэдээлэл цугларсны дараа давтах шаардлагатай сэдвүүд гарч ирнэ.</p>
          </div>
        </section>
      </div>
      <div className="mt-4">
        <ProgressEmptyState
          title="Өмнөх шалгалттай харьцуулах мэдээлэл алга"
          description="Дараагийн Mock Exam-үүдийн оноо, accuracy болон хичээлийн үр дүн бүртгэгдээд эхлэхээр ахицын харьцуулалт энд гарна."
          actionLabel="Шалгалт сонгох"
        />
      </div>
    </div>
  );
}
