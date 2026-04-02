import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-brand-red text-white hover:bg-brand-neon shadow-[0_0_15px_rgba(230,0,0,0.5)] hover:shadow-[0_0_25px_rgba(255,51,102,0.8)]",
      secondary: "bg-white text-brand-black hover:bg-gray-200",
      outline: "border-2 border-white text-white hover:bg-white hover:text-brand-black",
      ghost: "text-white hover:bg-white/10",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm",
      md: "h-12 px-8 text-base font-semibold",
      lg: "h-14 px-10 text-lg font-bold",
      icon: "h-12 w-12 flex items-center justify-center",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-neon disabled:pointer-events-none disabled:opacity-50 uppercase tracking-wider",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
