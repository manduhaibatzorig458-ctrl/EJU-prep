"use client";

import { useEffect, useRef, useState } from "react";
import { Timer } from "lucide-react";
import { useMockExamGrading } from "../../../../features/mock-exam/mock-exam-grading";
import { useIsTimedMockExam } from "./mock-exam-start-gate";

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
  const { isExamSubmitted, submitExam } = useMockExamGrading();
  const isTimedMockExam = useIsTimedMockExam();
  const [remainingSeconds, setRemainingSeconds] = useState(EXAM_DURATION_SECONDS);
  const [isStopped, setIsStopped] = useState(false);
  const remainingSecondsRef = useRef(EXAM_DURATION_SECONDS);
  const submitExamRef = useRef(submitExam);

  useEffect(() => {
    submitExamRef.current = submitExam;
  }, [submitExam]);

  useEffect(() => {
    const endTimeKey = `eju-prep:mock-exam-end:${examKey}`;
    const stoppedKey = `eju-prep:mock-exam-stopped:${examKey}`;
    const remainingKey = `eju-prep:mock-exam-remaining:${examKey}`;

    function displayRemainingTime(seconds) {
      remainingSecondsRef.current = seconds;
      setRemainingSeconds(seconds);
    }

    function getCurrentRemainingTime() {
      try {
        const endTime = Number(window.sessionStorage.getItem(endTimeKey));
        if (!Number.isFinite(endTime) || endTime <= 0) return EXAM_DURATION_SECONDS;
        return Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      } catch {
        return remainingSecondsRef.current;
      }
    }

    function stopTimer() {
      const frozenTime = getCurrentRemainingTime();
      displayRemainingTime(frozenTime);
      setIsStopped(true);
      try {
        window.sessionStorage.setItem(remainingKey, String(frozenTime));
        window.sessionStorage.setItem(stoppedKey, "true");
      } catch {
        return;
      }
    }

    if (!isTimedMockExam) return undefined;

    if (isExamSubmitted) {
      stopTimer();
      return undefined;
    }

    function restoreStoppedTimer() {
      const savedRemainingTime = Number(window.sessionStorage.getItem(remainingKey));
      const remainingTime = Number.isFinite(savedRemainingTime) && savedRemainingTime >= 0
        ? savedRemainingTime
        : getCurrentRemainingTime();
      displayRemainingTime(remainingTime);
      setIsStopped(true);
    }

    try {
      if (window.sessionStorage.getItem(stoppedKey) === "true") {
        restoreStoppedTimer();
        return undefined;
      }
    } catch {}

    const endTime = getEndTime(endTimeKey);

    let hasSubmittedExpiredExam = false;
    function updateRemainingTime() {
      const currentRemainingTime = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      displayRemainingTime(currentRemainingTime);
      if (currentRemainingTime === 0 && !hasSubmittedExpiredExam) {
        hasSubmittedExpiredExam = true;
        submitExamRef.current({ allowEmpty: true });
      }
    }

    updateRemainingTime();
    const intervalId = window.setInterval(updateRemainingTime, 1000);

    return () => window.clearInterval(intervalId);
  }, [examKey, isExamSubmitted, isTimedMockExam]);

  if (!isTimedMockExam) return null;

  const isExpired = remainingSeconds === 0;
  const isAlmostOver = remainingSeconds <= 5 * 60;
  const colorClasses = isExpired
    ? "border-red-200 bg-red-50 text-red-800"
    : isAlmostOver
      ? "border-amber-200 bg-amber-50 text-amber-800"
      : "border-[#dbe5ef] bg-white text-[#273243]";

  return (
    <div className="sticky top-0 z-20 -mx-4 mt-4 bg-(--japanese-paper)/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 shadow-sm ${colorClasses}`}>
        <div className="flex min-w-0 items-center gap-2.5">
          <Timer className="size-5 shrink-0" aria-hidden="true" />
          <span className="truncate text-sm font-semibold">
            {isExpired ? "Хугацаа дууслаа" : isStopped ? "Шалгалт дууссан" : "Үлдсэн хугацаа"}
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
    </div>
  );
}
