import { cn } from "@/lib/utils";
import { ShieldCheck, ShieldAlert, Shield } from "lucide-react";

export function TrustScoreBadge({ score }: { score: number }) {
  let colorClass = "";
  let icon = <ShieldCheck className="w-3.5 h-3.5" />;

  if (score >= 80) {
    colorClass = "bg-teal-secondary/10 text-teal-secondary border-teal-secondary/20";
  } else if (score >= 60) {
    colorClass = "bg-amber-warning/10 text-amber-warning border-amber-warning/20";
    icon = <Shield className="w-3.5 h-3.5" />;
  } else {
    colorClass = "bg-red-fraud/10 text-red-fraud border-red-fraud/20 animate-pulse";
    icon = <ShieldAlert className="w-3.5 h-3.5" />;
  }

  return (
    <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-bold font-mono", colorClass)}>
      {icon}
      {score}
    </div>
  );
}
