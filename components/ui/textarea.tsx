import * as React from "react"

import { cn } from "@/lib/utils"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full rounded-lg text-sm px-3 py-2 placeholder:text-opacity-50 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors resize-vertical",
        className
      )}
      style={{
        backgroundColor: 'var(--bg2)',
        borderColor: 'rgba(242, 140, 40, 0.3)',
        color: 'var(--text)',
        border: '1px solid rgba(242, 140, 40, 0.3)',
      }}
      onFocus={(e) => {
        e.currentTarget.style.borderColor = 'var(--primary)';
        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(242, 140, 40, 0.1)';
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = 'rgba(242, 140, 40, 0.3)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      ref={ref}
      {...props}
    />
  )
)
Textarea.displayName = "Textarea"

export { Textarea }
