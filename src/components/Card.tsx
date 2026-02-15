import { cn } from "@/lib/cn";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur p-6 shadow-lg shadow-black/20",
        className
      )}
    >
      {children}
    </div>
  );
}