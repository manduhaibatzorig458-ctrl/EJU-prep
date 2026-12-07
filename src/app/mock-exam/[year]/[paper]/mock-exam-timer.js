"use client";

import { useEffect, useState } from "react";
import { Timer } from "lucide-react";

const EXAM_DURATION_SECONDS = 80 * 60;

function formatTime(remainingSeconds) {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function getEndTime(storageKey) {
  try {
    const storedEndTime = Number(window.sessionStorage.getItem(storageKey));
    if (Number.isFinite(storedEndTime) && storedEndTime > 0) return storedEndTime;

    const endTime = Date.now() + EXAM_DURATION_SECONDS * 1000;
    window.sessionStorage.setItem(storageKey, String(endTime));
    return endTime;
  } catch {
    return Date.now() + EXAM_DURATION_SECONDS * 1000;
  }
}

export default function MockExamTimer({ examKey }) {
  const [remainingSeconds, setRemainingSeconds] = useState(EXAM_DURATION_SECONDS);

  useEffect(() => {
    const endTime = getEndTime(`eju-prep:mock-exam-end:${examKey}`);

    function updateRemainingTime() {
      setRemainingSeconds(Math.max(0, Math.ceil((endTime - Date.now()) / 1000)));
    }

    updateRemainingTime();
    const intervalId = window.setInterval(updateRemainingTime, 1000);

    return () => window.clearInterval(intervalId);
  }, [examKey]);

  const isExpired = remainingSeconds === 0;
  const isAlmostOver = remainingSeconds <= 5 * 60;
  const colorClasses = isExpired
    ? "border-red-200 bg-red-50 text-red-800"
    : isAlmostOver
      ? "border-amber-200 bg-amber-50 text-amber-800"
      : "border-[#dbe5ef] bg-white text-[#273243]";

  return (
    <div className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 shadow-sm ${colorClasses}`}>
      <div className="flex min-w-0 items-center gap-2.5">
        <Timer className="size-5 shrink-0" aria-hidden="true" />
        <span className="truncate text-sm font-semibold">
          {isExpired ? "Хугацаа дууслаа" : "Үлдсэн хугацаа"}
        </span>
      </div>
      <output
        aria-label={isExpired ? "Шалгалтын хугацаа дууссан" : "Шалгалтад үлдсэн хугацаа"}
        className="shrink-0 font-mono text-xl font-bold tabular-nums sm:text-2xl"
        role="timer"
      >
        {formatTime(remainingSeconds)}
      </output>
    </div>
  );
}
