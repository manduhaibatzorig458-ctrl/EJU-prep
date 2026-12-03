export default function MathematicsCourseOneAnswerEntry({ questionNumber, answerLetters }) {
  if (answerLetters.length === 0) return null;

  return (
    <section
      aria-label={`${questionNumber}-р бодлогын хариултын хэсэг`}
      className="mx-auto mt-4 w-full max-w-[1500px] rounded-xl bg-white px-4 py-4 sm:px-5"
    >
      <h3 className="m-0 text-sm font-semibold text-[#273243] sm:text-base">
        Хариултаа бөглөх
      </h3>
      <fieldset className="m-0 mt-3 flex flex-wrap gap-x-2.5 gap-y-3 border-0 p-0 sm:gap-x-3">
        <legend className="sr-only">{questionNumber}-р бодлогын хариултууд</legend>
        {answerLetters.map((letter) => (
          <label className="flex w-10 flex-col items-center gap-1.5 sm:w-12" key={letter}>
            <span className="text-xs font-medium text-[#65707e]">{letter}</span>
            <input
              aria-label={`${letter} үсгийн хариулт`}
              autoComplete="off"
              className="h-10 w-full rounded-lg border border-[#d5dee7] bg-white text-center text-sm font-medium text-[#273243] outline-none transition focus:border-[#5b91c9] focus:ring-2 focus:ring-[#5b91c9]/20"
              inputMode="numeric"
              maxLength={1}
              pattern="[0-9]"
              type="text"
            />
          </label>
        ))}
      </fieldset>
    </section>
  );
}
