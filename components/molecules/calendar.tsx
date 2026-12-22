"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/atoms/button";
import { addMonths, monthDays, weekdayNames, weekdayOf } from "@/lib/schedule";
import { cn, formatDay, formatMonth } from "@/lib/utils";

const weekdays = weekdayNames.map((name) => name.slice(0, 3));

type CalendarProps = {
  /** Datas no formato "AAAA-MM-DD". */
  selected: string | null;
  min: string;
  max: string;
  isDisabled?: (date: string) => boolean;
  onSelect: (date: string) => void;
};

export function Calendar({
  selected,
  min,
  max,
  isDisabled,
  onSelect,
}: CalendarProps) {
  const [month, setMonth] = useState((selected ?? min).slice(0, 7));

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <p className="flex-1 font-bold" aria-live="polite">
          {formatMonth(month)}
        </p>
        <Button
          variant="outline"
          size="icon"
          className="size-7"
          aria-label="Mês anterior"
          disabled={month <= min.slice(0, 7)}
          onClick={() => setMonth(addMonths(month, -1))}
        >
          <ChevronLeft aria-hidden />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="size-7"
          aria-label="Próximo mês"
          disabled={month >= max.slice(0, 7)}
          onClick={() => setMonth(addMonths(month, 1))}
        >
          <ChevronRight aria-hidden />
        </Button>
      </div>
      <div className="grid grid-cols-7 justify-items-center gap-y-2 text-sm">
        {weekdays.map((name) => (
          <span key={name} aria-hidden className="text-muted text-xs">
            {name}
          </span>
        ))}
        {monthDays(month).map((date) => (
          <button
            key={date}
            type="button"
            aria-label={`${weekdayNames[weekdayOf(date)]}, ${formatDay(date)}`}
            aria-pressed={date === selected}
            disabled={
              !date.startsWith(month) ||
              date < min ||
              date > max ||
              isDisabled?.(date)
            }
            onClick={() => onSelect(date)}
            className={cn(
              "enabled:hover:bg-secondary disabled:text-subtle size-9 rounded-full enabled:cursor-pointer",
              date === selected &&
                "bg-primary enabled:hover:bg-primary font-bold",
            )}
          >
            {Number(date.slice(8))}
          </button>
        ))}
      </div>
    </div>
  );
}
