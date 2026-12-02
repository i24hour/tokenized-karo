import { cn } from "@/lib/utils";

export function EfSeal({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid size-14 shrink-0 -rotate-6 place-items-center rounded-full border border-stamp/70 text-stamp",
        className,
      )}
    >
      <div className="text-center leading-none">
        <p className="text-[8px] font-medium tracking-[0.18em]">BACKED BY</p>
        <p className="mt-0.5 font-heading text-xl">EF</p>
      </div>
    </div>
  );
}
