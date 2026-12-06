import Image from "next/image";

export function formatQuestionRange(questionNumbers) {
  if (questionNumbers.length === 0) return "Нэмэлт материал";

  const firstQuestion = questionNumbers[0];
  const lastQuestion = questionNumbers[questionNumbers.length - 1];
  const questionRange =
    firstQuestion === lastQuestion ? String(firstQuestion) : `${firstQuestion}–${lastQuestion}`;

  return `${questionRange}-р асуулт`;
}

export default function MockExamMaterialCard({
  title,
  pageIndex,
  pageCount,
  imageAlt,
  imageSrc,
  imageLoading,
  children,
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#e5e8eb] bg-white shadow-[0_3px_12px_rgba(45,63,82,0.035)]">
      <h2 className="m-0 flex min-h-12 items-center justify-between gap-3 px-4 text-sm font-semibold text-[#273243] sm:px-5 sm:text-base">
        <span>{title}</span>
        <span className="shrink-0 rounded-full bg-[#f5f7fa] px-3 py-1 text-xs font-medium text-[#6d7887]">
          A4 · {pageIndex + 1} / {pageCount}
        </span>
      </h2>
      <figure className="m-0 border-y border-[#e5e8eb] bg-[#f5f5f3] p-2 sm:p-4">
        <Image
          alt={imageAlt}
          className="mx-auto h-auto w-full max-w-180 rounded-sm bg-white shadow-sm"
          height={1754}
          loading={imageLoading}
          sizes="(max-width: 768px) 100vw, 720px"
          src={imageSrc}
          unoptimized
          width={1240}
        />
      </figure>
      {children}
    </article>
  );
}
