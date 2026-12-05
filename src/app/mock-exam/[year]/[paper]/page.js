import { Suspense } from "react";
import { notFound } from "next/navigation";
import OnboardingSidebar from "../../../onboarding/onboarding-sidebar";
import getPaperViewModel from "../../../../features/mock-exam/get-paper-view-model";
import MockExamPaperContent from "./mock-exam-paper-content";

async function MockExamPaperRouteContent({ params, searchParams }) {
  const paperModel = await getPaperViewModel(params, searchParams);
  if (!paperModel) notFound();

  return <MockExamPaperContent paperModel={paperModel} />;
}

function MockExamPaperFallback() {
  return (
    <div aria-busy="true" className="mx-auto max-w-230 px-4 pb-8 pt-5 sm:px-6 sm:pb-10 lg:px-8 lg:pt-7">
      <div className="h-3 w-44 rounded-full bg-[#e9e6de]" />
      <div className="mt-7 h-8 w-64 max-w-full rounded-lg bg-[#e9e6de]" />
      <div className="mt-7 h-36 rounded-2xl border border-[#e9e6de] bg-white" />
    </div>
  );
}

export default function MockExamPaperPage({ params, searchParams }) {
  return (
    <div className="min-h-svh bg-(--japanese-paper) text-[#171b2b] lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <OnboardingSidebar />
      <main className="min-h-svh min-w-0 overflow-x-hidden bg-(--japanese-paper) lg:h-svh lg:min-h-0 lg:overflow-y-auto lg:overscroll-y-contain">
        <Suspense fallback={<MockExamPaperFallback />}>
          <MockExamPaperRouteContent params={params} searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
