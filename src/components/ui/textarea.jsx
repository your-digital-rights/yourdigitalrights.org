import * as React from "react"
import { cn } from "cn"

function Textarea({
  className,
  ...props
}) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-28 w-full py-3 leading-normal min-w-0 border border-input bg-surface px-3.5 text-base text-ink transition-[border-color,box-shadow] duration-150 outline-none placeholder:text-ink-3 hover:border-brand focus-visible:border-brand focus-visible:shadow-[inset_0_0_0_1px_var(--brand)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:shadow-[inset_0_0_0_1px_var(--danger)] user-invalid:border-destructive",
        className
      )}
      {...props} />
  );
}

export { Textarea }
