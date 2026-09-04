import { format, isToday } from "date-fns";
import { useHabits } from "../context/useHabits";
import { Button } from "./button";

type HeaderProps = {
  visibleDates: Date[];
  onPrev: () => void;
  onNext: () => void;
  user: { name: string; email: string };
  onLogout: () => void;
};

export function Header({
  visibleDates,
  onNext,
  onPrev,
  user,
  onLogout,
}: HeaderProps) {
  const { habits } = useHabits();

  const doneToday = habits.filter((h) =>
    h.completions.some((c) => isToday(c)),
  ).length;

  const dateRange = `${format(visibleDates[0], "MMM d")} - ${format(visibleDates.at(-1)!, "MMM d")}`;

  return (
    <header className="flex items-center justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold">Habit Tracker</h1>
        <span className="text-zinc-400 text-sm">
          {doneToday} / {habits.length} done today
        </span>
      </div>

      <div className="flex flex-col items-end gap-1">
        <div className="flex items-center gap-3 text-sm">
          <span className="text-zinc-300">Hi, {user.name}</span>
          <button
            className="text-violet-400 hover:text-violet-300"
            onClick={onLogout}
            type="button"
          >
            Sign out
          </button>
        </div>
        <span className="text-zinc-400 text-sm">{dateRange}</span>
        <div className="flex items-center gap-3">
          <Button onClick={onPrev}>Prev</Button>
          <Button
            onClick={onNext}
            disabled={visibleDates.some((d) => isToday(d))}
          >
            Next
          </Button>
        </div>
      </div>
    </header>
  );
}
