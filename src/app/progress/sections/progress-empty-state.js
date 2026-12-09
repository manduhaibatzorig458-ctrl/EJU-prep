import Link from "next/link";
import { ArrowRight, ClipboardCheck } from "lucide-react";

export default function ProgressEmptyState({
  title,
  description,
  actionLabel = "Mock Exam эхлүүлэх",
  href = "/mock-exam",
}) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-3 py-9 text-center sm:py-12">
      <span className="grid size-12 place-items-center rounded-2xl bg-[#edf3f8] text-[#426ca7]">
        <ClipboardCheck className="size-5" aria-hidden="true" />
      </span>
      <h3 className="mb-0 mt-4 text-base font-semibold text-[#263244] sm:text-lg">{title}</h3>
      <p className="mb-0 mt-2 max-w-md text-xs leading-5 text-[#718090] sm:text-sm sm:leading-6">{description}</p>
      <Link
        className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#426ca7] px-4 text-xs font-semibold text-white transition hover:bg-[#355b90] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] focus-visible:ring-offset-2 sm:text-sm"
        href={href}
      >
        {actionLabel}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
