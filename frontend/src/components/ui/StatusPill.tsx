import { cn } from "@/lib/utils";

type StatusType = "checked-in" | "absent" | "late" | "remote";

export function StatusPill({ status }: { status: StatusType }) {
  const config = {
    "checked-in": { color: "bg-teal-secondary/20 text-teal-secondary border-teal-secondary/30", label: "Checked-in", dot: "bg-teal-secondary" },
    "absent": { color: "bg-red-fraud/20 text-red-fraud border-red-fraud/30", label: "Absent", dot: "bg-red-fraud animate-pulse" },
    "late": { color: "bg-amber-warning/20 text-amber-warning border-amber-warning/30", label: "Late", dot: "bg-amber-warning" },
    "remote": { color: "bg-blue-accent/20 text-blue-accent border-blue-accent/30", label: "Remote", dot: "bg-blue-accent" },
  };

  const current = config[status];

  return (
    <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium bg-white/5", current.color)}>
      <span className={cn("inline-block w-1.5 h-1.5 rounded-full", current.dot)} />
      {current.label}
    </div>
  );
}
