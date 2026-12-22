import { cn } from "@/lib/utils";

export function TimeChip({
  time,
  selected,
  onSelect,
}: {
  time: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "border-border hover:bg-secondary h-9 cursor-pointer rounded-full border px-4 text-sm transition-colors",
        selected && "border-primary bg-primary hover:bg-primary font-bold",
      )}
    >
      {time}
    </button>
  );
}
