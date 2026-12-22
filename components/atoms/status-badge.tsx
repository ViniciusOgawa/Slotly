import { cn } from "@/lib/utils";

const statuses = {
  confirmed: { label: "Confirmado", className: "bg-primary-dark text-primary" },
  finished: { label: "Finalizado", className: "bg-secondary text-muted" },
};

export function StatusBadge({ status }: { status: keyof typeof statuses }) {
  const { label, className } = statuses[status];
  return (
    <span
      className={cn(
        "w-fit rounded-full px-2.5 py-1 text-xs font-bold",
        className,
      )}
    >
      {label}
    </span>
  );
}
