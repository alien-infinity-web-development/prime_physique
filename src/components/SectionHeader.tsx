import { cn } from "@/lib/cn";

export default function SectionHeader({
  eyebrow,
  title,
  desc,
  className,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-widest text-emerald-400 uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
        {title}
      </h2>
      {desc ? <p className="mt-3 text-zinc-300">{desc}</p> : null}
    </div>
  );
}