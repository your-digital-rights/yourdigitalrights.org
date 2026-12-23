import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

// A native <select> in the field style. Native keeps the platform picker on
// phones and the browser's own validation.
function NativeSelect({ className, wrapperClassName, children, ...props }) {
  return (
    <div className={cn("relative", wrapperClassName)} data-slot="native-select-wrapper">
      <select
        data-slot="native-select"
        className={cn(
          "h-12 w-full min-w-0 cursor-pointer appearance-none border border-input bg-surface py-0 pr-10 pl-3.5 text-base text-ink transition-[border-color,box-shadow] duration-150 outline-none hover:border-brand focus-visible:border-brand focus-visible:shadow-[inset_0_0_0_1px_var(--brand)] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}>
        {children}
      </select>
      <ChevronDownIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-ink" />
    </div>
  );
}

export { NativeSelect }
