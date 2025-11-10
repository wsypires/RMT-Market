import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface L2InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const L2Input = forwardRef<HTMLInputElement, L2InputProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-semibold text-amber-200 uppercase tracking-wide drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            {label}
          </label>
        )}
        <div className="relative">
          {/* Outer border frame */}
          <div className="absolute inset-0 border-2 border-slate-700/80 bg-gradient-to-b from-slate-900/90 to-black/90 pointer-events-none" />
          
          {/* Inner border highlight */}
          <div className="absolute inset-[2px] border border-slate-600/50 pointer-events-none" />
          
          {/* Input */}
          <input
            ref={ref}
            className={cn(
              "relative w-full px-4 py-2.5 bg-transparent",
              "text-amber-100 placeholder:text-slate-500",
              "focus:outline-none focus:ring-2 focus:ring-amber-500/50",
              "font-medium tracking-wide",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              className
            )}
            {...props}
          />
        </div>
      </div>
    );
  }
);

L2Input.displayName = "L2Input";

export default L2Input;
