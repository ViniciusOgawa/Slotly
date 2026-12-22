import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "border-border bg-card placeholder:text-muted h-9 w-full min-w-0 rounded-lg border px-3 text-base lg:text-sm",
        className,
      )}
      {...props}
    />
  );
}
