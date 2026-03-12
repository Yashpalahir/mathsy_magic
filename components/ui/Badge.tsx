import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "easy" | "medium" | "hard" | "primary" | "secondary" | "accent" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-gray-100 text-gray-700",
    easy: "bg-emerald-50 text-emerald-700",
    medium: "bg-orange-50 text-orange-700",
    hard: "bg-red-50 text-red-700",
    primary: "bg-blue-50 text-[#1E3A8A]",
    secondary: "bg-orange-50 text-[#F97316]",
    accent: "bg-yellow-50 text-yellow-700",
    outline: "border border-gray-200 text-gray-600 bg-transparent",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const map: Record<string, { label: string; variant: "easy" | "medium" | "hard" }> = {
    EASY: { label: "Easy", variant: "easy" },
    MEDIUM: { label: "Medium", variant: "medium" },
    HARD: { label: "Hard", variant: "hard" },
  };
  const { label, variant } = map[difficulty] ?? { label: difficulty, variant: "easy" };
  return <Badge variant={variant}>{label}</Badge>;
}

export function ImportanceBadge({ importance }: { importance: string }) {
  const map: Record<string, string> = {
    THREE_STAR: "★★★",
    FOUR_STAR: "★★★★",
    FIVE_STAR: "★★★★★",
  };
  return (
    <span className="text-[#FACC15] font-black text-xs tracking-tighter drop-shadow-sm">{map[importance] ?? "★★★"}</span>
  );
}
