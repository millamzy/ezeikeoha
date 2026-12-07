import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-forest text-sand-light hover:bg-forest-medium shadow-md shadow-forest/20 border border-forest-light/40",
        forest:
          "bg-forest text-sand-light hover:bg-forest-light shadow-md shadow-forest/25 border border-forest-light/30",
        gold:
          "bg-gold text-forest-dark font-semibold hover:bg-gold-soft shadow-md shadow-gold/20 border border-gold-soft/50",
        outline:
          "border border-forest/30 bg-transparent text-forest hover:bg-forest/5 hover:border-forest/60",
        goldOutline:
          "border border-gold text-gold hover:bg-gold/10 hover:text-gold-soft",
        secondary:
          "bg-sand-dark text-forest hover:bg-sand-border border border-sand-border",
        ghost:
          "hover:bg-forest/10 hover:text-forest text-forest/90",
        whiteGhost:
          "text-sand-light hover:text-white hover:bg-white/10",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-12 rounded-lg px-7 text-base font-semibold",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
