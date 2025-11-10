import { HTMLAttributes, ReactNode, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface L2CardProps extends HTMLAttributes<HTMLDivElement> {
  header?: ReactNode;
  footer?: ReactNode;
}

const L2Card = forwardRef<HTMLDivElement, L2CardProps>(
  ({ className, header, footer, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative group",
          className
        )}
        {...props}
      >
        {/* Outer decorative border */}
        <div className="absolute -inset-1 bg-gradient-to-br from-amber-600/30 via-slate-700/30 to-amber-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
        
        {/* Main card container */}
        <div className="relative bg-gradient-to-b from-slate-800/95 via-slate-900/95 to-black/95 border-2 border-slate-700/80 overflow-hidden">
          {/* Top highlight */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
          
          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-600/60" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-600/60" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-amber-600/60" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-600/60" />

          {/* Header */}
          {header && (
            <div className="relative border-b border-slate-700/80 bg-gradient-to-b from-slate-800/80 to-slate-900/80 px-6 py-4">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-900/10 to-transparent" />
              <div className="relative">{header}</div>
            </div>
          )}

          {/* Content */}
          <div className="relative p-6">
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="relative border-t border-slate-700/80 bg-gradient-to-t from-slate-800/80 to-slate-900/80 px-6 py-4">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-900/10 to-transparent" />
              <div className="relative">{footer}</div>
            </div>
          )}

          {/* Inner shadow */}
          <div className="absolute inset-0 shadow-inner shadow-black/50 pointer-events-none" />
        </div>
      </div>
    );
  }
);

L2Card.displayName = "L2Card";

export default L2Card;
