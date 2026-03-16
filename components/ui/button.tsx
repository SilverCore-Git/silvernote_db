import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "text-black shadow-lg hover:shadow-xl focus:ring-offset-silvernote-bg",
        destructive: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-600",
        outline: "border text-silvernote-text hover:bg-silvernote-bg2",
        secondary: "text-silvernote-text hover:bg-silvernote-bg2",
        ghost: "text-silvernote-text hover:bg-silvernote-bg2 hover:bg-opacity-30",
        link: "text-silvernote-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "px-4 py-2",
        sm: "px-3 py-1.5 text-xs",
        lg: "px-8 py-3",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    const defaultStyle = variant === 'default' ? {
      backgroundColor: 'var(--primary)',
    } : undefined;

    const hoverStyle = variant === 'default' ? {
      '--hover-bg': 'var(--primary-hover)'
    } as React.CSSProperties : undefined;

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        style={{
          ...defaultStyle,
          ...hoverStyle,
        }}
        onMouseEnter={(e) => {
          if (variant === 'default') {
            e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
          }
        }}
        onMouseLeave={(e) => {
          if (variant === 'default') {
            e.currentTarget.style.backgroundColor = 'var(--primary)';
          }
        }}
        ref={ref}
        {...props}
      />
    );
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
