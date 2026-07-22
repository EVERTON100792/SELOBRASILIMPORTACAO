import { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps {
  children?: ReactNode;
  className?: string;
  icon?: ReactNode;
  title?: string;
  description?: string;
  accent?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5", className)}>
      {children}
    </div>
  );
}

export function BentoCard({
  children,
  className,
  icon,
  title,
  description,
  accent = "rgba(243, 107, 33, 0.1)",
}: BentoCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/5 p-6 sm:p-8 transition-all duration-500 cursor-default",
        "hover:border-[#F36B21]/20 hover:shadow-xl hover:shadow-[#F36B21]/5",
        className
      )}
      style={{ background: `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)` }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle at top right, ${accent}, transparent 70%)` }}
      />
      {icon && (
        <div className="relative z-10 mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#F36B21]/10 text-[#F36B21] group-hover:bg-[#F36B21] group-hover:text-white transition-all duration-300">
          {icon}
        </div>
      )}
      {title && (
        <h3 className="relative z-10 text-lg font-bold font-display text-white group-hover:text-[#F36B21] transition-colors duration-300">
          {title}
        </h3>
      )}
      {description && (
        <p className="relative z-10 mt-2 text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
          {description}
        </p>
      )}
      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background: `radial-gradient(circle, ${accent}, transparent 70%)` }}
      />
      {children}
    </div>
  );
}
