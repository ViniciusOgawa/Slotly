import { minutesToTime, weekdayNames } from "@/lib/schedule";

type Hours = { weekday: number; opensAt: number; closesAt: number };

const mondayFirst = [1, 2, 3, 4, 5, 6, 0];

export function OpeningHours({ hours }: { hours: Hours[] }) {
  return (
    <dl className="grid gap-2.5 text-sm">
      {mondayFirst.map((weekday) => {
        const day = hours.find((item) => item.weekday === weekday);
        return (
          <div key={weekday} className="flex justify-between">
            <dt className="text-muted">{weekdayNames[weekday]}</dt>
            <dd>
              {day
                ? `${minutesToTime(day.opensAt)} - ${minutesToTime(day.closesAt)}`
                : "Fechado"}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
