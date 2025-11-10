import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface L2ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "dark";
  size?: "sm" | "md" | "lg";
}

const L2Button = forwardRef<HTMLButtonElement, L2ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = `
      relative font-semibold tracking-wide uppercase
      transition-all duration-200
      border-2 
      disabled:opacity-50 disabled:cursor-not-allowed
      overflow-hidden
    `;

    const variants = {
      primary: `
        bg-gradient-to-b from-amber-600 via-amber-700 to-amber-900
        border-amber-500/50 border-t-amber-400/80 border-l-amber-400/80
        text-amber-50 shadow-lg shadow-amber-900/50
        hover:from-amber-500 hover:via-amber-600 hover:to-amber-800
        hover:shadow-xl hover:shadow-amber-900/70
        active:from-amber-800 active:via-amber-900 active:to-black
      `,
      secondary: `
        bg-gradient-to-b from-slate-600 via-slate-700 to-slate-900
        border-slate-500/50 border-t-slate-400/80 border-l-slate-400/80
        text-slate-50 shadow-lg shadow-slate-900/50
        hover:from-slate-500 hover:via-slate-600 hover:to-slate-800
        hover:shadow-xl hover:shadow-slate-900/70
        active:from-slate-800 active:via-slate-900 active:to-black
      `,
      dark: `
        bg-gradient-to-b from-slate-800 via-slate-900 to-black
        border-slate-600/50 border-t-slate-500/80 border-l-slate-500/80
        text-slate-200 shadow-lg shadow-black/50
        hover:from-slate-700 hover:via-slate-800 hover:to-black
        hover:shadow-xl hover:shadow-black/70
        active:from-black active:via-black active:to-slate-950
      `,
    };

    const sizes = {
      sm: "px-4 py-1.5 text-xs",
      md: "px-6 py-2.5 text-sm",
      lg: "px-8 py-3.5 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {/* Inner glow effect */}
        <span className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/10 pointer-events-none" />
        
        {/* Content */}
        <span className="relative z-10 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
          {children}
        </span>

        {/* Shine effect on hover */}
        <span className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full pointer-events-none" 
          style={{ transition: 'transform 0.6s ease' }} />
      </button>
    );
  }
);

L2Button.displayName = "L2Button";

export default L2Button;
