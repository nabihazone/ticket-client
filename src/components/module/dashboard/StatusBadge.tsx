import { cn } from "@/lib/utils";

const statusClasses: Record<string, string> = {
  CONFIRMED: "border-emerald-200 bg-emerald-50 text-emerald-700",
  PAID: "border-emerald-200 bg-emerald-50 text-emerald-700",
  PENDING: "border-amber-200 bg-amber-50 text-amber-700",
  CANCELLED: "border-rose-200 bg-rose-50 text-rose-700",
  FAILED: "border-rose-200 bg-rose-50 text-rose-700",
  COMPLETED: "border-sky-200 bg-sky-50 text-sky-700",
};

export const StatusBadge = ({ status }: { status: string }) => {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center rounded-md border px-2.5 text-xs font-medium",
        statusClasses[status] || "border-slate-200 bg-slate-50 text-slate-700",
      )}
    >
      {status}
    </span>
  );
};
