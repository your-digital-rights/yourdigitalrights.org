import * as React from "react"
import { cva } from "class-variance-authority";
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-bold whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-150 ease-out-expo outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: "bg-brand text-brand-on hover:bg-brand-hover disabled:bg-brand-tint disabled:text-ink-3 disabled:opacity-100",
        donate: "bg-orange text-ink hover:bg-orange-hover disabled:bg-orange-tint disabled:text-ink-3 disabled:opacity-100",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        outline: "border border-ink bg-surface text-ink hover:bg-brand-tint",
        onBrand: "border border-brand-on/70 bg-transparent text-brand-on hover:bg-brand-on/10",
        secondary: "bg-surface text-ink border border-rule hover:bg-brand-tint",
        ghost: "text-ink hover:bg-brand-tint",
        link: "text-brand underline underline-offset-[3px] hover:text-brand-hover",
      },
      size: {
        default: "h-12 px-6 text-[1.0625rem] has-[>svg]:px-5",
        xs: "h-7 gap-1 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-10 gap-1.5 px-4 text-[0.9375rem] has-[>svg]:px-3",
        lg: "h-14 px-8 text-lg has-[>svg]:px-6",
        icon: "size-12",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-10",
        "icon-lg": "size-14",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props} />
  );
}

export { Button, buttonVariants }
