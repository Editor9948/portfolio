import * as React from "react";
import { cn } from "@/lib/utils.js";

const buttonVariants = {
  default: "bg-foreground text-background hover:opacity-90 shadow-elegant",
  hero:
    "bg-gradient-primary text-primary-foreground shadow-glow hover:brightness-110",
  outline:
    "border border-border bg-transparent text-foreground hover:border-primary hover:text-primary",
  ghost: "bg-transparent text-foreground hover:bg-secondary/70",
};

const buttonSizes = {
  sm: "h-9 px-4 text-sm",
  default: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export const Button = React.forwardRef(
  (
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
      buttonVariants[variant] || buttonVariants.default,
      buttonSizes[size] || buttonSizes.default,
      className
    );

    if (asChild && React.isValidElement(children)) {
      const childProps = { ...props };
      delete childProps.type;

      return React.cloneElement(children, {
        ...childProps,
        className: cn(children.props.className, classes),
        ref,
      });
    }

    return (
      <button ref={ref} type={type} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
