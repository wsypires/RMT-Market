import { SelectHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface L2SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Array<{ value: string; label: string }>;
}

const L2Select = forwardRef<HTMLSelectElement, L2SelectProps>(
  ({ className, label, options, ...props }, ref) => {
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
          
          {/* Select */}
          <select
            ref={ref}
            className={cn(
              "relative w-full px-4 py-2.5 pr-10 bg-transparent appearance-none",
              "text-amber-100",
              "focus:outline-none focus:ring-2 focus:ring-amber-500/50",
              "font-medium tracking-wide cursor-pointer",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              className
            )}
            {...props}
          >
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-slate-900 text-amber-100"
              >
                {option.label}
              </option>
            ))}
          </select>

          {/* Dropdown arrow */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <ChevronDown className="w-5 h-5 text-amber-500" />
          </div>
        </div>
      </div>
    );
  }
);

L2Select.displayName = "L2Select";

export default L2Select;
