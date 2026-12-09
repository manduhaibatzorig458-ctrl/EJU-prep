import OnboardingSidebar from "../onboarding/onboarding-sidebar";
import ProgressDashboard from "./progress-dashboard";

export default function ProgressPage() {
  return (
    <div className="min-h-svh bg-(--japanese-paper) text-[#171b2b] lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <OnboardingSidebar />
      <main className="min-h-svh min-w-0 overflow-x-hidden bg-(--japanese-paper) lg:h-svh lg:min-h-0 lg:overflow-y-auto lg:overscroll-y-contain">
        <ProgressDashboard />
      </main>
    </div>
  );
}
