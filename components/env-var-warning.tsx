import { AlertCircle } from "lucide-react";

export function EnvVarWarning() {
  return (
    <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 animate-pulse">
      <AlertCircle size={14} className="text-[#EDCBA8]" />
      <span className="text-[10px] font-bold uppercase tracking-widest text-[#EDCBA8]/80">
        Database Sync Required
      </span>
    </div>
  );
}
