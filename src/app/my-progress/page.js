import {
  BookX,
  ChartNoAxesCombined,
  ClipboardCheck,
  Clock3,
} from "lucide-react";
import OnboardingSidebar from "../onboarding/onboarding-sidebar";

const progressSections = [
  {
    title: "Exam History",
    description: "Өгсөн Mock Exam",
    Icon: ClipboardCheck,
  },
  {
    title: "Wrong Answers",
    description: "Алдаатай бодлогууд",
    Icon: BookX,
  },
  {
    title: "Time Tracking",
    description: "Зарцуулсан хугацаа",
    Icon: Clock3,
  },
  {
    title: "Performance",
    description: "Оноо, статистик, ахиц",
    Icon: ChartNoAxesCombined,
  },
];

export default function MyProgressPage() {
  return (
    <div className="min-h-svh bg-[#080808] text-white lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <OnboardingSidebar />
      <main className="min-h-svh min-w-0 overflow-x-hidden bg-[#080808] lg:h-svh lg:min-h-0 lg:overflow-y-auto lg:overscroll-y-contain">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-7 sm:px-6 lg:px-8 lg:pt-10">
          <header>
            <p className="m-0 text-[10px] font-semibold tracking-[0.17em] text-white/55 sm:text-xs">
              LEARNING SUMMARY
            </p>
            <h1 className="mb-0 mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
              My Progress
            </h1>
          </header>

          <section
            aria-label="My Progress хэсгүүд"
            className="mt-6 grid grid-cols-1 sm:grid-cols-2"
          >
            {progressSections.map(({ title, description, Icon }) => (
              <article
                className="flex min-h-44 flex-col items-start border-b border-white/15 px-2 py-7 sm:min-h-48 sm:px-4 sm:py-8"
                key={title}
              >
                <Icon className="size-8 text-white/90" aria-hidden="true" strokeWidth={2.2} />
                <h2 className="mb-0 mt-6 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                  {title}
                </h2>
                <p className="mb-0 mt-1 text-base text-white/75 sm:text-lg">
                  {description}
                </p>
              </article>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
