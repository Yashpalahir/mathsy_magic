import { cn } from "@/lib/utils";

export function LoadingSpinner({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "h-4 w-4", md: "h-8 w-8", lg: "h-12 w-12" };
  return (
    <div className="flex items-center justify-center p-8">
      <svg
        className={`animate-spin ${sizes[size]} text-[#1E3A8A]`}
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: { value: number; positive: boolean };
  color?: string;
  className?: string;
}

export function StatCard({ title, value, subtitle, icon, trend, color = "#1E3A8A", className }: StatCardProps) {
  return (
    <div className={cn("bg-white rounded-[2rem] border border-gray-100 shadow-smooth p-8 hover:shadow-card hover:-translate-y-1 transition-all duration-500 ease-out group", className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-4">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-none">{title}</p>
          <div className="space-y-1">
            <p className="text-4xl font-black text-gray-900 tracking-tight leading-none">{value}</p>
            {subtitle && <p className="text-sm text-gray-500 font-medium">{subtitle}</p>}
          </div>
          {trend && (
            <div className={`flex items-center gap-2 pt-1 text-xs font-black ${trend.positive ? "text-emerald-600" : "text-red-500"}`}>
               <div className={cn("flex items-center justify-center w-5 h-5 rounded-lg", trend.positive ? "bg-emerald-50" : "bg-red-50")}>
                <span className="text-[10px]">{trend.positive ? "▲" : "▼"}</span>
              </div>
              <span>{Math.abs(trend.value)}%</span>
              <span className="text-gray-400 font-bold uppercase text-[9px] tracking-widest">since last week</span>
            </div>
          )}
        </div>
        <div
          className="p-5 rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-premium ring-4 ring-transparent group-hover:ring-gray-50/50"
          style={{ backgroundColor: `${color}10` }}
        >
          <div style={{ color }} className="w-7 h-7 flex items-center justify-center">{icon}</div>
        </div>
      </div>
    </div>
  );
}
