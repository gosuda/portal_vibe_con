import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex w-full rounded-lg text-white h-14 p-4 text-base",
        "border border-[#4c3b54] bg-[#231b27]",
        "placeholder:text-[#b09cba]",
        "focus:outline-0 focus:ring-2 focus:ring-primary/50",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
